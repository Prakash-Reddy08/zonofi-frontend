# ===========================
# React Native 0.77 (Old Architecture)
# ===========================

# --- Core React Native classes ---
-keep class com.facebook.react.** { *; }
-keep class com.facebook.jni.** { *; }

# --- React Native Bridge and Modules ---
-keep class * extends com.facebook.react.ReactPackage { *; }
-keep class * implements com.facebook.react.bridge.NativeModule { *; }
-keepclassmembers class * {
    @com.facebook.react.bridge.ReactMethod <methods>;
}

# --- Keep TurboModules and JSIModules (coexist with Old Arch) ---
-keep class com.facebook.react.turbomodule.** { *; }
-keep class com.facebook.react.fabric.** { *; }
-keep class com.facebook.react.uimanager.** { *; }
-keep class com.facebook.react.bridge.** { *; }

# --- Keep Hermes (newer versions in RN 0.77) ---
-keep class com.facebook.hermes.** { *; }
-dontwarn com.facebook.hermes.**

# --- Keep common RN UI components ---
-keep class com.facebook.yoga.** { *; }
-keep class com.facebook.soloader.** { *; }

# --- Keep your App classes ---
-keep class com.zotok.BuildConfig { *; }
-keep class com.zotok.** { *; }

# --- Keep third-party libraries ---
## react-native-svg
-keep class com.horcrux.svg.** { *; }

## Reanimated 3
-keep class com.swmansion.reanimated.** { *; }
-dontwarn com.swmansion.reanimated.**

## Gesture Handler
-keep class com.swmansion.gesturehandler.** { *; }

## Flipper (in debug only)
-keep class com.facebook.flipper.** { *; }
-dontwarn com.facebook.flipper.**

# --- NewRelic ---
-keep class com.newrelic.** { *; }
-dontwarn com.newrelic.**

# --- Network libraries (if used) ---
-dontwarn okhttp3.**
-dontwarn okio.**
-dontwarn javax.annotation.**

# --- JSON serialization (e.g. Gson, Moshi) ---
-keep class com.google.gson.** { *; }
-dontwarn com.google.gson.**

# --- Essential attributes ---
-keepattributes Signature
-keepattributes *Annotation*
-keepattributes InnerClasses
-keepattributes EnclosingMethod

# --- Common Suppressions ---
-dontwarn com.facebook.react.**
-dontwarn com.facebook.yoga.**
-dontwarn com.facebook.soloader.**
-dontwarn androidx.core.**
-dontwarn android.webkit.**
