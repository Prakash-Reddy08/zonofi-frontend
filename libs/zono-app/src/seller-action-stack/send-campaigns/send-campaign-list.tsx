import React from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import { CampaignItem } from '@zonofi/seller-rtk-store';
import {
  CampaignItemView,
  CampaignListEmptyComponent,
  colors,
  globalStyles,
} from '@zonofi/zono-app';

interface SendCampaignListProps {
  data: CampaignItem[];
  onCreateCampaign: () => void;
  onCampaignItemPress: (item: CampaignItem) => void;
  handleEndReached: () => void;
  paginatedLoading?: boolean;
}

export const SendCampaignList: React.FC<SendCampaignListProps> = (props) => {
  const {
    data: CampaignData,
    onCreateCampaign = () => {},
    onCampaignItemPress = () => {},
    handleEndReached = () => {},
    paginatedLoading,
  } = props;

  return (
    <FlatList
      data={CampaignData}
      renderItem={({ item, index }) => (
        <CampaignItemView
          item={item}
          index={index}
          onCampaignItemPress={onCampaignItemPress}
        />
      )}
      keyExtractor={(_, index) => `${index}`}
      contentContainerStyle={[
        globalStyles.pT16,
        globalStyles.pB100,
        CampaignData.length === 0 && { flexGrow: 1 },
      ]}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={() => {
        return (
          <CampaignListEmptyComponent onCreateCampaign={onCreateCampaign} />
        );
      }}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.2}
      ListFooterComponent={
        paginatedLoading ? (
          <ActivityIndicator
            size={'large'}
            color={colors['lightTheme'].black}
          />
        ) : null
      }
    />
  );
};
