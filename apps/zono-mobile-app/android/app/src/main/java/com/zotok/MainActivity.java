package com.zotok;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactActivityDelegate;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.bridge.WritableNativeMap;

import android.content.Intent;
import android.os.Bundle;
import android.net.Uri;
import android.util.Log;
import androidx.annotation.Nullable;
import android.content.ContentResolver;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.provider.OpenableColumns;

import java.util.HashMap;
import java.util.Map;

import com.newrelic.agent.android.NewRelic;

public class MainActivity extends ReactActivity {

    private static final String TAG = "MAIN_ACTIVITY";
    private static WritableNativeMap sharedFileInfo = null;

    @Override
    protected String getMainComponentName() {
        return "Zotok";
    }

    @Override
    protected ReactActivityDelegate createReactActivityDelegate() {
        return new DefaultReactActivityDelegate(
                this,
                getMainComponentName(),
                DefaultNewArchitectureEntryPoint.getFabricEnabled());
    }

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(null);

        // ✅ Set app alive flag
        getSharedPreferences("app_state", MODE_PRIVATE)
                .edit()
                .putBoolean("isAppAlive", true)
                .apply();

        String newRelicToken = BuildConfig.NEW_RELIC_ANDROID_TOKEN;
        NewRelic.withApplicationToken(newRelicToken)
                .start(this.getApplicationContext());

        Log.d(TAG, "onCreate: handling intent");
        if (getIntent() != null) {
            handleIncomingShareIntent(getIntent(), false);
        }
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();

        // ✅ Clear app alive flag
        getSharedPreferences("app_state", MODE_PRIVATE)
                .edit()
                .putBoolean("isAppAlive", false)
                .apply();
    }

    @Override
    public void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        Log.d(TAG, "onNewIntent: handling new intent");
        handleIncomingShareIntent(intent, true);
    }

    private void handleIncomingShareIntent(Intent intent, boolean fromNewIntent) {
        if (intent == null) {
            Log.d(TAG, "handleIncomingShareIntent: intent is null");
            return;
        }

        String action = intent.getAction();
        String type = intent.getType();

        Log.d(TAG, "handleIncomingShareIntent: action = " + action + ", type = " + type + " equals = "
                + Intent.ACTION_SEND.equals(action));

        if (Intent.ACTION_SEND.equals(action) && type != null) {
            Uri fileUri = intent.getParcelableExtra(Intent.EXTRA_STREAM);
            Log.d(TAG, "handleIncomingShareIntent:  uri0 = " + fileUri);

            if (fileUri != null) {
                WritableNativeMap fileInfo = getFileInfo(fileUri);
                if (getReactInstanceManager().getCurrentReactContext() != null) {
                    Log.d(TAG, "handleIncomingShareIntent:  uri = " + fileUri);
                    getReactInstanceManager().getCurrentReactContext()
                            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                            .emit("ShareFile", fileInfo);
                } else if (!fromNewIntent) {
                    sharedFileInfo = fileInfo;
                }

            } else {
                Log.d(TAG, "handleIncomingShareIntent: fileUri is null");
            }
        }
    }

    private WritableNativeMap getFileInfo(Uri fileUri) {
        Map<String, Object> fileInfo = new HashMap<>();
        ContentResolver contentResolver = getContentResolver();

        Cursor cursor = contentResolver.query(fileUri, null, null, null, null);
        if (cursor != null && cursor.moveToFirst()) {
            int displayNameIndex = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
            int sizeIndex = cursor.getColumnIndex(OpenableColumns.SIZE);

            String displayName = cursor.getString(displayNameIndex);
            long size = cursor.getLong(sizeIndex);

            fileInfo.put("uri", fileUri.toString());
            fileInfo.put("name", displayName);
            fileInfo.put("size", size);
            fileInfo.put("type", contentResolver.getType(fileUri));
            cursor.close();
        }
        WritableNativeMap writableMap = new WritableNativeMap();
        for (Map.Entry<String, Object> entry : fileInfo.entrySet()) {
            Object value = entry.getValue();
            if (value instanceof String) {
                writableMap.putString(entry.getKey(), (String) value);
            } else if (value instanceof Integer) {
                writableMap.putInt(entry.getKey(), (Integer) value);
            } else if (value instanceof Long) {
                writableMap.putDouble(entry.getKey(), (Long) value);
            } else if (value instanceof Double) {
                writableMap.putDouble(entry.getKey(), (Double) value);
            } else if (value instanceof Boolean) {
                writableMap.putBoolean(entry.getKey(), (Boolean) value);
            }
        }
        return writableMap;
    }

    public static WritableNativeMap getInitialIntent() {
        WritableNativeMap result = sharedFileInfo;
        sharedFileInfo = null; // Clear after retrieval
        return result;
    }
}
