package com.zotok;

import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import androidx.annotation.NonNull;

import com.google.mlkit.vision.barcode.Barcode;
import com.google.mlkit.vision.barcode.BarcodeScanner;
import com.google.mlkit.vision.barcode.BarcodeScanning;
import com.google.mlkit.vision.common.InputImage;

import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.io.File;

public class QRCodeScannerModule extends ReactContextBaseJavaModule {

    public QRCodeScannerModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @NonNull
    @Override
    public String getName() {
        return "QRCodeScanner";
    }

    @ReactMethod
    public void detectQRCodeInImagePath(String imagePath, Callback callback) {
        try {
            File imgFile = new File(imagePath);
            if (imgFile.exists()) {
                Bitmap bitmap = BitmapFactory.decodeFile(imgFile.getAbsolutePath());
                InputImage image = InputImage.fromBitmap(bitmap, 0);

                BarcodeScanner scanner = BarcodeScanning.getClient();
                scanner.process(image)
                    .addOnSuccessListener(barcodes -> {
                        boolean hasQRCode = false;
                        for (Barcode barcode : barcodes) {
                            if (barcode.getFormat() == Barcode.FORMAT_QR_CODE) {
                                hasQRCode = true;
                                break;
                            }
                        }
                        callback.invoke(null, hasQRCode);
                    })
                    .addOnFailureListener(e -> {
                        callback.invoke(e.getMessage(), false);
                    });
            } else {
                callback.invoke("Image file does not exist.", false);
            }
        } catch (Exception e) {
            callback.invoke(e.getMessage(), false);
        }
    }
}
