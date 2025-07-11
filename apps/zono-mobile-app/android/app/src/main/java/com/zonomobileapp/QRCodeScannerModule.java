package com.zonomobileapp;

import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import androidx.annotation.NonNull;
import androidx.exifinterface.media.ExifInterface;

import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.google.mlkit.vision.barcode.Barcode;
import com.google.mlkit.vision.barcode.BarcodeScanner;
import com.google.mlkit.vision.barcode.BarcodeScanning;
import com.google.mlkit.vision.common.InputImage;

import java.io.File;
import java.io.IOException;

public class QRCodeScannerModule extends ReactContextBaseJavaModule {

    public QRCodeScannerModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @NonNull
    @Override
    public String getName() {
        return "QRCodeScanner";
    }

    // Rotate the image if required
    private Bitmap rotateImageIfRequired(Bitmap img, String selectedImage) throws IOException {
        ExifInterface ei = new ExifInterface(selectedImage);
        int orientation = ei.getAttributeInt(ExifInterface.TAG_ORIENTATION, ExifInterface.ORIENTATION_NORMAL);

        switch (orientation) {
            case ExifInterface.ORIENTATION_ROTATE_90:
                return rotateImage(img, 90);
            case ExifInterface.ORIENTATION_ROTATE_180:
                return rotateImage(img, 180);
            case ExifInterface.ORIENTATION_ROTATE_270:
                return rotateImage(img, 270);
            default:
                return img;
        }
    }

    private Bitmap rotateImage(Bitmap img, int degree) {
        Matrix matrix = new Matrix();
        matrix.postRotate(degree);
        Bitmap rotatedImg = Bitmap.createBitmap(img, 0, 0, img.getWidth(), img.getHeight(), matrix, true);
        img.recycle();
        return rotatedImg;
    }

    // Resize the image to improve performance
    private Bitmap resizeImage(Bitmap bitmap, int maxWidth, int maxHeight) {
        int width = bitmap.getWidth();
        int height = bitmap.getHeight();

        float aspectRatio = (float) width / height;
        if (width > height) {
            width = maxWidth;
            height = Math.round(width / aspectRatio);
        } else {
            height = maxHeight;
            width = Math.round(height * aspectRatio);
        }

        return Bitmap.createScaledBitmap(bitmap, width, height, false);
    }

    @ReactMethod
    public void detectQRCodeInImagePath(String imagePath, Callback callback) {
        try {
            File imgFile = new File(imagePath);
            if (imgFile.exists()) {
                Bitmap bitmap = BitmapFactory.decodeFile(imgFile.getAbsolutePath());

                // Rotate the image if required
                bitmap = rotateImageIfRequired(bitmap, imgFile.getAbsolutePath());

                // Resize the image to improve performance
                bitmap = resizeImage(bitmap, 1080, 1080); // Resize to a max of 1080x1080 pixels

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
                        .addOnFailureListener(e -> callback.invoke(e.getMessage(), false));
            } else {
                callback.invoke("Image file does not exist.", false);
            }
        } catch (Exception e) {
            callback.invoke(e.getMessage(), false);
        }
    }
}
