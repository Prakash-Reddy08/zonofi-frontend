import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import SummaryCard from '../summary-card/summary-card';
import EStyleSheet from 'react-native-extended-stylesheet';

/* eslint-disable-next-line */

interface Cards {
  heading: string;
  value: string | number;
  color: string;
  isButton?: boolean;
  buttonAction?: () => void;
}
export interface SummaryCardHeaderProps {
  heading: string;
  description?: string;
  cards: Cards[];
  extraCard?: React.ReactNode;
  setSelected?: React.Dispatch<React.SetStateAction<string>>;
  selected?: string;
}

export const SummaryCardHeader: React.FC<SummaryCardHeaderProps> = ({
  heading,
  description,
  cards,
  extraCard,
  setSelected,
  selected,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.heading,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          },
        ]}
      >
        {heading}
        {description && ` - ${description}`}
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {extraCard && extraCard}
        {cards.map((x, index) =>
          x?.isButton ? (
            <TouchableOpacity
              style={[
                { marginLeft: 10 },
                selected === x?.heading && {
                  borderStyle: 'solid',
                  borderWidth: 1.6,
                  borderColor: '#4481B4',
                  borderRadius: 6,
                },
              ]}
              key={index}
              onPress={() => {
                setSelected && setSelected(x?.heading);
                x?.buttonAction && x?.buttonAction();
              }}
            >
              <SummaryCard
                heading={x?.heading}
                value={x?.value?.toString()}
                color={x?.color ?? theme.text.primary}
                module={heading}
              />
            </TouchableOpacity>
          ) : (
            <View style={{ marginLeft: 10 }} key={index}>
              <SummaryCard
                heading={x?.heading}
                value={x?.value?.toString()}
                color={x?.color ?? theme.text.primary}
                module={heading}
              />
            </View>
          )
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 8,
  },
  heading: {
    fontSize: 20,
    paddingLeft: 12,
  },
});

export default SummaryCardHeader;
