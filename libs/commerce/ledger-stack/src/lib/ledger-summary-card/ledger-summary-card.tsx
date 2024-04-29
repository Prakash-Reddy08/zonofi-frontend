import { colors, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { ThemeConsumer } from 'react-bootstrap/esm/ThemeProvider';
import { StyleSheet, View } from 'react-native';
import LedgerSummaryCardInfo from '../ledger-summary-card-info/ledger-summary-card-info';

export interface SummaryCardData {
  heading: string;
  value: string | number;
  color?: string;
  bold?: boolean;
}

/* eslint-disable-next-line */
export interface LedgerSummaryCardProps {
  data: SummaryCardData[];
}

export const LedgerSummaryCard: React.FC<LedgerSummaryCardProps> = ({
  data,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[styles.container, { borderColor: theme.highlight.secondary }]}
    >
      {data.map((item, index) => (
        <React.Fragment key={index}>
          <LedgerSummaryCardInfo
            heading={item.heading}
            value={item.value}
            color={item?.color}
            bold={item?.bold}
          />
          {index < data.length - 1 && <View style={styles.vDivider} />}
        </React.Fragment>
      ))}
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  vDivider: {
    height: '50%',
    width: 1,
    backgroundColor: colors.metallicSilver.opacity20,
    marginHorizontal: '1%',
  },
  container: {
    borderRadius: 6,
    // borderColor: colors.onyx.color,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '50%',
    marginHorizontal: '2%',
    paddingVertical: '1%',
  },
});

export default LedgerSummaryCard;
