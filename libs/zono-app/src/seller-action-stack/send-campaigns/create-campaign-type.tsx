import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Divider, Text } from '../../common';
import Icon from 'react-native-easy-icon';
import { CampaignType } from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Strings } from '../../locales';
interface CreateCampaignTypeProps {
  campaignTypeData: CampaignType[];
  onCampaignTypePress: (id: number) => void;
  showLoader?: boolean;
}

export const CreateCampaignType: React.FC<CreateCampaignTypeProps> = ({
  campaignTypeData,
  onCampaignTypePress,
  showLoader = false,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <View style={[globalStyles.mT24]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.CAMPAIGN_TYPE}
      </Text>

      {campaignTypeData.map((item, index) => {
        return (
          <View key={index}>
            {showLoader ? (
              <ShimmerView
                height={ACTUAL_HEIGHT * 0.09}
                width={ACTUAL_WIDTH * 0.92}
                visible={false}
                shimmerStyle={[
                  item?.first && globalStyles.borderRdTop12,
                  item?.last && globalStyles.borderRdBottom12,
                ]}
              />
            ) : (
              <>
                <TouchableOpacity
                  onPress={() => onCampaignTypePress(item.id)}
                  activeOpacity={0.7}
                  style={[
                    globalStyles.flexRow,
                    globalStyles.p16,
                    item?.first && globalStyles.borderRdTop12,
                    item?.last && globalStyles.borderRdBottom12,
                    { backgroundColor: colors['lightTheme'].white },
                  ]}
                >
                  <Icon
                    type={'material'}
                    name={
                      item.selected
                        ? 'radio-button-on'
                        : 'radio-button-unchecked'
                    }
                    color={
                      item.selected
                        ? colors['lightTheme'].brandiesBlue
                        : colors['lightTheme'].textSecondary
                    }
                    size={24}
                  />

                  <View style={[globalStyles.mL8]}>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium16,
                        globalStyles.mB3,
                        { color: colors['lightTheme'].secondaryBlack },
                      ]}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={[
                        globalStyles.ttHovesRegular12,
                        {
                          color: colors['lightTheme'].textSecondary,
                          maxWidth: ACTUAL_WIDTH * 0.7,
                        },
                      ]}
                    >
                      {item.description}
                    </Text>
                  </View>
                </TouchableOpacity>
                {item?.first && (
                  <Divider
                    style={{
                      backgroundColor: colors['lightTheme'].cloudedPearl,
                      height: 2,
                    }}
                  />
                )}
              </>
            )}
          </View>
        );
      })}
    </View>
  );
};
