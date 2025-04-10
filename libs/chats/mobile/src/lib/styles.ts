import { Dimensions, StyleSheet } from 'react-native';

export const ACTUAL_WIDTH = Dimensions.get('screen').width;
export const ACTUAL_HEIGHT = Dimensions.get('screen').height;

export const conversationStyles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  flexRowAlCenterJcSpaceBetn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flexRowAlCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexRowAlCenterJcEnd: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  flexRowAlEnd: { flexDirection: 'row', alignItems: 'flex-end' },
  flexRowAlCenterJcCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexColumnAlCenter: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  flexColumnAlStart: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  flexColumnAlEnd: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  flexColumnAlCenterJcCenter: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexRowAlCenterJcFlexStart: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  gap8: { gap: 8 },
});
