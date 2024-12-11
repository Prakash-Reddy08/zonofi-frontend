import moment from 'moment';
import { CTWADetailData } from '../../../types';
import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { Text } from '../../../common';
import { getMetricValue } from '../../../helpers';

interface CampaignMoreDataCardInterface {
  moreData: CTWADetailData | null;
}

export const CampaignMoreDataCard: React.FC<CampaignMoreDataCardInterface> = ({
  moreData,
}) => {
  const CTWAData = [
    {
      id: 0,
      title: 'Target Customers',
      value: getMetricValue(Number(moreData?.customersCount)),
    },
    {
      id: 1,
      title: 'Products',
      value: getMetricValue(Number(moreData?.productsCount)),
    },
    {
      id: 2,
      title: 'Campaign Ad ID',
      value: moreData?.campaignAdID ?? 'N.A.',
    },
    {
      id: 3,
      title: 'Post ID',
      value: moreData?.postId ?? 'N.A.',
    },
    {
      id: 4,
      title: 'Schedule',
      value: `${moment(moreData?.startDate).format('DD MMM YYYY')} to  ${moment(
        moreData?.endDate
      ).format('DD MMM YYYY')}`,
    },
  ];

  return (
    <View
      style={[
        globalStyles.pH16,
        globalStyles.pV20,
        globalStyles.mB12,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white, elevation: 3 },
      ]}
    >
      {CTWAData?.map((item, index) => {
        return (
          <View
            key={index}
            style={[index !== CTWAData.length - 1 && globalStyles.mB16]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {item?.title}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryTextBlack },
              ]}
            >
              {item?.value}
            </Text>
          </View>
        );
      })}
    </View>
  );
};
