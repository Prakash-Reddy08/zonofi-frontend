import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';
import { HeaderWithSub } from './header-with-sub';

interface LatestInvoiceCardProps {}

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
              Latest Invoice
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
                View all Invoices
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
                Invoice Number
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
            <HeaderWithSub header="Invoiced Qty" sub="50" />
          </View>
        </>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <HeaderWithSub
            header="Order Number"
            sub="#EOPWE323"
            subPositionEnd={false}
          />

          <HeaderWithSub header="Invoice Amount" sub="₹20,854" />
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
            style={{
              backgroundColor:
                colors['lightTheme'].brandiesBlue10PercentOpacity,
              borderRadius: 15,
              padding: 5,
            }}
          >
            <Icon
              name="download"
              type="feather"
              color={colors['lightTheme'].brandiesBlue}
              size={15}
            />
          </TouchableOpacity>
        </View>
      }
    />
  );
};
