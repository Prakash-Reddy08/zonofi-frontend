import React, { useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import { PartyAccountBook } from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { getFormattedAmount, getDocType } from '../helpers';
import { Text } from 'react-native';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { TransactionTypes } from '../types';

interface LedgerInfoCardProps {
  item: PartyAccountBook;
  onPress: (id: string, docNumber: string) => void;
}

const LedgerInfoCardView: React.FC<LedgerInfoCardProps> = ({
  item,
  onPress,
}) => {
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

  const invoiceTypes = [
    { type: 'Purchase Invoice', color: '#FEE2BE' },
    { type: 'Debit Note', color: '#F9D5FE' },
    { type: 'Credit Note', color: '#CDFAE4' },
    { type: 'Payment Txn', color: '#DDDEFF' },
  ];

  const getInvoiceChip = (item) => {
    return (
      <View
        style={[
          globalStyles.pH4,
          globalStyles.borderRd2,
          globalStyles.flexRowAlCenterJcCenter,
          {
            backgroundColor: item?.paymentId
              ? invoiceTypes?.[3]?.color
              : item?.debitAmount > 0
              ? invoiceTypes?.[1]?.color
              : item?.creditAmount > 0
              ? invoiceTypes?.[2]?.color
              : 'transparent',
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {item?.paymentId
            ? invoiceTypes?.[3]?.type
            : item?.debitAmount > 0
            ? invoiceTypes?.[1]?.type
            : item?.creditAmount > 0
            ? invoiceTypes?.[2]?.type
            : ''}
        </Text>
      </View>
    );
  };

  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].secondary },
        globalStyles.pH12,
        globalStyles.pV15,
        globalStyles.borderRd8,
        globalStyles.mV6,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}>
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
          <Text>{getDocType(item?.transactionType)}</Text>
        </View>

        <View style={[globalStyles.flexRow]}>
          <Text>
            {' '}
            {item?.debitAmount === 0 ? (
              <Icon
                type="feather"
                name="arrow-up-right"
                size={18}
                style={{ color: colors['lightTheme'].danger }}
              />
            ) : (
              <Icon
                type="feather"
                name="arrow-down-left"
                size={18}
                style={{ color: colors['lightTheme'].checkGreen }}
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
                      ? colors['lightTheme'].danger
                      : colors['lightTheme'].checkGreen,
                },
              ]}
            >
              {getFormattedAmount(formattedTransaction.amount)}
            </Text>
          </View>
        </View>
      </View>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}>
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
            {Strings.DOC_NO}{' '}
          </Text>
          {item?.docNumber}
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
            globalStyles.pV1,
          ]}
        >
          {/* <Text>{`${Strings.REF_ID}-`}</Text> */}
          <TouchableOpacity
            style={[globalStyles.alignSelfFlexEnd]}
            onPress={() => onPress(item?.paymentId, item?.docNumber)}
          >
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mT2,
              ]}
            >
              <Text
                style={[
                  { color: colors['lightTheme'].textFour },
                  fonts.ttHovesMedium,
                ]}
              >
                {Strings.VIEW_DETS}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export const LedgerInfoCard = React.memo(LedgerInfoCardView);
