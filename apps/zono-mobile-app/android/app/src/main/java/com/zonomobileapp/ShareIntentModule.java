package com.zonomobileapp;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.WritableNativeMap;
import android.content.Intent;
import android.util.Log;

public class ShareIntentModule extends ReactContextBaseJavaModule {
    public String TAG = "SHARE_INTENT";

    public ShareIntentModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "ShareIntent";
    }

    @ReactMethod
    public void getIntent(Promise promise) {
        WritableNativeMap sharedFileInfo = MainActivity.getInitialIntent();

        if (sharedFileInfo != null) {
            Log.d(TAG, "sharedFileInfo = " + sharedFileInfo);
            promise.resolve(sharedFileInfo);
        } else {
            promise.resolve(null);
        }
    }
}
