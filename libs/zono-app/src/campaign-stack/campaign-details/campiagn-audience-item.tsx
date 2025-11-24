import React from 'react';
import { View } from 'react-native';
import {
  CampaignAudienceData,
  getSelectedItemsIds,
  useAppSelector,
  CampaignAudienceType,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import { Avatar, TouchableEvent, Text } from '../../common';
import moment from 'moment';
import { ActivityIndicator } from 'react-native-paper';
import { ACTUAL_WIDTH } from '../../constants';

interface CampaignAudienceItemProps {
  audience: CampaignAudienceData;
  onAudiencePress?: (item: CampaignAudienceData) => void;
  onDeletePress?: (item: CampaignAudienceData) => void;
  deleteLoading?: boolean;
  isSelectedAll?: boolean;
  campaignAudienceType?: CampaignAudienceType;
}

export const CampaignAudienceItem: React.FC<CampaignAudienceItemProps> = ({
  audience,
  onAudiencePress,
  onDeletePress,
  deleteLoading,
  isSelectedAll,
  campaignAudienceType,
}) => {
  const selectedAudienceItems = useAppSelector(getSelectedItemsIds);
  const isSelected = selectedAudienceItems.includes(
    audience?.customerId as string
  );

  return (
    <View style={[globalStyles.mT18]}>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <TouchableEvent
          style={[globalStyles.flexRowAlCenter]}
          onPress={() => onAudiencePress?.(audience)}
        >
          {isSelected ? <SVGS.SquareSelected /> : <SVGS.SquareUnselected />}

          <View style={[globalStyles.flexRowAlCenter]}>
            {campaignAudienceType === CampaignAudienceType.CUSTOMER && (
              <Avatar
                size={32}
                title={audience?.name}
                labelStyles={{ fontSize: 12 }}
                styles={{ marginHorizontal: 0, marginLeft: 12 }}
              />
            )}

            <View style={[globalStyles.mL12]}>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  {
                    color: colors['lightTheme'].phantomBlack,
                    maxWidth: ACTUAL_WIDTH * 0.6,
                  },
                ]}
                numberOfLines={1}
              >
                {audience?.name || '-'}
              </Text>
              {audience?.createdAt && (
                <Text
                  style={[
                    globalStyles.ttHovesRegular10,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                >
                  {moment(audience?.createdAt).format('DD/MM/YY')}
                </Text>
              )}
            </View>
          </View>
        </TouchableEvent>

        {deleteLoading ? (
          <ActivityIndicator
            size={18}
            color={colors['lightTheme'].red70Opacity}
            style={[globalStyles.mR6]}
          />
        ) : (
          <TouchableEvent
            onPress={() => onDeletePress?.(audience)}
            disabled={deleteLoading || isSelectedAll}
          >
            <SVGS.DeleteM
              fill={
                isSelectedAll
                  ? colors['lightTheme'].ashGray
                  : colors['lightTheme'].red70Opacity
              }
            />
          </TouchableEvent>
        )}
      </View>
    </View>
  );
};
