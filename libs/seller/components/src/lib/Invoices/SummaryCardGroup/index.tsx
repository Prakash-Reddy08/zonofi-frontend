//@ts-nocheck

import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { Colors } from '../colors';
import SummaryCard from '../SummaryCard';
import { InvoiceSummaryCardGroupType } from '../types/enum';

interface SummaryCardGroupProps {
  getSelectedStatusId: (selectedStatusId: string) => void;
  SummaryCards: InvoiceSummaryCardGroupType;
  LoadingStatus: { loading: boolean; error: string };
  initialSelectedId: string;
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
        return <Text style={{ color: 'white' }}>{Loading.error}</Text>;
      } else {
        if (SummaryCards) {
          return SummaryCards.summaryCard.map((value) => {
            return (
              <Pressable
                key={(Math.random() * 100).toString()}
                onPressIn={() => {
                  getSelectedStatusId(value.id);
                }}
                style={{ marginRight: 20, borderColor: '#1b1c24' }}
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
  };

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        borderRadius: 10,
        marginTop: 20,
        marginHorizontal: 10,
      }}
    >
      {getSummaryCards(SummaryCards, LoadingStatus)}
    </View>
  );
};

export default SummaryCardGroup;
