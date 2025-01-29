import React from 'react';
import { View } from 'react-native';
import { Container } from './container';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { colors, globalStyles } from '../../../../styles';
import { SVGS } from '../../../../assets';
import { Divider, Tag, Text } from '../../../../common';
import { HeaderWithSub } from '../../../../bottom-navigation-stack';
import { ACTUAL_WIDTH } from '../../../../constants';

interface SectionValue {
  title: string;
  value: string | number;
  width?: number;
  flex?: number;
  isLink?: boolean;
  onPress?: () => void;
}

interface Section {
  title?: string;
  value: string | SectionValue[];
}
interface Props {
  numOfBoxes?: number;
  totalWeightINKg?: number;
  status?: string;
  destination?: string;
  termsOfDelivery?: string;
  dispatchDate?: string;
  invoiceInfo?: {
    id: string;
    refInvoiceNumber: string;
    onPress: () => void;
  };
  orderInfo?: {
    id: string;
    refOrderNumber: string;
    onPress: () => void;
  };
  dispatchBy?: string;
  dispatchDocNumber?: string;
}

export const DispatchCard: React.FC<Props> = ({
  numOfBoxes,
  totalWeightINKg,
  status,
  destination,
  termsOfDelivery,
  invoiceInfo,
  orderInfo,
  dispatchDate,
  dispatchBy,
  dispatchDocNumber,
}) => {
  const dispatchInfo: Section = {
    title: '',
    value: [
      {
        title: 'No. of Boxes',
        value: numOfBoxes || 'N/A',
        width: 1 / 3.8,
      },
      {
        title: 'Total Weight',
        value: totalWeightINKg || 'N/A',
        width: 1 / 3.8,
      },
      {
        title: 'Dispatch Date',
        value: dispatchDate
          ? moment(dispatchDate).format('MMMM DD, YYYY')
          : 'N/A',
        width: 1 / 3.8,
      },
      {
        title: 'Destination',
        value: destination || 'N/A',
        width: 1,
      },
    ],
  };

  const termsOfDeliveryInfo: Section = {
    title: 'Terms of Delivery',
    value: termsOfDelivery || 'N/A',
  };

  const reference: Section = {
    title: 'Reference',
    value: [
      {
        title: 'Order Number',
        value: orderInfo?.refOrderNumber || 'N/A',
        isLink: !!orderInfo?.id,
        onPress: () => {
          orderInfo?.onPress();
        },
        flex: 1 / 2,
      },
      {
        title: 'Invoice Number',
        value: invoiceInfo?.refInvoiceNumber || 'N/A',
        isLink: !!invoiceInfo?.id,
        onPress: () => {
          invoiceInfo?.onPress();
        },
        flex: 1 / 2,
      },
    ],
  };

  const sections = [dispatchInfo, termsOfDeliveryInfo, reference];
  return (
    <View style={globalStyles.gap12}>
      <Container>
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
            <SVGS.DispatchGreenTick />
            <View>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].black,
                  },
                ]}
              >
                {dispatchDocNumber || 'N/A'}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {dispatchBy}
              </Text>
            </View>
          </View>
          <Tag
            backgroundColor={colors['lightTheme'].buttercream}
            text={status || 'N/A'}
            textColor={colors['lightTheme'].goldenBrown}
          />
        </View>
        <Divider style={[globalStyles.divider]} />
        <View>
          {sections.map((section, index) => {
            return (
              <View style={[globalStyles.gap16]}>
                {!!section?.title && (
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold10,
                      {
                        color: colors['lightTheme'].black,
                      },
                    ]}
                  >
                    {section.title.toUpperCase()}
                  </Text>
                )}
                <View
                  style={[
                    globalStyles.flexRow,
                    globalStyles.flexWrap,
                    globalStyles.gap12,
                  ]}
                >
                  {!Array.isArray(section.value) ? (
                    <Text
                      style={[
                        globalStyles.ttHovesMedium14,
                        {
                          color: colors['lightTheme'].black,
                        },
                      ]}
                    >
                      {section.value}
                    </Text>
                  ) : (
                    section.value.map((item, index) => {
                      const isLink = Boolean(item.isLink && item.value);
                      return (
                        <HeaderWithSub
                          key={index}
                          header={item.title}
                          sub={item.value}
                          subColor={
                            colors['lightTheme'][
                              isLink ? 'lynxBlue' : 'textPrimary'
                            ]
                          }
                          containerStyle={{
                            ...(item.width
                              ? { width: ACTUAL_WIDTH * 0.8 * item.width }
                              : {}),
                            ...(item.flex ? { flex: item.flex } : {}),
                          }}
                          onPress={() => item?.onPress?.()}
                          isIcon={isLink}
                          icon={
                            <Icon
                              name="external-link"
                              type={'evilicon'}
                              size={18}
                              color={colors['lightTheme'].lynxBlue}
                            />
                          }
                        />
                      );
                    })
                  )}
                </View>
                {index + 1 !== sections.length && (
                  <Divider style={[globalStyles.divider, globalStyles.mB16]} />
                )}
              </View>
            );
          })}
        </View>
      </Container>
    </View>
  );
};
