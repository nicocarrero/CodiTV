package com.coditv.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.StateListDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.text.InputType;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;

public class MainActivity extends Activity {

    // URL pública de CodiTV
    private static final String CODITV_URL = "https://coditv.ai.studio/";

    private static final String PREFS_NAME = "coditv_prefs";
    private static final String KEY_SERVER_URL = "server_url";
    private static final String KEY_LAST_BUILD_URL = "last_build_url";

    private WebView webView;
    private LinearLayout loadingOverlay;
    private TextView loadingText;
    private LinearLayout setupOverlay;
    private TextView errorStatusText;
    private EditText urlInput;
    private Button connectButton;
    private Button retryButton;

    private String currentUrl;
    private boolean pageHadError = false;
    private FrameLayout rootLayout;
    private View customFullscreenView;
    private WebChromeClient.CustomViewCallback customViewCallback;

    public class CodiNativeBridge {
        @JavascriptInterface
        public void setLandscape(boolean landscape) {
            runOnUiThread(() -> {
                setRequestedOrientation(landscape
                        ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
                        : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
                enableImmersiveMode();
            });
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        enableImmersiveMode();

        currentUrl = resolveInitialUrl();

        rootLayout = new FrameLayout(this);
        rootLayout.setBackgroundColor(Color.parseColor("#080A0F"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#080A0F"));
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.setFocusable(true);
        webView.setFocusableInTouchMode(true);
        webView.addJavascriptInterface(new CodiNativeBridge(), "CodiNative");

        CookieManager cookieManager = CookieManager.getInstance();
        cookieManager.setAcceptCookie(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            cookieManager.setAcceptThirdPartyCookies(webView, true);
        }

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setAllowFileAccess(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP && request != null && request.getUrl() != null) {
                    checkAuthRedirect(request.getUrl().toString());
                }
                return false;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                if (checkAuthRedirect(url)) {
                    return;
                }
                if (!pageHadError) {
                    view.evaluateJavascript(
                            "Boolean(document.getElementById('channelGrid') || document.getElementById('pageTitle'))",
                            val -> {
                                if (!"true".equals(val) && !pageHadError) {
                                    showErrorPanel("La URL no cargó CodiTV (posible error 404 o página privada). Verificá e ingresá la URL pública de Publish o de tu servidor:");
                                } else {
                                    loadingOverlay.setVisibility(View.GONE);
                                    setupOverlay.setVisibility(View.GONE);
                                }
                            }
                    );
                }
            }

            @Override
            public void onReceivedError(WebView view, int errorCode, String description, String failingUrl) {
                super.onReceivedError(view, errorCode, description, failingUrl);
                if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
                    showErrorPanel("No se pudo conectar con el servidor (" + description + ").");
                }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                super.onReceivedError(view, request, error);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && request != null && request.isForMainFrame()) {
                    CharSequence desc = error != null ? error.getDescription() : "Error de red";
                    showErrorPanel("No se pudo conectar con el servidor (" + desc + ").");
                }
            }

            @Override
            public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse errorResponse) {
                super.onReceivedHttpError(view, request, errorResponse);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && request != null && request.isForMainFrame() && errorResponse != null) {
                    int code = errorResponse.getStatusCode();
                    if (code >= 400) {
                        String hint = code == 404
                                ? "El enlace configurado devolvió Error 404 (no publicado o enlace incorrecto). Pegá tu URL pública de Publish o de tu servidor:"
                                : "El servidor respondió con Error HTTP " + code + ". Verificá que la app esté publicada y activa:";
                        showErrorPanel(hint);
                    }
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public Bitmap getDefaultVideoPoster() {
                Bitmap bmp = Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888);
                bmp.eraseColor(Color.BLACK);
                return bmp;
            }

            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                if (customFullscreenView != null) {
                    callback.onCustomViewHidden();
                    return;
                }
                customFullscreenView = view;
                customViewCallback = callback;
                customFullscreenView.setBackgroundColor(Color.BLACK);
                rootLayout.addView(customFullscreenView, new FrameLayout.LayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        ViewGroup.LayoutParams.MATCH_PARENT
                ));
                setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
                enableImmersiveMode();
            }

            @Override
            public void onHideCustomView() {
                if (customFullscreenView == null) return;
                rootLayout.removeView(customFullscreenView);
                customFullscreenView = null;
                if (customViewCallback != null) {
                    customViewCallback.onCustomViewHidden();
                    customViewCallback = null;
                }
                setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
                enableImmersiveMode();
            }
        });

        rootLayout.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        buildLoadingOverlay();
        rootLayout.addView(loadingOverlay, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        buildSetupOverlay();
        rootLayout.addView(setupOverlay, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        setContentView(rootLayout);

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            loadConfiguredUrl(currentUrl);
        }
        webView.requestFocus();
    }

    private String resolveInitialUrl() {
        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        String saved = prefs.getString(KEY_SERVER_URL, "");
        String lastBuild = prefs.getString(KEY_LAST_BUILD_URL, "");
        if (!CODITV_URL.equals(lastBuild)) {
            prefs.edit()
                    .putString(KEY_LAST_BUILD_URL, CODITV_URL)
                    .putString(KEY_SERVER_URL, CODITV_URL)
                    .apply();
            return CODITV_URL;
        }
        if (saved != null && (saved.startsWith("http://") || saved.startsWith("https://"))) {
            return saved;
        }
        return CODITV_URL;
    }

    private boolean checkAuthRedirect(String url) {
        if (url == null) return false;
        Uri parsed = Uri.parse(url);
        String host = parsed.getHost() != null ? parsed.getHost().toLowerCase() : "";
        String path = parsed.getPath() != null ? parsed.getPath().toLowerCase() : "";
        if (host.contains("accounts.google.com") || path.contains("__cookie_check")) {
            showErrorPanel("Esta URL requiere iniciar sesión en Google (es un enlace de vista previa privada). Usá la URL pública de Publish o de tu servidor propio:");
            return true;
        }
        return false;
    }

    private void loadConfiguredUrl(String targetUrl) {
        pageHadError = false;
        currentUrl = targetUrl;
        loadingText.setText("Conectando con CodiTV…\n" + targetUrl);
        loadingOverlay.setVisibility(View.VISIBLE);
        setupOverlay.setVisibility(View.GONE);
        webView.loadUrl(targetUrl);
    }

    private void showErrorPanel(String message) {
        pageHadError = true;
        runOnUiThread(() -> {
            loadingOverlay.setVisibility(View.GONE);
            errorStatusText.setText(message);
            urlInput.setText(currentUrl);
            setupOverlay.setVisibility(View.VISIBLE);
            retryButton.requestFocus();
        });
    }

    private void buildLoadingOverlay() {
        loadingOverlay = new LinearLayout(this);
        loadingOverlay.setOrientation(LinearLayout.VERTICAL);
        loadingOverlay.setGravity(Gravity.CENTER);
        loadingOverlay.setBackgroundColor(Color.parseColor("#080A0F"));
        int pad = dp(32);
        loadingOverlay.setPadding(pad, pad, pad, pad);

        ProgressBar spinner = new ProgressBar(this);
        loadingOverlay.addView(spinner);

        loadingText = new TextView(this);
        loadingText.setTextColor(Color.parseColor("#E4E4E7"));
        loadingText.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
        loadingText.setGravity(Gravity.CENTER);
        loadingText.setPadding(0, dp(16), 0, 0);
        loadingOverlay.addView(loadingText);
    }

    private void buildSetupOverlay() {
        setupOverlay = new LinearLayout(this);
        setupOverlay.setOrientation(LinearLayout.VERTICAL);
        setupOverlay.setGravity(Gravity.CENTER);
        setupOverlay.setBackgroundColor(Color.parseColor("#F2080A0F"));
        setupOverlay.setVisibility(View.GONE);
        int pad = dp(36);
        setupOverlay.setPadding(pad, pad, pad, pad);

        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        int cardPad = dp(28);
        card.setPadding(cardPad, cardPad, cardPad, cardPad);
        GradientDrawable cardBg = new GradientDrawable();
        cardBg.setColor(Color.parseColor("#111520"));
        cardBg.setCornerRadius(dp(16));
        cardBg.setStroke(dp(1), Color.parseColor("#273244"));
        card.setBackground(cardBg);

        TextView title = new TextView(this);
        title.setText("CodiTV · Conexión");
        title.setTextColor(Color.parseColor("#F8FAFC"));
        title.setTextSize(TypedValue.COMPLEX_UNIT_SP, 22);
        title.setTypeface(null, Typeface.BOLD);
        card.addView(title);

        errorStatusText = new TextView(this);
        errorStatusText.setTextColor(Color.parseColor("#94A3B8"));
        errorStatusText.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        errorStatusText.setPadding(0, dp(10), 0, dp(16));
        card.addView(errorStatusText);

        urlInput = new EditText(this);
        urlInput.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        urlInput.setSingleLine(true);
        urlInput.setHint("https://tu-app-publicada.run.app");
        urlInput.setTextColor(Color.parseColor("#F8FAFC"));
        urlInput.setHintTextColor(Color.parseColor("#64748B"));
        urlInput.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        urlInput.setPadding(dp(14), dp(12), dp(14), dp(12));
        GradientDrawable inputBg = new GradientDrawable();
        inputBg.setColor(Color.parseColor("#080B12"));
        inputBg.setCornerRadius(dp(10));
        inputBg.setStroke(dp(1), Color.parseColor("#334155"));
        urlInput.setBackground(inputBg);
        card.addView(urlInput, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
        ));

        LinearLayout btnRow = new LinearLayout(this);
        btnRow.setOrientation(LinearLayout.HORIZONTAL);
        btnRow.setPadding(0, dp(18), 0, 0);

        connectButton = makeTvButton("Guardar y conectar", true);
        connectButton.setOnClickListener(v -> {
            String entered = urlInput.getText() != null ? urlInput.getText().toString().trim() : "";
            if (!entered.startsWith("http://") && !entered.startsWith("https://")) {
                errorStatusText.setText("Ingresá una URL válida que empiece con https://");
                return;
            }
            getSharedPreferences(PREFS_NAME, MODE_PRIVATE)
                    .edit()
                    .putString(KEY_SERVER_URL, entered)
                    .apply();
            loadConfiguredUrl(entered);
        });

        retryButton = makeTvButton("Reintentar", false);
        retryButton.setOnClickListener(v -> loadConfiguredUrl(currentUrl));

        LinearLayout.LayoutParams lp1 = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
        );
        lp1.rightMargin = dp(12);
        btnRow.addView(connectButton, lp1);
        btnRow.addView(retryButton);
        card.addView(btnRow);

        TextView tip = new TextView(this);
        tip.setText("Tip: presioná Menú en el control en cualquier momento para cambiar la URL.");
        tip.setTextColor(Color.parseColor("#64748B"));
        tip.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        tip.setPadding(0, dp(14), 0, 0);
        card.addView(tip);

        int maxW = Math.min(dp(620), getResources().getDisplayMetrics().widthPixels - dp(48));
        LinearLayout.LayoutParams cardLp = new LinearLayout.LayoutParams(
                Math.max(dp(280), maxW),
                ViewGroup.LayoutParams.WRAP_CONTENT
        );
        setupOverlay.addView(card, cardLp);
    }

    private Button makeTvButton(String text, boolean primary) {
        Button btn = new Button(this);
        btn.setText(text);
        btn.setAllCaps(false);
        btn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        btn.setTypeface(null, Typeface.BOLD);
        btn.setFocusable(true);
        btn.setPadding(dp(20), dp(12), dp(20), dp(12));
        btn.setTextColor(Color.parseColor(primary ? "#04101A" : "#E2E8F0"));

        GradientDrawable normal = new GradientDrawable();
        normal.setColor(Color.parseColor(primary ? "#38BDF8" : "#1E293B"));
        normal.setCornerRadius(dp(10));

        GradientDrawable focused = new GradientDrawable();
        focused.setColor(Color.parseColor(primary ? "#7DD3FC" : "#334155"));
        focused.setCornerRadius(dp(10));
        focused.setStroke(dp(2), Color.parseColor("#FFFFFF"));

        StateListDrawable states = new StateListDrawable();
        states.addState(new int[]{android.R.attr.state_focused}, focused);
        states.addState(new int[]{}, normal);
        btn.setBackground(states);
        return btn;
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private void enableImmersiveMode() {
        View decorView = getWindow().getDecorView();
        decorView.setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
        );
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enableImmersiveMode();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) {
            webView.saveState(outState);
        }
    }

    @Override
    public void onBackPressed() {
        if (setupOverlay != null && setupOverlay.getVisibility() == View.VISIBLE) {
            setupOverlay.setVisibility(View.GONE);
            webView.requestFocus();
            return;
        }
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        webView.evaluateJavascript("window.tvBack && window.tvBack()", result -> {
            if (!"true".equals(result)) {
                runOnUiThread(() -> {
                    if (webView.canGoBack()) {
                        webView.goBack();
                    } else {
                        MainActivity.super.onBackPressed();
                    }
                });
            }
        });
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        if (event.getKeyCode() == KeyEvent.KEYCODE_MENU && event.getAction() == KeyEvent.ACTION_UP) {
            if (setupOverlay.getVisibility() == View.VISIBLE) {
                setupOverlay.setVisibility(View.GONE);
                webView.requestFocus();
            } else {
                showErrorPanel("Ingresá o cambiá la URL de tu servidor CodiTV:");
            }
            return true;
        }
        if (event.getKeyCode() == KeyEvent.KEYCODE_BACK && event.getAction() == KeyEvent.ACTION_UP) {
            onBackPressed();
            return true;
        }
        return super.dispatchKeyEvent(event);
    }
}
