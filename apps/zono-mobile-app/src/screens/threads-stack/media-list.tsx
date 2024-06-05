import { ImageType } from '@zonofi/pubnub-common';
import { SignedUrlResponse } from '@zonofi/seller-rtk-store';
import {
    ACTUAL_HEIGHT,
    ACTUAL_WIDTH,
    EmptyStateView,
    SVGS,
    globalStyles,
} from '@zonofi/zono-app';
import {
    ActivityIndicator,
    FlatList,
    Image,
    TouchableOpacity
} from 'react-native';

interface MediaListProps {
  media: SignedUrlResponse[];
  isLoading: boolean;
}


export const MediaList: React.FC<MediaListProps> = ({ media, isLoading }) => {
  const imagesType = Object.values(ImageType);
  console.log('images Type => ', imagesType);
  return (
    <FlatList
      data={media}
      numColumns={3}
      columnWrapperStyle={[globalStyles.gap2]}
      contentContainerStyle={{ paddingVertical: 2, paddingHorizontal: 2 }}
      style={[globalStyles.gap2]}
      renderItem={({ item }) => {
        return (
          <TouchableOpacity onPress={() => {}}>
            <Image
              source={{ uri: item.file }}
              style={[
                globalStyles.m2,
                {
                  width: ACTUAL_WIDTH * 0.32,
                  height: ACTUAL_HEIGHT * 0.2,
                },
              ]}
              resizeMode="stretch"
            />
          </TouchableOpacity>
        );
      }}
      ListEmptyComponent={
        isLoading ? (
          <ActivityIndicator />
        ) : (
          <EmptyStateView
            headerText="No Image Found"
            icon={<SVGS.NoProduct />}
          />
        )
      }
    />
  );
};
