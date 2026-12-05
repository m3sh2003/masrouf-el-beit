package com.masroufelbeit.app;

import android.content.Intent;
import android.os.Bundle;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {
    private String pendingQuickAction;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        captureQuickAction(getIntent());

        if (getBridge() != null) {
            getBridge().addWebViewListener(new WebViewListener() {
                @Override
                public void onPageLoaded(WebView webView) {
                    super.onPageLoaded(webView);
                    String url = webView != null ? webView.getUrl() : null;
                    if (url != null && !url.equals("about:blank")) {
                        flushPendingQuickAction(webView);
                    }
                }
            });
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        captureQuickAction(intent);
        if (getBridge() != null && getBridge().getWebView() != null) {
            final WebView webView = getBridge().getWebView();
            webView.post(() -> flushPendingQuickAction(webView));
        }
    }

    private void captureQuickAction(Intent intent) {
        if (intent == null || intent.getAction() == null) return;
        String action = intent.getAction();
        if ("com.masroufelbeit.app.QUICK_EXPENSE".equals(action)) {
            pendingQuickAction = "expense";
        } else if ("com.masroufelbeit.app.QUICK_INCOME".equals(action)) {
            pendingQuickAction = "income";
        }
    }

    private void flushPendingQuickAction(WebView webView) {
        if (pendingQuickAction == null || webView == null) {
            return;
        }
        final String quickType = pendingQuickAction;
        pendingQuickAction = null;
        final String js = "window.__MASROUF_QUICK_ACTION__='" + quickType + "';"
                + "window.dispatchEvent(new CustomEvent('masroufQuickAction',{detail:'" + quickType + "'}));";
        webView.evaluateJavascript(js, null);
    }
}
