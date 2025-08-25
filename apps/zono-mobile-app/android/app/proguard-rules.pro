# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:

# Minimal ProGuard rules for React Native 0.76 (Old Architecture)

# Keep React Native core
-keep class com.facebook.react.** { *; }
-keep class com.facebook.jni.** { *; }

# Keep React Native bridge and modules
-keep class * extends com.facebook.react.ReactPackage { *; }
-keep class * implements com.facebook.react.bridge.NativeModule { *; }
-keepclassmembers class * {
    @com.facebook.react.bridge.ReactMethod <methods>;
}

# Keep your app classes
-keep class com.zotok.BuildConfig { *; }

# Keep your third-party libraries
-keep class com.horcrux.svg.** { *; }
-keep class com.swmansion.reanimated.** { *; }

# NewRelic
-keep class com.newrelic.** { *; }
-dontwarn com.newrelic.**

# Essential attributes
-keepattributes Signature
-keepattributes *Annotation*

# Suppress common warnings
-dontwarn com.facebook.react.**
