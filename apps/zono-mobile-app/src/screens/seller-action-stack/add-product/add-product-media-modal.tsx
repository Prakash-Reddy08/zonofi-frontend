import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { useGetMediaActions } from '@zonofi/chats-native';
import {
  ACTUAL_WIDTH,
  BottomSheetModalHeader,
  BottomSheetModalWrapper,
  colors,
  globalStyles,
  GradientButton,
  Strings,
  SVGS,
  Text,
  UploadFile,
} from '@zonofi/zono-app';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { DocumentPickerResponse } from 'react-native-document-picker';
import Icon from 'react-native-easy-icon';
import { Image as CropRectImage } from 'react-native-image-crop-picker';
import { Divider } from 'react-native-paper';
import { v4 as uuidv4 } from 'uuid';
import { GalleryContainer } from './gallery-container';
import { PhotoProps } from './type';
import { isIos } from '@zonofi/common';

interface Props {
  onMediaUpload: (
    imgs: UploadFile[],
    isAppend: boolean,
    currentImgId: string | null
  ) => void;
  galleryImgs: PhotoProps[];
}

export const AddProductMediaModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const { galleryImgs, onMediaUpload } = props;
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const [isLoading, setIsLoading] = React.useState(false);
    const [galleryPhotos, setGalleryPhotos] = React.useState<PhotoProps[]>([
      {
        id: uuidv4(),
        type: '',
        path: '',
        isEmpty: true,
      },
    ]);

    const galleryPhotosSelectedCount = React.useMemo(
      () => galleryPhotos.filter((item) => item.isSelected).length,
      [galleryPhotos]
    );

    const onUpdateGalleryPhotos = (photos: PhotoProps[]) => {
      setGalleryPhotos(photos);
    };

    const onClose = () => {
      ref?.current?.dismiss();
      if (galleryPhotosSelectedCount) {
        setGalleryPhotos(galleryImgs);
      }
    };

    const onUploadPic = async (media: CropRectImage[] | CropRectImage) => {
      if (Array.isArray(media)) {
        const newImages = media.map((img) => ({
          id: uuidv4(),
          type: img?.mime,
          path: img?.path,
          isNew: true,
        }));
        onMediaUpload(newImages, true, null);
      } else {
        onMediaUpload(
          [
            {
              type: media?.mime,
              path: media?.path,
              id: uuidv4(),
              isNew: true,
            },
          ],
          true,
          null
        );
      }
      onClose();
    };
    const onUploadDoc = async (response: DocumentPickerResponse[]) => {
      onMediaUpload(
        [
          {
            type: response?.[0]?.type || '',
            path: response?.[0]?.uri,
          },
        ],
        true,
        null
      );
      onClose();
    };

    const { onCameraOpen, onGalleryOpen } = useGetMediaActions({
      onUploadPic,
      onUploadDoc,
      onClose: onClose,
      galleryOptions: {
        multiple: true,
      },
      cameraOptions: {
        cropping: false,
      },
    });

    const onButtonPress = () => {
      setIsLoading(true);
      Promise.resolve()
        .then(() => {
          onClose();
          const selectedPhotos = galleryPhotos
            .filter((item) => item.isSelected)
            .map((item) => ({
              type: item?.type,
              path: item?.path,
              isNew: true,
              id: uuidv4(),
            }));
          onMediaUpload(selectedPhotos, true, null);
        })
        .finally(() => {
          setIsLoading(false);
        });
    };

    const actions = [
      {
        name: 'Photo camera',
        icon: <SVGS.CameraBlack fill={colors['lightTheme'].black} />,
        onPress: onCameraOpen,
      },
      // {
      //   name: 'Video camera',
      //   icon: <SVGS.MediaVideo />,
      //   onPress: () => {},
      // },
      // {
      //   name: 'Media files',
      //   icon: <SVGS.MediaFile />,
      //   onPress: onDocumentOpen,
      // },
      // {
      //   name: 'Youtube or other video URL',
      //   icon: <SVGS.LinkBlack />,
      //   onPress: () => {},
      // },
    ];

    React.useEffect(() => {
      setGalleryPhotos(galleryImgs);
    }, [galleryImgs]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        enableOverDrag={false}
        enableContentPanningGesture={false}
        enableDynamicSizing
        enablePanDownToClose={false}
        handleIndicatorStyle={[
          globalStyles.mB12,
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <BottomSheetModalHeader
            onClose={onClose}
            headerText={
              galleryPhotosSelectedCount
                ? `${galleryPhotosSelectedCount} selected`
                : Strings.ADD_MEDIA
            }
          />
          <GalleryContainer
            photos={galleryPhotos}
            onUpdateGalleryPhotos={onUpdateGalleryPhotos}
            onGalleryOpen={onGalleryOpen}
          />
          {!galleryPhotosSelectedCount && (
            <View
              style={[
                isIos() ? globalStyles.mB50 : globalStyles.mB24,
                globalStyles.mH16,
                globalStyles.borderRd12,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              {actions.map((action, index) => (
                <React.Fragment key={index}>
                  <TouchableOpacity
                    style={[
                      globalStyles.flexRowAlCenterJcSpaceBetn,
                      globalStyles.pL14,
                      globalStyles.pV16,
                    ]}
                    onPress={action.onPress}
                  >
                    <View
                      style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}
                    >
                      <View
                        style={[
                          globalStyles.borderRd100,
                          globalStyles.p10,
                          {
                            backgroundColor: colors['lightTheme'].cloudedPearl,
                          },
                        ]}
                      >
                        {action.icon}
                      </View>
                      <Text
                        style={[
                          globalStyles.ttHovesMedium16,
                          {
                            color: colors['lightTheme'].primaryTextBlack,
                          },
                        ]}
                      >
                        {action.name}
                      </Text>
                    </View>
                    <Icon
                      type={'antdesign'}
                      name="right"
                      size={22}
                      color={colors['lightTheme'].midGrey}
                      style={[globalStyles.mR20]}
                    />
                  </TouchableOpacity>
                  {index !== actions.length - 1 && (
                    <Divider
                      style={[
                        globalStyles.dividerGray,
                        { backgroundColor: colors['lightTheme'].background },
                      ]}
                    />
                  )}
                </React.Fragment>
              ))}
            </View>
          )}
          {!!galleryPhotosSelectedCount && (
            <View
              style={[
                globalStyles.pH16,
                globalStyles.pV16,
                isIos() && globalStyles.pB30,
              ]}
            >
              <GradientButton
                onPress={onButtonPress}
                isLoading={isLoading}
                disabled={isLoading}
                text={Strings.ADD}
                gradientColor={Array(2).fill(colors['lightTheme'].black)}
              />
            </View>
          )}
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
