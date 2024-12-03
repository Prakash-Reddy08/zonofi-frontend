import { FlashList } from '@shopify/flash-list/src';
import { ImageBox } from './image-box';
import { PhotoProps } from './type';

interface GalleryContainerProps {
  photos: PhotoProps[];
  onUpdateGalleryPhotos: (photos: PhotoProps[]) => void;
  onGalleryOpen: () => void;
}

export const GalleryContainer: React.FC<GalleryContainerProps> = ({
  photos,
  onUpdateGalleryPhotos,
  onGalleryOpen,
}) => {
  const onPress = (photo: PhotoProps) => {
    if (photo.isEmpty) {
      onGalleryOpen();
    } else {
      const updatedPhotos = photos.map((item) =>
        item.id === photo.id
          ? {
              ...item,
              isSelected: !photo.isSelected,
            }
          : item
      );
      onUpdateGalleryPhotos(updatedPhotos);
    }
  };

  const renderItem = ({ item }: { item: PhotoProps }) => {
    return <ImageBox onPress={onPress} photo={item} />;
  };

  return (
    <FlashList
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingVertical: 16,
      }}
      data={photos}
      renderItem={renderItem}
      estimatedItemSize={40}
    />
  );
};
