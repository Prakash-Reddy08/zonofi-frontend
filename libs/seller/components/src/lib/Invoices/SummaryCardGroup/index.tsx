import React, { useContext } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { Colors } from '../colors';
import SummaryCard from '../SummaryCard';
import { InvoiceSummaryCardGroupType } from '../types/enum';
import { ThemeContext } from '@zonofi/shared';

interface SummaryCardGroupProps {
  getSelectedStatusId: (selectedStatusId: string) => void;
  SummaryCards: InvoiceSummaryCardGroupType;
  LoadingStatus: { loading: boolean; error: string };
  selectedStatusId: string;
}

const SummaryCardGroup: React.FC<SummaryCardGroupProps> = ({
  getSelectedStatusId,
  SummaryCards,
  LoadingStatus,
  selectedStatusId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getSummaryCards = (
    SummaryCards: InvoiceSummaryCardGroupType,
    Loading: { loading: boolean; error: string }
  ) => {
    if (Loading.loading) {
      return (
        <ActivityIndicator
          color={Colors.zonoDarkGrey}
          size={'large'}
          style={{
            height: '9.25vh',
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      );
    } else {
      if (Loading.error) {
        return (
          <Text style={{ color: theme.text.primary }}>{Loading.error}</Text>
        );
      } else {
        if (SummaryCards) {
          return SummaryCards.summaryCard.map((value) => {
            return (
              <Pressable
                key={(Math.random() * 100).toString()}
                onPressIn={() => {
                  getSelectedStatusId(value.id);
                }}
                style={{marginHorizontal: 10}}
                onPress={() => {
                  getSelectedStatusId(value.id);
                }}
              >
                <SummaryCard
                  key={(Math.random() * 100).toString()}
                  amount={value.amount}
                  summaryType={value.id}
                  selectedId={selectedStatusId}
                />
              </Pressable>
            );
          });
        }
      }
    }
    return null;
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        borderRadius: 10,
        alignSelf: 'flex-end'
        // marginTop: 20,
      }}
    >
      {getSummaryCards(SummaryCards, LoadingStatus)}
    </View>
  );
};

export default SummaryCardGroup;
