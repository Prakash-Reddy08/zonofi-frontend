import { SignedUrlResponse } from '@zonofi/seller-rtk-store';
import { FlatList, Image, TouchableOpacity } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { EmptyStateView } from '../common';
import { Strings } from '../locales';

interface MediaListProps {
  media: SignedUrlResponse[];
  isLoading: boolean;
  onZoomImage: (url: string) => void;
}

export const MediaList: React.FC<MediaListProps> = ({
  media,
  isLoading,
  onZoomImage,
}) => {
  return (
    <FlatList
      data={media}
      numColumns={3}
      columnWrapperStyle={[globalStyles.gap2]}
      contentContainerStyle={{ paddingVertical: 2, paddingHorizontal: 2 }}
      style={[globalStyles.gap2]}
      renderItem={({ item }) => {
        return (
          <TouchableOpacity
            onPress={() => {
              if (item.file) onZoomImage(item.file);
            }}
          >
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
            headerText={Strings.NO_IMAGE_FOUND}
            icon={
              <Icon
                name={'images'}
                type={'entypo'}
                size={32}
                color={colors['lightTheme'].black}
              />
            }
          />
        )
      }
    />
  );
};
