package com.zotok;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactActivityDelegate;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactNativeHost;

import android.content.Intent;
import android.os.Bundle;
import android.net.Uri;
import android.util.Log;
import androidx.annotation.Nullable;

import java.util.ArrayList;

public class MainActivity extends ReactActivity {

    private static final String TAG = "MAIN_ACTIVITY";
    private static Intent initialIntent = null;

    /**
     * Returns the name of the main component registered from JavaScript. This
     * is used to schedule rendering of the component.
     */
    @Override
    protected String getMainComponentName() {
        return "Zotok";
    }

    /**
     * Returns the instance of the {@link ReactActivityDelegate}. Here we use a
     * util class {@link
     * DefaultReactActivityDelegate} which allows you to easily enable Fabric
     * and Concurrent React (aka React 18) with two boolean flags.
     */
    @Override
    protected ReactActivityDelegate createReactActivityDelegate() {
        return new DefaultReactActivityDelegate(
                this,
                getMainComponentName(),
                // If you opted-in for the New Architecture, we enable the Fabric Renderer.
                DefaultNewArchitectureEntryPoint.getFabricEnabled() // fabricEnabled
        // If you opted-in for the New Architecture, we enable Concurrent React (i.e.
        // React 18).
        // DefaultNewArchitectureEntryPoint.getConcurrentReactEnabled() //
        // concurrentRootEnabled
        );
    }

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Log.d(TAG, "onCreate: handling intent");
        if (getIntent() != null) {
            handleIncomingShareIntentt(getIntent(), false);
        }
    }

    @Override
    public void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        Log.d(TAG, "onNewIntent: handling new intent");
        handleIncomingShareIntentt(intent, true);
    }

    private void handleIncomingShareIntentt(Intent intent, boolean fromNewIntent) {
        if (intent == null) {
            Log.d(TAG, "handleIncomingShareIntent: intent is null");
            return;
        }

        String action = intent.getAction();
        String type = intent.getType();

        Log.d(TAG, "handleIncomingShareIntent: action = " + action + ", type = " + type + " equals = " + Intent.ACTION_SEND.equals(action));

        if (Intent.ACTION_SEND.equals(action) && type != null) {
            Uri fileUri = intent.getParcelableExtra(Intent.EXTRA_STREAM);
            Log.d(TAG, "handleIncomingShareIntent:  uri0 = " + fileUri);
            
            if (fileUri != null) {
                if (getReactInstanceManager().getCurrentReactContext() != null) {
                    Log.d(TAG, "handleIncomingShareIntent:  uri = " + fileUri);
                    getReactInstanceManager().getCurrentReactContext()
                            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                            .emit("ShareFile", fileUri.toString());
                } else if (!fromNewIntent) {
                    initialIntent = fileUri;
                }
                
            } else {
                Log.d(TAG, "handleIncomingShareIntent: fileUri is null");
            }

        }
    }

    public static Intent getInitialIntent() {
        return initialIntent;
    }
}
