package com.omersut.ekpyrosis;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedDispatcher;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/** The whole game travels inside the app and is served to the page from an address of its own; only the list of names needs the network. */
public class MainActivity extends Activity {
    private static final String HOST = "game.ekpyrosis.local";
    private WebView web;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(0xff1d1b1b);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setHapticFeedbackEnabled(false);
        web.setLongClickable(false);
        web.setOnLongClickListener(v -> true);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        web.setWebViewClient(new Client());
        web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, true);
        setContentView(web);
        immersive();
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private void back() {
        web.evaluateJavascript("!!(window.__back&&window.__back())", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }

    @SuppressWarnings("deprecation") @Override public void onBackPressed() { back(); }

    @SuppressWarnings("deprecation") private void immersive() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) { c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); c.hide(WindowInsets.Type.systemBars()); }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }
    @Override protected void onPause() { web.evaluateJavascript("dispatchEvent(new Event('blur'))", null); web.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); immersive(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

    private class Client extends WebViewClient {
        /* the system took the page's memory away: begin again instead of closing */
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }

        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) {
            Uri u = q.getUrl();
            if (HOST.equals(u.getHost())) return false;
            if ("https".equals(u.getScheme()) || "mailto".equals(u.getScheme())) try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { /* nothing on this phone opens it */ }
            return true;
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
            Uri u = q.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            String p = u.getPath() == null || u.getPath().equals("/") ? "/index.html" : u.getPath();
            Map<String, String> h = new HashMap<>();
            h.put("Cache-Control", "no-store");
            h.put("Access-Control-Allow-Origin", "*");
            if (p.contains("..")) return none(h);
            try {
                InputStream in = getAssets().open("www" + p);
                String r = q.getRequestHeaders() == null ? null : q.getRequestHeaders().get("Range");
                if (r != null && r.startsWith("bytes=")) {
                    byte[] b = all(in);
                    String[] a = r.substring(6).split("-");
                    int from = a[0].isEmpty() ? 0 : Integer.parseInt(a[0]), to = a.length > 1 && !a[1].isEmpty() ? Math.min(b.length - 1, Integer.parseInt(a[1])) : b.length - 1;
                    if (from <= to) {
                        h.put("Content-Range", "bytes " + from + "-" + to + "/" + b.length);
                        h.put("Accept-Ranges", "bytes");
                        h.put("Content-Length", String.valueOf(to - from + 1));
                        return new WebResourceResponse(mime(p), null, 206, "Partial Content", h, new ByteArrayInputStream(b, from, to - from + 1));
                    }
                }
                h.put("Accept-Ranges", "bytes");
                return new WebResourceResponse(mime(p), text(p) ? "utf-8" : null, 200, "OK", h, in);
            } catch (IOException | NumberFormatException e) { return none(h); }
        }

        private WebResourceResponse none(Map<String, String> h) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0])); }
        private byte[] all(InputStream in) throws IOException { java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream(); byte[] b = new byte[65536]; int n; while ((n = in.read(b)) > 0) o.write(b, 0, n); in.close(); return o.toByteArray(); }
        private boolean text(String p) { String m = mime(p); return m.startsWith("text/") || m.contains("json") || m.contains("svg"); }
        private String mime(String p) {
            String e = p.substring(p.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
            switch (e) {
                case "html": return "text/html"; case "js": case "mjs": return "text/javascript"; case "css": return "text/css"; case "json": return "application/json"; case "webp": return "image/webp"; case "jpg": return "image/jpeg"; case "png": return "image/png"; case "svg": return "image/svg+xml"; case "mp4": return "video/mp4"; case "woff2": return "font/woff2"; case "wasm": return "application/wasm"; default: return "application/octet-stream";
            }
        }
    }
}
