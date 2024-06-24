import { StyleSheet } from 'react-native';

export const messageTemplateStyles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 4,
    maxWidth: 250,
  },
  sender: {
    borderBottomRightRadius: 0,
  },
  receiver: {
    borderBottomLeftRadius: 0,
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 12,
  },
  body: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    lineHeight: 24,
  },
  userName: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  footer: {
    paddingHorizontal: 12,
  },
  actionButton: {
    borderTopWidth: 1,
    borderTopColor: '#00000029',
    padding: 12,
    gap: 8,
  },
});
