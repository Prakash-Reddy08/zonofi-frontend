import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { Ref, useCallback, useMemo } from 'react';
import { BottomSheetModalWrapper } from '../../common';
import { colors, globalStyles } from '../../styles';
import { TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native';
import { Strings } from '../../constants';
import { SVGS } from '../../assets';
import { Divider } from 'react-native-paper';

interface UploadInvoiceModalProps {
  // itemLevel || orderLevel
  onDocumentOpen: () => void;
  onCameraOpen: () => void;
  onGalleryOpen: () => void;
}

export const UploadInvoiceModal = React.forwardRef(
  (
    { onDocumentOpen, onCameraOpen, onGalleryOpen }: UploadInvoiceModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const snapPoints = React.useMemo(() => ['31%'], []);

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
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
        handleIndicatorStyle={{
          display: 'none',
        }}
        onBackdropPress={onClose}
        onDismiss={onClose}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={globalStyles.mB16}>
            {/* <TouchableOpacity onPress={onClose}>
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
            </TouchableOpacity> */}
            <Text
              style={[
                // globalStyles.posAbsolute,
                // globalStyles.posLeft0,
                // globalStyles.posRight0,
                globalStyles.ttHovesDemiBold18,
                globalStyles.textAlignCenter,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.UPLOAD_INVOICE}
            </Text>
          </View>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.borderRd12,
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
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
