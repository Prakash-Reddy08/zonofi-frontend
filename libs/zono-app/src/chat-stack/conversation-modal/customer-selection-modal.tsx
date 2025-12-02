import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { forwardRef, Ref } from 'react';
import { BottomSheetModalWrapper, Text, TouchableEvent } from '../../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';

interface CustomerSelectionModalProps {
  handleClose?: () => void;
}

export const CustomerSelectionModal = forwardRef(
  (
    { handleClose }: CustomerSelectionModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={['96%']}
        enablePanDownToClose={false}
        enableDynamicSizing={false}
        onBackdropPress={handleClose}
        handleComponent={null}
        onDismiss={handleClose}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.borderRdTop16,
            globalStyles.pV20,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold18,
                { color: colors['lightTheme'].jetBlack },
              ]}
            >
              {'Select Customer'}
            </Text>
            <TouchableEvent onPress={handleClose}>
              <SVGS.CrossBlack />
            </TouchableEvent>
          </View>
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
