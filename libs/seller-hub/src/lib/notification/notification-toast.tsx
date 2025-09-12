import React, { useEffect } from 'react';
import './notification-toast.scss';
import { useNotificationToast } from './notification-toast-context';

export const NotificationToast: React.FC = () => {
  const { notificationData, onCloseToast, showToast, onToastClick } =
    useNotificationToast();

  useEffect(() => {
    if (!showToast) return;

    const timer = setTimeout(() => {
      onCloseToast();
    }, 3000); // auto close after 3s

    return () => clearTimeout(timer);
  }, [showToast, onCloseToast]);

  if (!showToast) return null;

  return (
    <div className="foreground-notification" onClick={onToastClick}>
      <div className="title font-semibold">{notificationData.title}</div>
      <div className="body font-regular">{notificationData.body}</div>
    </div>
  );
};
