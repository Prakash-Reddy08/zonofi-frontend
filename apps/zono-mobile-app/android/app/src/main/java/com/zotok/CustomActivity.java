package com.zotok;

import android.os.Bundle;
import android.view.WindowManager;

import com.facebook.react.ReactActivity;

public class CustomActivity extends ReactActivity {

    @Override
    protected String getMainComponentName() {
        return "custom"; // This must match the registered component name in JS
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // These flags ensure the activity shows on lock screen and wakes the device
        getWindow().addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED |
                        WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON |
                        WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON |
                        WindowManager.LayoutParams.FLAG_DISMISS_KEYGUARD);
    }
}
