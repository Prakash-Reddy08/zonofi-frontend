package com.zotok

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.util.Base64
import com.facebook.react.bridge.Callback
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.google.zxing.BinaryBitmap
import com.google.zxing.LuminanceSource
import com.google.zxing.RGBLuminanceSource
import com.google.zxing.common.HybridBinarizer
import com.google.zxing.qrcode.QRCodeReader

class QRCodeDecoderModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "QRCodeDecoder"
    }

    @ReactMethod
    fun decodeQRCodeFromBase64(base64Image: String, successCallback: Callback, errorCallback: Callback) {
        try {
            val decodedString = Base64.decode(base64Image, Base64.DEFAULT)
            val bitmap = BitmapFactory.decodeByteArray(decodedString, 0, decodedString.size)

            if (bitmap == null) {
                errorCallback.invoke("Image decoding failed. Please check the image format.")
                return
            }

            if (bitmap.width == 0 || bitmap.height == 0) {
                errorCallback.invoke("Image is empty. Please provide a valid image.")
                return
            }

            val width = bitmap.width
            val height = bitmap.height
            val pixels = IntArray(width * height)
            bitmap.getPixels(pixels, 0, width, 0, 0, width, height)

            val source: LuminanceSource = RGBLuminanceSource(width, height, pixels)
            val binaryBitmap = BinaryBitmap(HybridBinarizer(source))
            val reader = QRCodeReader()
            val result = reader.decode(binaryBitmap)
            
            successCallback.invoke(result.text)
        } catch (e: Exception) {
            errorCallback.invoke("Error decoding QR code. Please make sure the image contains a valid QR code.")
        }
    }
}
