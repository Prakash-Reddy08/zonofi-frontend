import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { HeaderWithSub } from './header-with-sub';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';

interface LatestReturnCardProps {
  isLatest?: boolean;
}
const states = {
  upload: 'Upload Return',
  invoiced: 'Invoiced',
};

export const LatestReturnCard: React.FC<LatestReturnCardProps> = ({
  isLatest = true,
}) => {
  return (
    <ThreeVerticalSectionsCard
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
                {Strings.LATEST_RETURN}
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
                  {Strings.VIEW_ALL_RETURNS}
                </Text>
                <Icon
                  type="antdesign"
                  name="right"
                  color={colors['lightTheme'].brandiesBlue}
                  size={12}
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
                {Strings.RETURN_DATE_X.replace('X', '27/04/2023')}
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
                #X98BO3P
              </Text>
            </View>
            <HeaderWithSub header={Strings.BATCH_CNT} sub="50" />
          </View>
        </>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <View style={[globalStyles.flexRowAlCenterJcCenter]}>
            <Avatar.Image
              source={{
                uri: `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww&w=1000&q=80`,
              }}
              size={40}
              style={[globalStyles.mH12]}
            />
            <HeaderWithSub
              header={Strings.RETURN_X.replace('X', 'CFA')}
              sub="Yaditasri Haldar"
              subPositionEnd={false}
            />
          </View>

          <HeaderWithSub header={Strings.INVOICE_AMOUNT} sub="₹20,854" />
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
