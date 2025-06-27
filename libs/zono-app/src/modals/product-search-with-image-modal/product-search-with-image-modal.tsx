import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React from 'react';
import { BottomSheetModalWrapper, Divider, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { BottomSheetModalHeader } from '../bottomsheet-modal-header';
import { ACTUAL_WIDTH } from '../../constants';
import { View } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { useGetMediaActions } from '@zonofi/chats-native';
import { Image as CropRectImage } from 'react-native-image-crop-picker';
import {
  dispatch,
  ErrorVariants,
  showToast,
  updateImageSearchKey,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';
import { getFileSize } from '../../helpers';
import { Strings } from '../../locales';
import { isIos } from '@zonofi/common';

interface Props {
  onCloseHandler: () => void;
}
export const ProductSearchWithImageModal = React.forwardRef<
  BottomSheetModal,
  Props
>((props, ref) => {
  // props
  const { onCloseHandler } = props;
  // modal wrapper props,
  const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);

  // handler
  const onClose = () => {
    ref?.current?.dismiss();
  };

  const onUploadPic = async (media: CropRectImage) => {
    onClose();
    const imageSize = getFileSize(media.size);
    if (imageSize.unit === 'mb' && imageSize.size > 2) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.IMAGE_SIZE_LIMIT,
          responseStatus: '',
          type: ErrorVariants.DANGER,
        })
      );
    } else {
      dispatch(
        updateImageSearchKey({
          path: media.path,
          type: media.mime,
          width: media.width,
          height: media.height,
        })
      );
      setTimeout(onCloseHandler, 100);
    }
  };

  const { onGalleryOpen, onCameraOpen } = useGetMediaActions({
    onUploadPic,
    onUploadDoc: () => {},
    onClose: onClose,
  });
  const actions = React.useMemo(
    () => [
      {
        icon: <SVGS.CameraBlack fill={colors['lightTheme'].black} />,
        text: Strings.SEARCH_WITH_CAMERA,
        onPress: onCameraOpen,
      },
      {
        icon: <SVGS.PhotoBlack fill={colors['lightTheme'].black} />,
        text: Strings.SEARCH_WITH_PHOTO,
        onPress: onGalleryOpen,
      },
    ],
    []
  );

  return (
    <BottomSheetModalWrapper
      ref={ref}
      index={0}
      snapPoints={animatedSnapPoints}
      handleHeight={animatedHandleHeight}
      contentHeight={animatedContentHeight}
      enableOverDrag={false}
      enableContentPanningGesture={false}
      handleIndicatorStyle={[
        { width: 0, backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
      onBackdropPress={() => {
        onClose();
      }}
      backgroundStyle={{
        backgroundColor: colors['lightTheme'].cloudedPearl,
      }}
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
          headerText={Strings.PRODUCT_SEARCH}
          headerStyle={{ minWidth: ACTUAL_WIDTH * 0.5 }}
          containerStyle={[
            {
              borderBottomWidth: 0,
              backgroundColor: colors['lightTheme'].cloudedPearl,
            },
          ]}
        />
        <View
          style={[
            globalStyles.mT10,
            globalStyles.mH16,
            globalStyles.borderRd12,
            isIos() ? globalStyles.mB50 : globalStyles.mB20,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {actions.map((item, index) => (
            <React.Fragment key={index}>
              <TouchableOpacity
                onPress={item.onPress}
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.p16,
                  globalStyles.gap16,
                ]}
              >
                {item.icon}
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].primaryTextBlack },
                  ]}
                >
                  {item.text}
                </Text>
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
});
