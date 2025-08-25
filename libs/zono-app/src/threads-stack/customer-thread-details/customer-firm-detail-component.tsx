import React from 'react';
import { SVGS } from '../../assets';
import { ZONOAPPROUTES } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';
import { useNavigation } from '@react-navigation/native';
import { Strings } from '../../locales';
import { dispatch, updateShowLoaderState } from '@zonofi/seller-rtk-store';

export const CustomerFirmDetailComponent: React.FC = () => {
  const navigation = useNavigation();

  const onFirmDetaiPress = () => {
    dispatch(updateShowLoaderState({ showAll: true }));
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
      screen: ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN,
      params: {
        inviteId: '',
      },
    });
  };

  const onCFAsPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
      screen: ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN,
      params: {
        initialPage: 2,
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
    {
      leftIcon: <SVGS.CFAsBlack />,
      descText: Strings.CFAs,
      onPress: onCFAsPress,
      showRightIcon: true,
    },
  ];

  return <ThreadDetailSection items={CustomerFirmAction} />;
};
