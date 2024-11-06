import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import { useGetMediaActions } from '@zonofi/chats-native';
import {
  ACTUAL_WIDTH,
  BottomSheetModalWrapper,
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
  useAddProductContext,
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

interface Props {}

export const AddProductMediaModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const { images, setImages } = useAddProductContext();
    const [galleryPhotos, setGalleryPhotos] = React.useState<PhotoProps[]>([
      {
        id: uuidv4(),
        type: '',
        path: '',
        isEmpty: true,
      },
    ]);

    const onUpdateGalleryPhotos = (photos: PhotoProps[]) => {
      setGalleryPhotos(photos);
    };

    const onClose = () => {
      ref?.current?.dismiss();
    };
    const onUploadPic = async (media: CropRectImage) => {
      onClose();

      setImages((prev) => [
        ...prev,
        {
          type: media?.mime,
          path: media?.path,
        },
      ]);
    };
    const onUploadDoc = async (response: DocumentPickerResponse[]) => {
      onClose();
      setImages((prev) => [
        ...prev,
        {
          type: response?.[0]?.type || '',
          path: response?.[0]?.uri,
        },
      ]);
    };
    const { onCameraOpen, onGalleryOpen, onDocumentOpen } = useGetMediaActions({
      onUploadPic,
      onUploadDoc,
      onClose: onClose,
    });
    const fetchPhotos = async () => {
      try {
        const photos = await CameraRoll.getPhotos({
          first: 20, // Number of photos to retrieve
          assetType: 'Photos', // 'All', 'Photos', or 'Videos'
        });
        setGalleryPhotos((prev) => [
          ...prev,
          ...photos.edges.map((node) => ({
            id: uuidv4(),
            path: node.node.image.filepath || node.node.image.uri,
            type: node.node.image.extension || '',
          })),
        ]);
      } catch (error) {
        console.log('photo library error => ', error);
      }
    };

    const actions = [
      {
        name: 'Photo camera',
        icon: <SVGS.CameraBlack />,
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
      // fetchPhotos();
    }, []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        enableOverDrag={false}
        enableContentPanningGesture={false}
        enableDynamicSizing={true}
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
            {
              backgroundColor: colors['lightTheme'].cloudedPearl,
            },
          ]}
        >
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.flex1,
              globalStyles.borderBWith1,
              globalStyles.pH16,
              globalStyles.pB16,
              {
                borderBottomColor: colors['lightTheme'].grey25Opacity,
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <TouchableOpacity onPress={onClose} style={globalStyles.flex1}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <Text
              style={[
                globalStyles.flex1,
                globalStyles.ttHovesDemiBold18,
                globalStyles.textAlignCenter,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.ADD_MEDIA}
            </Text>
            <View style={globalStyles.flex1} />
          </View>
          <GalleryContainer
            photos={galleryPhotos}
            onUpdateGalleryPhotos={onUpdateGalleryPhotos}
            onGalleryOpen={onGalleryOpen}
          />
          <View
            style={[
              globalStyles.mH16,
              globalStyles.mB16,
              globalStyles.borderRd12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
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
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
