import React from 'react';
import { Text } from 'react-native';
import { View } from 'react-native';
import { toast } from 'react-toastify';

interface ToastContentProps {
  title: string;
  body: string;
}

export const triggerToast = ({ title, body }: ToastContentProps) => {
  toast(<ToastContent title={title} body={body} />);
};

export const ToastContent = ({ title, body }: ToastContentProps) => {
  return (
    <View>
      <Text>{title}</Text>
      <Text>{body}</Text>
      <a
        href="https://www.google.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        View
      </a>
    </View>
  );
};
