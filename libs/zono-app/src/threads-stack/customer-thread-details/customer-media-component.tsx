import React from 'react';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';

export const CustomerMediaComponent: React.FC = () => {
  const MediaAction = [
    {
      leftIcon: <SVGS.MediaThread />,
      descText: Strings.MEDIA_LINKS_DOCS,
      onPress: () => {},
      showRightIcon: true,
    },
  ];
  return <ThreadDetailSection items={MediaAction} />;
};
