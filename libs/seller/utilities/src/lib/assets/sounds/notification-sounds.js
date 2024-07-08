import notificationSound from './notification.mp3';

export const playNotificationSound = () => {
  const audio = new Audio(notificationSound);
  audio.play();
};

export default playNotificationSound;