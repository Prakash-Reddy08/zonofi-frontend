import React from 'react';
import { SVGS } from '../../assets';
import { ZONOAPPROUTES } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';
import { useNavigation } from '@react-navigation/native';
import { Strings } from '../../locales';

export const CustomerFirmDetailComponent: React.FC = () => {
  const navigation = useNavigation();

  const onFirmDetaiPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
      screen: ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN,
      params: {
        inviteId: '',
      },
    });
  };

  const CustomerFirmAction = [
    {
      leftIcon: <SVGS.FirmName />,
      descText: Strings.FIRM_DETAILS,
      onPress: onFirmDetaiPress,
      showRightIcon: true,
    },
  ];

  return <ThreadDetailSection items={CustomerFirmAction} />;
};
