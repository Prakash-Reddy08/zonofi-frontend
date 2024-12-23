import { TouchableOpacity } from 'react-native';
import React from 'react';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import { Strings, ZONOAPPROUTES } from '../../constants';
import {
  getClosedIssueThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

export const ClosedThreadActionHeader: React.FC = () => {
  const navigation = useNavigation();

  const onNavigateClosedThreads = React.useCallback(() => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CLOSED_THREAD_SCREEN,
    });
  }, []);

  const count = useAppSelector(getClosedIssueThreads).length;

  if (count === 0) return null;
  return (
    <TouchableOpacity
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        globalStyles.pV12,
        {
          backgroundColor: colors['lightTheme'].cloudedPearl,
        },
      ]}
      onPress={onNavigateClosedThreads}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {`${count} Closed`}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          {
            color: colors['lightTheme'].brandiesBlue,
          },
        ]}
      >
        {Strings.VIEW}
      </Text>
    </TouchableOpacity>
  );
};
