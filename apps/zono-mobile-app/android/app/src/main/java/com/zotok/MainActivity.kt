package com.zotok

import android.content.ContentResolver
import android.content.Intent
import android.database.Cursor
import android.net.Uri
import android.os.Bundle
import android.provider.OpenableColumns
import android.util.Log
import androidx.annotation.Nullable
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.bridge.WritableNativeMap
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.newrelic.agent.android.NewRelic
import android.os.Build
import android.graphics.Color

class MainActivity : ReactActivity() {

  companion object {
      private const val TAG = "MAIN_ACTIVITY"
      private var sharedFileInfo: WritableNativeMap? = null

      @JvmStatic
      fun getInitialIntent(): WritableNativeMap? {
          val result = sharedFileInfo
          sharedFileInfo = null // Clear after retrieval
          return result
      }
  }

  override fun getMainComponentName(): String = "ZoTok"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
    DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  override fun onCreate(@Nullable savedInstanceState: Bundle?) {
      super.onCreate(null)

      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
        window.statusBarColor = Color.BLACK
        window.decorView.systemUiVisibility = 0
      }

      val newRelicToken = BuildConfig.NEW_RELIC_ANDROID_TOKEN
      NewRelic.withApplicationToken(newRelicToken).start(applicationContext)

      Log.d(TAG, "onCreate: handling intent")
      intent?.let {
          handleIncomingShareIntent(it, fromNewIntent = false)
      }
  }

  override fun onNewIntent(intent: Intent) {
      super.onNewIntent(intent)
      Log.d(TAG, "onNewIntent: handling new intent")
      handleIncomingShareIntent(intent, fromNewIntent = true)
  }

  private fun handleIncomingShareIntent(intent: Intent?, fromNewIntent: Boolean) {
      if (intent == null) {
          Log.d(TAG, "handleIncomingShareIntent: intent is null")
          return
      }

      val action = intent.action
      val type = intent.type

      Log.d(TAG, "handleIncomingShareIntent: action = $action, type = $type equals = ${Intent.ACTION_SEND == action}")

      if (Intent.ACTION_SEND == action && type != null) {
          val fileUri: Uri? = intent.getParcelableExtra(Intent.EXTRA_STREAM)

          Log.d(TAG, "handleIncomingShareIntent: uri0 = $fileUri")

          fileUri?.let { uri ->
              val fileInfo = getFileInfo(uri)
              val reactContext = reactInstanceManager.currentReactContext

              if (reactContext != null) {
                  Log.d(TAG, "handleIncomingShareIntent: uri = $uri")
                  reactContext
                      .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                      .emit("ShareFile", fileInfo)
              } else if (!fromNewIntent) {
                  sharedFileInfo = fileInfo
              }
          } ?: Log.d(TAG, "handleIncomingShareIntent: fileUri is null")
      }
  }

  private fun getFileInfo(fileUri: Uri): WritableNativeMap {
      val fileInfo = mutableMapOf<String, Any?>()
      val contentResolver: ContentResolver = contentResolver
      val cursor: Cursor? = contentResolver.query(fileUri, null, null, null, null)

      cursor?.use {
          if (it.moveToFirst()) {
              val displayNameIndex = it.getColumnIndex(OpenableColumns.DISPLAY_NAME)
              val sizeIndex = it.getColumnIndex(OpenableColumns.SIZE)

              val displayName = it.getString(displayNameIndex)
              val size = it.getLong(sizeIndex)

              fileInfo["uri"] = fileUri.toString()
              fileInfo["name"] = displayName
              fileInfo["size"] = size
              fileInfo["type"] = contentResolver.getType(fileUri)
          }
      }

      val writableMap = WritableNativeMap()
      for ((key, value) in fileInfo) {
          when (value) {
              is String -> writableMap.putString(key, value)
              is Int -> writableMap.putInt(key, value)
              is Long -> writableMap.putDouble(key, value.toDouble())
              is Double -> writableMap.putDouble(key, value)
              is Boolean -> writableMap.putBoolean(key, value)
              // Handle more types if needed
          }
      }
      return writableMap
  }
}
