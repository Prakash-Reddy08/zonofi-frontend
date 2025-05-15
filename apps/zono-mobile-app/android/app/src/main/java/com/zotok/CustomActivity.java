package com.zotok;

import android.os.Bundle;
import android.view.WindowManager;

import androidx.annotation.Nullable;
import com.facebook.react.ReactActivity;

public class CustomActivity extends ReactActivity {

    @Override
    protected String getMainComponentName() {
        return "custom"; // This must match the registered component name in JS
    }

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Show on lock screen and wake device
        getWindow().addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED |
                        WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON |
                        WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON |
                        WindowManager.LayoutParams.FLAG_DISMISS_KEYGUARD);
    }
}
