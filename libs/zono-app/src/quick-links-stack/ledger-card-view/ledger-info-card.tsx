import React, { useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import moment from 'moment';

import { PartyAccountBook } from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';

import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';
import { TransactionTypes } from '../../types';
import { Strings } from '../../locales';
import { Text } from '../../common';

import { formatWithCrDr } from './format-value';

interface LedgerInfoCardProps {
  item: PartyAccountBook;
  index: number;
  isLast?: boolean;
  onPress: (id: string, docNumber: string) => void;
}

const LedgerInfoCardView: React.FC<LedgerInfoCardProps> = ({
  item,
  index,
  isLast = false,
  onPress,
}) => {
  const isCredit = item.debitAmount === 0;

  const formattedTransaction = useMemo(() => {
    return {
      amount: isCredit ? item.creditAmount : item.debitAmount,
      textColor: isCredit
        ? colors.lightTheme.checkGreen
        : colors.lightTheme.cherryRed,
      iconName: isCredit ? 'arrow-down-left' : 'arrow-up-right',
      iconColor: isCredit
        ? colors.lightTheme.checkGreen
        : colors.lightTheme.danger,
    };
  }, [item, isCredit]);

  const getChipColor = (type: string) => {
    const typeColors: Record<string, string> = {
      [TransactionTypes.INVOICE]: colors.lightTheme.apricotCream,
      [TransactionTypes.PAYMENT]: colors.lightTheme.lavenderMist,
      [TransactionTypes.DEBIT_NOTE]: colors.lightTheme.pinkLavender,
      [TransactionTypes.CREDIT_NOTE]: colors.lightTheme.roseQuartz,
    };
    return typeColors[type] || colors.lightTheme.apricotCream;
  };

  const renderMonthDivider = () => (
    <View
      style={[
        globalStyles.alCentJcCenter,
        globalStyles.pV8,
        { backgroundColor: colors.lightTheme.silverGray },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold12,
          { color: colors.lightTheme.black },
        ]}
      >
        {item.month}
      </Text>
    </View>
  );

  const renderInvoiceChip = () => (
    <View
      style={[
        globalStyles.pH4,
        globalStyles.pV2,
        globalStyles.borderRd2,
        globalStyles.flexRowAlCenterJcCenter,
        item.transactionTypeName && {
          backgroundColor: getChipColor(item.transactionType),
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium10,
          { color: colors.lightTheme.textPrimary },
        ]}
      >
        {item.transactionTypeName}
      </Text>
    </View>
  );

  const renderLedgerInfo = () => (
    <View
      style={[
        { backgroundColor: colors.lightTheme.secondary },
        globalStyles.pH12,
        globalStyles.pV16,
        globalStyles.borderRd8,
        globalStyles.mV6,
      ]}
    >
      {/* Date + Type */}
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}>
        <View style={globalStyles.flexRowAlCenterJcCenter}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mR3,
              { color: colors.lightTheme.textPrimary },
            ]}
          >
            {moment(item.transactionDate).format('MMMM DD')}
          </Text>
          {renderInvoiceChip()}
        </View>

        {/* Amount */}
        <View style={globalStyles.flexRow}>
          <Icon
            type="feather"
            name={formattedTransaction.iconName}
            size={18}
            style={{ color: formattedTransaction.iconColor }}
          />
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: formattedTransaction.textColor },
            ]}
          >
            {getFormattedAmount(formattedTransaction.amount, true)}
          </Text>
        </View>
      </View>

      {/* Doc No + Balance */}
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}>
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            {
              color: colors.lightTheme.textSecondary,
              maxWidth: ACTUAL_WIDTH * 0.55,
            },
          ]}
        >
          {Strings.DOC_NO} {item.docNumber}
        </Text>

        <Text
          style={[
            globalStyles.ttHovesRegular14,
            { color: colors.lightTheme.textSecondary },
          ]}
        >
          {Strings.BAL} {formatWithCrDr(item.balance)}
        </Text>
      </View>

      {/* View details CTA */}
      {item.transactionType === TransactionTypes.PAYMENT && (
        <TouchableOpacity
          style={globalStyles.alignSelfFlexEnd}
          onPress={() => onPress(item.paymentId || '', item.docNumber)}
        >
          <Text
            style={[
              { color: colors.lightTheme.brandiesBlue },
              globalStyles.ttHovesDemiBold12,
            ]}
          >
            {Strings.VIEW_DETS}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <>
      {item.type === 'month' ? renderMonthDivider() : renderLedgerInfo()}
      {!isLast && (
        <Divider
          style={[
            globalStyles.divider,
            { backgroundColor: colors.lightTheme.cloudedPearl },
          ]}
        />
      )}
    </>
  );
};

export const LedgerInfoCard = React.memo(LedgerInfoCardView);
