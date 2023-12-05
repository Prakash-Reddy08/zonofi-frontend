import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { BlurBackground } from '../common';
import { colors, globalStyles } from '../styles';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';

interface UploadProfileModalProps {
  onCameraOpen: () => void;
  onGalleryOpen: () => void;
}

export const UploadProfileModal = forwardRef(
  (props: UploadProfileModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const { onCameraOpen, onGalleryOpen } = props;
    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        backdropComponent={() => <BlurBackground />}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <UploadView
            onClose={() => {
              ref?.current?.close();
            }}
            onCameraOpen={onCameraOpen}
            onGalleryOpen={onGalleryOpen}
          />
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);

interface UploadViewProps extends UploadProfileModalProps {
  onClose: () => void;
}
const UploadView: React.FC<UploadViewProps> = ({
  onClose,
  onCameraOpen,
  onGalleryOpen,
}) => {
  return (
    <View
      style={[
        globalStyles.pV12,
        globalStyles.topBorderR24,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
      ]}
    >
      
      <View
        style={[
          globalStyles.mB15,
          globalStyles.pB10,
          {
            borderColor: colors['lightTheme'].grey50Opacity,
          },
        ]}
      >
        <TouchableOpacity
          onPress={onClose}
          style={[globalStyles.posAbsolute, globalStyles.posLeft15]}
        >
          <Icon
            type="feather"
            name="x"
            color={colors['lightTheme'].textSecondary}
            size={25}
          />
        </TouchableOpacity>
        <Text
          style={[
            globalStyles.poppinSemiBold18,
            globalStyles.alignSelfCenter,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.UPLOAD_PHOTO}
        </Text>
      </View>
      <Divider style={[globalStyles.divider]} />
      <TouchableOpacity
        style={[globalStyles.flexRow, globalStyles.p12]}
        onPress={onCameraOpen}
      >
        <SVGS.CameraUpload />
        <Text
          style={[
            globalStyles.mL16,
            globalStyles.poppinMedium16,
            { color: colors['lightTheme'].lightBlack },
          ]}
        >
          {Strings.TAKE_PHOTO}
        </Text>
      </TouchableOpacity>
      <Divider style={[globalStyles.divider, globalStyles.mH12]} />
      <TouchableOpacity
        style={[globalStyles.flexRow, globalStyles.p12]}
        onPress={onGalleryOpen}
      >
        <SVGS.GalleryUpload />
        <Text
          style={[
            globalStyles.mL16,
            globalStyles.poppinMedium16,
            { color: colors['lightTheme'].lightBlack },
          ]}
        >
          {Strings.CHOOSE_FROM_PHOTOS}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
