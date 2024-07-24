package com.zotok;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;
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
        Intent intent = MainActivity.getInitialIntent();

        if (intent != null && Intent.ACTION_SEND.equals(intent.getAction())) {
         String action = intent.getAction();
         String type = intent.getType();
        Log.d(TAG, "getIntent called action " + action + " type = " + type);

            String fileUri = intent.getParcelableExtra(Intent.EXTRA_STREAM).toString();
            Log.d(TAG, "fileUri = " + fileUri);
            promise.resolve(fileUri);
        } else {
            promise.resolve(null);
        }
    }
}
