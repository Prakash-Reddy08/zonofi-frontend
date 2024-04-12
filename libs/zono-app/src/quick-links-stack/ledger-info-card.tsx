import React, { useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import { PartyAccountBook } from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { getFormattedAmount } from '../helpers';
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
        rightText: Strings.CREDIT,
        textColor: colors['lightTheme'].cherryRed,
        amount: item.creditAmount,
      };
    } else if (isDebit) {
      return {
        leftText: Strings.DEBIT_ON_X.replace(
          'X',
          moment(item?.transactionDate).format('DD MMMM h:mm A')
        ),
        rightText: Strings.DEBIT,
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
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {formattedTransaction.leftText}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {formattedTransaction.rightText}
        </Text>
      </View>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {item?.docNumber}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: formattedTransaction.textColor },
          ]}
        >
          {getFormattedAmount(formattedTransaction.amount)}
        </Text>
      </View>

      {item?.transactionType === TransactionTypes.PAYMENT && (
        <TouchableOpacity
          style={[globalStyles.alignSelfFlexEnd]}
          onPress={() => onPress(item?.paymentId, item?.docNumber)}
        >
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT10]}
          >
            <Text
              style={[
                { color: colors['lightTheme'].black },
                fonts.ttHovesMedium,
              ]}
            >
              {Strings.VIEW_DETS}
            </Text>
            <Icon
              type="antdesign"
              name="right"
              size={15}
              style={{ color: colors['lightTheme'].black }}
            />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

export const LedgerInfoCard = React.memo(LedgerInfoCardView);
