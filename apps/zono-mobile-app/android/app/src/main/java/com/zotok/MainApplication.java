package com.zotok;

import android.app.Application;
import android.app.Activity;
import android.os.Bundle;
import android.content.SharedPreferences;

import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactNativeHost;
import com.facebook.soloader.SoLoader;
import com.reactnativeultimateconfig.UltimateConfigModule;
import com.bugsnag.android.Bugsnag;

import java.util.List;

import com.zotok.QRCodeScannerPackage;
import com.zotok.ShareIntentPackage;

public class MainApplication extends Application implements ReactApplication {

  private final ReactNativeHost mReactNativeHost = new DefaultReactNativeHost(this) {
    @Override
    public boolean getUseDeveloperSupport() {
      return BuildConfig.DEBUG;
    }

    @Override
    protected List<ReactPackage> getPackages() {
      List<ReactPackage> packages = new PackageList(this).getPackages();
      packages.add(new ShareIntentPackage());
      packages.add(new QRCodeScannerPackage());
      return packages;
    }

    @Override
    protected String getJSMainModuleName() {
      return "src/main.tsx";
    }

    @Override
    protected boolean isNewArchEnabled() {
      return BuildConfig.IS_NEW_ARCHITECTURE_ENABLED;
    }

    @Override
    protected Boolean isHermesEnabled() {
      return BuildConfig.IS_HERMES_ENABLED;
    }
  };

  @Override
  public ReactNativeHost getReactNativeHost() {
    return mReactNativeHost;
  }

  @Override
  public void onCreate() {
    super.onCreate();
    SoLoader.init(this, /* native exopackage */ false);
    Bugsnag.start(this);

    if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {
      DefaultNewArchitectureEntryPoint.load();
    }

    ReactNativeFlipper.initializeFlipper(this, getReactNativeHost().getReactInstanceManager());
    UltimateConfigModule.setBuildConfig(BuildConfig.class);

    // ✅ Register activity lifecycle callbacks to track foreground state
    registerActivityLifecycleCallbacks(new ActivityLifecycleCallbacks() {
      private int activityReferences = 0;
      private boolean isActivityChangingConfigurations = false;

      @Override
      public void onActivityCreated(Activity activity, Bundle savedInstanceState) {
      }

      @Override
      public void onActivityStarted(Activity activity) {
        if (++activityReferences == 1 && !isActivityChangingConfigurations) {
          // App enters foreground
          getSharedPreferences("app_state", MODE_PRIVATE)
              .edit()
              .putBoolean("isAppAlive", true)
              .apply();
        }
      }

      @Override
      public void onActivityResumed(Activity activity) {
      }

      @Override
      public void onActivityPaused(Activity activity) {
      }

      @Override
      public void onActivityStopped(Activity activity) {
      }

      @Override
      public void onActivitySaveInstanceState(Activity activity, Bundle outState) {
      }

      @Override
      public void onActivityDestroyed(Activity activity) {
        isActivityChangingConfigurations = activity.isChangingConfigurations();
        if (--activityReferences == 0 && !isActivityChangingConfigurations) {
          // App enters background
          getSharedPreferences("app_state", MODE_PRIVATE)
              .edit()
              .putBoolean("isAppAlive", false)
              .apply();
        }
      }
    });
  }
}
