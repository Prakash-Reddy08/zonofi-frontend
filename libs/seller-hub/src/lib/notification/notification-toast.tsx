import React, { useEffect } from 'react';
import './notification-toast.scss';
import { useNotificationToast } from './notification-toast-context';
import { SVGS } from '../assets';

export const NotificationToast: React.FC = () => {
  const {
    notificationData = {
      title: 'New Conversation Assignment',
      body: 'You have been assigned to a conversation with Owaiz Mustafa Khan',
    },
    onCloseToast,
    showToast,
    onToastClick,
  } = useNotificationToast();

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
      <img src={SVGS.ConversationNotification} alt="conversation" />
      <div className="notification-content">
        <div className="title font-semibold">{notificationData.title}</div>
        <div className="body font-regular">{notificationData.body}</div>
      </div>
    </div>
  );
};
