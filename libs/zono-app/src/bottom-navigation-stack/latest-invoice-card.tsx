import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../constants';

interface LatestInvoiceCardProps {}
const states = {
  upload: 'Upload Return',
  invoiced: 'Invoiced',
};
const ICON_SIZE = 15;
export const LatestInvoiceCard: React.FC<LatestInvoiceCardProps> = () => {
  return (
    <ThreeVerticalSectionsCard
      firstSection={
        <>
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            <Text
              style={[
                globalStyles.poppinBold16,
                {
                  color: colors['lightTheme'].textPrimary,
                },
              ]}
            >
              {Strings.LATEST_INVOICE}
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
                {Strings.VIEW_ALL_INVOICES}
              </Text>
              <Icon
                type="antdesign"
                name="right"
                color={colors['lightTheme'].brandiesBlue}
                size={12}
              />
            </TouchableOpacity>
          </View>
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
                {Strings.INVOICE_NUMBER}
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
            <HeaderWithSub header={Strings.INVOICE_QTY} sub="50" />
          </View>
        </>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <HeaderWithSub
            header={Strings.ORDER_NUMBER}
            sub="#EOPWE323"
            subPositionEnd={false}
          />

          <HeaderWithSub header={Strings.INVOICE_NUMBER} sub="₹20,854" />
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
          <TouchableOpacity
            style={[
              globalStyles.p5,
              globalStyles.borderRd15,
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
