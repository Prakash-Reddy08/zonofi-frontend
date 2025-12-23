import React, { useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { PartyAccountBook } from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH } from '../../constants';
import { getDocType } from '../../helpers';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { TransactionTypes } from '../../types';
import { getFormattedAmount } from '@zonofi/common';
import { Text } from '../../common';
import { Divider } from 'react-native-paper';
import { Strings } from '../../locales';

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
  const isFromThread = screen === 'thread';
  const isCredit = item.debitAmount === 0;

  const formattedTransaction = useMemo(() => {
    const transactionTime = moment(item?.transactionDate).format(
      'DD MMMM h:mm A'
    );
    return {
      leftText: isCredit
        ? Strings.CREDIT_ON_X.replace('X', transactionTime)
        : Strings.DEBIT_ON_X.replace('X', transactionTime),
      rightText: (
        <Icon
          type="feather"
          name={isCredit ? 'arrow-down-left' : 'arrow-up-right'}
          size={16}
          style={{
            color: isCredit
              ? colors['lightTheme'].checkGreen
              : colors['lightTheme'].danger,
          }}
        />
      ),
      amount: isCredit ? item.creditAmount : item.debitAmount,
      textColor: isCredit
        ? colors['lightTheme'].checkGreen
        : colors['lightTheme'].cherryRed,
      iconName: isCredit ? 'arrow-down-left' : 'arrow-up-right',
      iconColor: isCredit
        ? colors['lightTheme'].checkGreen
        : colors['lightTheme'].danger,
    };
  }, [item]);

  const getChipColor = (type: string) => {
    const typeColors = {
      [TransactionTypes.INVOICE]: colors['lightTheme'].apricotCream,
      [TransactionTypes.PAYMENT]: colors['lightTheme'].lavenderMist,
      [TransactionTypes.DEBIT_NOTE]: colors['lightTheme'].pinkLavender,
      [TransactionTypes.CREDIT_NOTE]: colors['lightTheme'].roseQuartz,
    };
    return typeColors[type] || colors['lightTheme'].apricotCream;
  };

  const renderInvoiceChip = (item: PartyAccountBook) => (
    <View
      style={[
        globalStyles.pH4,
        globalStyles.pV2,
        globalStyles.borderRd2,
        globalStyles.flexRowAlCenterJcCenter,
        item?.transactionTypeName && {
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
        {item?.transactionTypeName}
      </Text>
    </View>
  );

  const renderMonthDivider = () => (
    <View
      style={[
        globalStyles.alCentJcCenter,
        globalStyles.pV8,
        isFromThread && index === 0 && globalStyles.borderRdTop12,
        { backgroundColor: colors['lightTheme'].silverGray },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold12,
          { color: colors['lightTheme'].black },
        ]}
      >
        {item?.month}
      </Text>
    </View>
  );

  const renderLedgerInfo = () => (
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
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}>
        <View style={globalStyles.flexRowAlCenterJcCenter}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mR3,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {moment(item?.transactionDate).format('MMMM DD')}{' '}
          </Text>
          {renderInvoiceChip(item)}
        </View>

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

      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}>
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            {
              color: colors['lightTheme'].textSecondary,
              maxWidth: ACTUAL_WIDTH * 0.55,
            },
          ]}
        >
          {Strings.DOC_NO} {item.docNumber}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {Strings.BAL} {getFormattedAmount(item?.balance, true)}
        </Text>
      </View>

      {item?.transactionType === TransactionTypes.PAYMENT && (
        <TouchableOpacity
          style={[globalStyles.alignSelfFlexEnd]}
          onPress={() => onPress(item?.paymentId || '', item?.docNumber)}
        >
          <Text
            style={[
              { color: colors['lightTheme'].brandiesBlue },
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
      {item?.type === 'month' ? renderMonthDivider() : renderLedgerInfo()}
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
