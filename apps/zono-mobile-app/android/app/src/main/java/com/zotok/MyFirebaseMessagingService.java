package com.zotok;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Notification;
import android.content.Intent;
import android.os.Build;
import android.util.Log;
import android.content.Context;
import android.content.SharedPreferences;

import androidx.core.app.NotificationCompat;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

import java.util.Map;

public class MyFirebaseMessagingService extends FirebaseMessagingService {

    private static final String CHANNEL_ID = "call_notifications";
    private static final String TAG = "MyFirebaseMsgService";

    @Override
    public void onMessageReceived(RemoteMessage remoteMessage) {
        Map<String, String> data = remoteMessage.getData();
        Log.d(TAG, "FCM Data: " + data.toString());

        if (isAppKilled()) {
            Log.d(TAG, "App is killed — launching IncomingCallActivity");
            showFullScreenNotification(data);
        } else {
            Log.d(TAG, "App is alive — letting JS/Notifee handle it");
        }
    }

    private boolean isAppKilled() {
        SharedPreferences prefs = getSharedPreferences("app_state", MODE_PRIVATE);
        return !prefs.getBoolean("isAppAlive", false);
    }

    private void showFullScreenNotification(Map<String, String> data) {
        String title = data.get("title");
        String body = data.get("body");

        Intent intent = new Intent(this, CustomActivity.class);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        intent.putExtra("title", title);
        intent.putExtra("body", body);

        PendingIntent fullScreenPendingIntent = PendingIntent.getActivity(
                this, 0, intent,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        NotificationCompat.Builder notificationBuilder = new NotificationCompat.Builder(this, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_notification)
                .setContentTitle(title != null ? title : "Incoming Call")
                .setContentText(body != null ? body : "Tap to answer")
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_CALL)
                .setAutoCancel(true)
                .setFullScreenIntent(fullScreenPendingIntent, true);

        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID, "Call Notifications", NotificationManager.IMPORTANCE_HIGH);
            channel.setDescription("Used for incoming calls");
            notificationManager.createNotificationChannel(channel);
        }

        notificationManager.notify(1001, notificationBuilder.build());
    }
}
