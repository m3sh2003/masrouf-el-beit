package com.masroufelbeit.app;

import android.content.Intent;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        dispatchQuickAction(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        dispatchQuickAction(intent);
    }

    private void dispatchQuickAction(Intent intent) {
        if (intent == null || intent.getAction() == null) return;
        String action = intent.getAction();
        String quickType = null;
        if ("com.masroufelbeit.app.QUICK_EXPENSE".equals(action)) {
            quickType = "expense";
        } else if ("com.masroufelbeit.app.QUICK_INCOME".equals(action)) {
            quickType = "income";
        }
        if (quickType == null || getBridge() == null || getBridge().getWebView() == null) {
            return;
        }
        final String js = "window.__MASROUF_QUICK_ACTION__='" + quickType + "';"
                + "window.dispatchEvent(new CustomEvent('masroufQuickAction',{detail:'" + quickType + "'}));";
        getBridge().getWebView().post(() -> getBridge().getWebView().evaluateJavascript(js, null));
    }
}
