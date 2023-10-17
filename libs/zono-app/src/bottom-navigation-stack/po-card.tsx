import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../constants';

interface LatestInvoiceCardProps {}
const ICON_SIZE = 15;
export const LatestInvoiceCard: React.FC<LatestInvoiceCardProps> = () => {
  return (
    <ThreeVerticalSectionsCard
      firstSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT2]}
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
              {Strings.PO_X.replace('X', '#TNQ9Y6M2NK')}
            </Text>
          </View>
          <HeaderWithSub header={Strings.SKU_COUNT} sub="50" />
        </View>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <HeaderWithSub
            header={Strings.ORDER_NUMBER}
            sub="#EOPWE323"
            subPositionEnd={'flex-start'}
          />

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
              Upload Return
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].persianIndigo },
                globalStyles.mL12,
              ]}
            >
              Invoiced
            </Text>
          </View>
          <TouchableOpacity
            style={[
              globalStyles.borderRd15,
              globalStyles.p5,
              {
                backgroundColor:
                  colors['lightTheme'].brandiesBlue10PercentOpacity,
              },
            ]}
          >
            <Icon
              name="download"
              type="feather"
              color={colors['lightTheme'].brandiesBlue}
              size={ICON_SIZE}
            />
          </TouchableOpacity>
        </View>
      }
    />
  );
};
