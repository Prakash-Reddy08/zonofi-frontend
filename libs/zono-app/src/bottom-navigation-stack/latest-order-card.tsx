import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../constants';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';

interface LatestOrderCardProps {
  isLatest: boolean;
  onPress?: () => void;
}
const states = {
  upload: 'Upload Return',
  invoiced: 'Invoiced',
};
const ICON_SIZE = 12;
export const LatestOrderCard: React.FC<LatestOrderCardProps> = ({
  isLatest = true,
  onPress,
}) => {
  return (
    <ThreeVerticalSectionsCard
      onPress={onPress}
      firstSection={
        <>
          {isLatest && (
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <Text
                style={[
                  globalStyles.poppinBold16,
                  {
                    color: colors['lightTheme'].textPrimary,
                  },
                ]}
              >
                {Strings.LATEST_ORDER}
              </Text>
              <TouchableOpacity style={[globalStyles.flexRowAlCenterJcCenter]}>
                <Text
                  style={[
                    globalStyles.poppinSemiBold12,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  {Strings.VIEW_ALL_ORDERS}
                </Text>
                <Icon
                  type="antdesign"
                  name="right"
                  color={colors['lightTheme'].brandiesBlue}
                  size={ICON_SIZE}
                />
              </TouchableOpacity>
            </View>
          )}
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
          >
            <View>
              <Text
                style={[
                  globalStyles.poppinMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {Strings.ORDER_DATE_X.replace('X', '27/04/2023')}
              </Text>
              <Text
                style={[
                  globalStyles.mT2,
                  globalStyles.poppinSemiBold16,
                  {
                    color: colors['lightTheme'].crayolaBlue,
                  },
                ]}
              >
                #SDQTBY85
              </Text>
            </View>
            <HeaderWithSub header={Strings.PO_NUMBER} sub="TNQ9Y6M2NK" />
          </View>
        </>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <HeaderWithSub
            header={Strings.ERP_NUMBER}
            sub="R82WKJCR9P"
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.SKU_COUNT}
            sub="65"
            subPositionEnd={false}
          />
          <HeaderWithSub header={Strings.ORDER_AMOUNT} sub="₹20,854" />
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.mT12, globalStyles.flexRowAlCenterJcSpaceBetn]}
        >
          <View style={[globalStyles.flexRow]}>
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].metallicSunburst },
              ]}
            >
              {states.upload}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].persianIndigo },
                globalStyles.mL12,
              ]}
            >
              {states.invoiced}
            </Text>
          </View>
        </View>
      }
    />
  );
};
