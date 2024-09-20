import React from 'react';
import { SVGS } from '../../assets';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';
import { useNavigation } from '@react-navigation/native';

export const CustomerMediaComponent: React.FC = () => {
  const navigation = useNavigation();
  const onMediaPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.MEDIA_SCREEN);
  };

  const MediaAction = [
    {
      leftIcon: <SVGS.MediaThread />,
      descText: Strings.MEDIA_LINKS_DOCS,
      onPress: onMediaPress,
      showRightIcon: true,
    },
  ];
  return <ThreadDetailSection items={MediaAction} />;
};
