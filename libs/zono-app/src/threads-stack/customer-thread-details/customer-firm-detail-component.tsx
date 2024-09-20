import React from 'react';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';

export const CustomerFirmDetailComponent: React.FC = () => {
  const CustomerFirmAction = [
    {
      leftIcon: <SVGS.FirmName />,
      descText: Strings.FIRM_DETAILS,
      onPress: () => {},
      showRightIcon: true,
    },
  ];

  return <ThreadDetailSection items={CustomerFirmAction} />;
};
