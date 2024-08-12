import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref } from 'react';
import { BottomSheetModalWrapper } from './bottom-sheet-modal-wrapper';
import { colors, globalStyles } from '../styles';
import { TouchableOpacity, View } from 'react-native';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { Divider } from 'react-native-paper';
import { Text } from './text';

interface UploadMediaModalProps {
  // itemLevel || orderLevel
  onDocumentOpen: () => void;
  onCameraOpen: () => void;
  onGalleryOpen: () => void;
}

export const UploadMediaModal = React.forwardRef(
  (
    { onDocumentOpen, onCameraOpen, onGalleryOpen }: UploadMediaModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const onClose = () => {
      // @ts-ignore
      ref.current?.close();
    };

    const uploadActions = [
      {
        icon: <SVGS.UploadBlack />,
        text: Strings.UPLOAD_FILE,
        onPress: onDocumentOpen,
      },
      {
        icon: <SVGS.CameraBlack />,
        text: Strings.TAKE_PHOTO,
        onPress: onCameraOpen,
      },
      {
        icon: <SVGS.PhotoBlack />,
        text: Strings.CHOOSE_FROM_PHOTOS,
        onPress: onGalleryOpen,
      },
    ];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        enableDynamicSizing
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
        handleIndicatorStyle={{
          display: 'none',
        }}
        onBackdropPress={onClose}
        onDismiss={onClose}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={[globalStyles.pH16, globalStyles.mB16]}>
            <TouchableOpacity onPress={onClose}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.alignSelfFlexStart,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <View style={[globalStyles.centerItem]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  globalStyles.textAlignCenter,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {Strings.UPLOAD_INVOICE}
              </Text>
            </View>
          </View>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.borderRd12,
              globalStyles.mH20,
              globalStyles.mB20,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            {uploadActions.map((item, index) => (
              <View>
                <TouchableOpacity
                  onPress={item.onPress}
                  key={index}
                  style={[
                    globalStyles.p16,
                    globalStyles.flexRow,
                    globalStyles.gap12,
                    globalStyles.alignItemsCenter,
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
                {index !== 2 && <Divider style={[globalStyles.divider]} />}
              </View>
            ))}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
