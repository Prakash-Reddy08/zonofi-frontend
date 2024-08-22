import React, { useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { PartyAccountBook } from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { getDocType } from '../helpers';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { TransactionTypes } from '../types';
import { getFormattedAmount } from '@zonofi/common';
import { Text } from '../common';
import { Divider } from 'react-native-paper';

interface LedgerInfoCardProps {
  item: PartyAccountBook;
  index: number;
  onPress: (id: string, docNumber: string) => void;
  screen?: string;
  isLast?: boolean;
}

const LedgerInfoCardView: React.FC<LedgerInfoCardProps> = ({
  item,
  index,
  onPress,
  screen = '',
  isLast = false,
}) => {
  const isFromThread = useMemo(() => screen === 'thread', [screen]);

  const formattedTransaction = useMemo(() => {
    const isCredit = item.debitAmount === 0;
    const isDebit = item.creditAmount === 0;

    if (isCredit) {
      return {
        leftText: Strings.CREDIT_ON_X.replace(
          'X',
          moment(item?.transactionDate).format('DD MMMM h:mm A')
        ),
        rightText: (
          <View>
            <Icon
              type="feather"
              name="arrow-up-right"
              size={16}
              style={{ color: colors['lightTheme'].danger }}
            />
          </View>
        ),
        textColor: colors['lightTheme'].cherryRed,
        amount: item.creditAmount,
      };
    } else if (isDebit) {
      return {
        leftText: Strings.DEBIT_ON_X.replace(
          'X',
          moment(item?.transactionDate).format('DD MMMM h:mm A')
        ),
        rightText: (
          <View>
            <Icon
              type="feather"
              name="arrow-down-left"
              size={16}
              style={{ color: colors['lightTheme'].cashyGreen }}
            />
          </View>
        ),
        textColor: colors['lightTheme'].cashyGreen,
        amount: item.debitAmount,
      };
    } else {
      return {
        leftText: '',
        rightText: '',
        textColor: colors['lightTheme'].textPrimary,
        amount: 0,
      };
    }
  }, [item]);

  const getChipColor = (type: string) => {
    switch (type) {
      case TransactionTypes.INVOICE:
        return colors['lightTheme'].apricotCream;
      case TransactionTypes.PAYMENT:
        return colors['lightTheme'].lavenderMist;
      case TransactionTypes.DEBIT_NOTE:
        return colors['lightTheme'].pinkLavender;
      case TransactionTypes.CREDIT_NOTE:
        return colors['lightTheme'].roseQuartz;
      default:
        return colors['lightTheme'].apricotCream;
    }
  };

  const getInvoiceChip = (item: PartyAccountBook) => {
    return (
      <View
        style={[
          globalStyles.pH4,
          globalStyles.pV2,
          globalStyles.borderRd2,
          globalStyles.flexRowAlCenterJcCenter,
          {
            backgroundColor: getChipColor(item?.transactionType),
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {getDocType(item?.transactionType)}
        </Text>
      </View>
    );
  };

  return (
    <>
      {item?.type === 'month' ? (
        <View
          style={[
            globalStyles.alCentJcCenter,
            globalStyles.pV8,
            isFromThread && index === 0 && globalStyles.borderRdTop12,
            {
              backgroundColor: colors['lightTheme'].silverGray,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold12,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >
            {item?.month}
          </Text>
        </View>
      ) : (
        <View
          style={[
            { backgroundColor: colors['lightTheme'].secondary },
            globalStyles.pH12,
            isFromThread ? globalStyles.pV18 : globalStyles.pV16,
            isFromThread && isLast && globalStyles.borderRdBottom12,
            !isFromThread && globalStyles.borderRd8,
            !isFromThread && globalStyles.mV6,
          ]}
        >
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}
          >
            <View style={[globalStyles.flexRowAlCenterJcCenter]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.mR3,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {moment(item?.transactionDate).format('MMMM DD')}{' '}
              </Text>
              {getInvoiceChip(item)}
            </View>
            
            <View style={[globalStyles.flexRow]}>
              <Text>
                {' '}
                {item?.debitAmount === 0 ? (
                  <Icon
                    type="feather"
                    name="arrow-down-left"
                    size={18}
                    style={{ color: colors['lightTheme'].checkGreen }}
                  />
                ) : (
                  <Icon
                    type="feather"
                    name="arrow-up-right"
                    size={18}
                    style={{ color: colors['lightTheme'].danger }}
                  />
                )}
              </Text>
              <View>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    {
                      color:
                        item?.debitAmount === 0
                          ? colors['lightTheme'].checkGreen
                          : colors['lightTheme'].danger,
                    },
                  ]}
                >
                  {getFormattedAmount(formattedTransaction.amount)}
                </Text>
              </View>
            </View>
          </View>
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}
          >
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                {
                  color: colors['lightTheme'].textSecondary,
                  maxWidth: ACTUAL_WIDTH * 0.55,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {Strings.DOC_NO}{' '}
              </Text>
              {item.docNumber}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              <Text
                style={[
                  { color: colors['lightTheme'].textSecondary },
                  globalStyles.ttHovesRegular14,
                ]}
              >
                {Strings.BAL}{' '}
              </Text>
              {getFormattedAmount(item?.balance)}
            </Text>
          </View>
          {item?.transactionType === TransactionTypes.PAYMENT && (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.alignSelfFlexEnd,
              ]}
            >
              <TouchableOpacity
                style={[globalStyles.alignSelfFlexEnd]}
                onPress={() => onPress(item?.paymentId, item?.docNumber)}
              >
                <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                  <Text
                    style={[
                      { color: colors['lightTheme'].brandiesBlue },
                      globalStyles.ttHovesDemiBold12,
                    ]}
                  >
                    {Strings.VIEW_DETS}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
      {isFromThread && !isLast && (
        <Divider
          style={[
            globalStyles.divider,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        />
      )}
    </>
  );
};

export const LedgerInfoCard = React.memo(LedgerInfoCardView);
