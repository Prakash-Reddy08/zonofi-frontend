import React, { Ref } from 'react';
import { View } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, DualButtonRow, Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { ACTUAL_WIDTH } from '../../../constants';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';
import { isIos } from '@zonofi/common';

interface DeleteFileActionProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteFileAction = React.forwardRef(
  (props: DeleteFileActionProps, ref: Ref<BottomSheetModal>) => {
    const { onCancel, onConfirm } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].white,
        }}
        enablePanDownToClose={false}
        handleIndicatorStyle={[
          globalStyles.mB30,
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.25,
          },
        ]}
        onBackdropPress={onCancel}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View style={[globalStyles.mT6]}>
            <View style={[globalStyles.mV25, globalStyles.alignItemsCenter]}>
              <SVGS.SureDeletion />
            </View>
            <Text
              style={[
                globalStyles.ttHovesRegular17,
                globalStyles.textAlignCenter,
                globalStyles.mB40,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.SURE_DELETE_ATTACHMENT}
            </Text>

            <View
              style={[
                globalStyles.pH16,
                globalStyles.mT22,
                isIos() ? globalStyles.mB40 : globalStyles.mB24,
              ]}
            >
              <DualButtonRow
                leftButtonText={Strings.CANCEL}
                leftOnPress={onCancel}
                rightButtonText={Strings.CONFIRM}
                rightOnPress={onConfirm}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
