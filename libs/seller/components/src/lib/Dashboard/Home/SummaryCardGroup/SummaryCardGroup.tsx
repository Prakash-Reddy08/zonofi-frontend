import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { DashboardColors } from '../../colors';
import SummaryCard from '../SummaryCard/SummaryCard';
import { SummaryCardGroupType } from '../../enum';

interface SummaryCardGroupProps {
  SummaryCards: SummaryCardGroupType;
  LoadingStatus: { loading: boolean; error: string };
  selectedStatusId;
}

const SummaryCardGroup: React.FC<SummaryCardGroupProps> = ({
  SummaryCards,
  LoadingStatus,
  selectedStatusId,
}) => {
  //@ts-ignore
  const getSummaryCards = (
    SummaryCards: SummaryCardGroupType,
    Loading: { loading: boolean; error: string }
  ) => {
    if (Loading.loading) {
      return (
        <ActivityIndicator
          color={DashboardColors.zonoDarkGrey}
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
              <View
                key={(Math.random() * 100).toString()}
                style={{ marginRight: 20, borderColor: '#1b1c24' }}
              >
                <SummaryCard
                  key={(Math.random() * 100).toString()}
                  amount={value.amount}
                  summaryType={value.id}
                  selectedId={selectedStatusId}
                />
              </View>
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
      }}
    >
      {getSummaryCards(SummaryCards, LoadingStatus)}
    </View>
  );
};

export default SummaryCardGroup;
