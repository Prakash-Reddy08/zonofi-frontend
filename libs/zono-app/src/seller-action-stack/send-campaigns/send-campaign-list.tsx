import React from 'react';
import { FlatList } from 'react-native';
import { CampaignItem } from '@zonofi/seller-rtk-store';
import {
  CampaignItemView,
  CampaignListEmptyComponent,
  globalStyles,
} from '@zonofi/zono-app';

interface SendCampaignListProps {
  data: CampaignItem[];
  onCreateCampaign: () => void;
  onCampaignItemPress: (item: CampaignItem) => void;
}

export const SendCampaignList: React.FC<SendCampaignListProps> = (props) => {
  const {
    data: CampaignData,
    onCreateCampaign = () => {},
    onCampaignItemPress = () => {},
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
        globalStyles.pB80,
        CampaignData.length === 0 && { flexGrow: 1 },
      ]}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={() => {
        return (
          <CampaignListEmptyComponent onCreateCampaign={onCreateCampaign} />
        );
      }}
    />
  );
};
