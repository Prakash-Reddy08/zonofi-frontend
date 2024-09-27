import React from 'react';
import { SVGS } from '../assets';
import _ from 'lodash';

interface FeedsItemIconProps {
  addInfo: any;
}

export const FeedsItemIcon: React.FC<FeedsItemIconProps> = ({ addInfo }) => {
  const getIcons = (status: string) => {
    if (!_.isNil(SVGS[status])) {
      const SVG = SVGS[status];
      return <SVG />;
    } else {
      return <SVGS.Created />;
    }
  };

  return getIcons(addInfo?.status);
};
