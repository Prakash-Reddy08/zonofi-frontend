import { forwardRef, Ref, useEffect, useMemo, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, Divider, Text } from '../../../../common';
import { colors, globalStyles } from '../../../../styles';
import { SVGS } from '../../../../assets';
import { ACTUAL_WIDTH } from '../../../../constants';
import Icon from 'react-native-easy-icon';
import { Strings } from '../../../../locales';
import { ModalHeaderWithClose } from './modal-header-with-close';

interface AssignTeamMembersModalProps {
  id: string;
  name: string;
  onClose?: () => void;
}

export const AssignTeamMembersModal = forwardRef(
  (props: AssignTeamMembersModalProps, ref: Ref<BottomSheetModal>) => {
    const { id, name, onClose } = props;

    const handleClose = () => {
      onClose?.();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={['90%']}
        enablePanDownToClose
        enableDynamicSizing={false}
        onBackdropPress={handleClose}
        handleComponent={null}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.borderRdTop16,
            globalStyles.pV20,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].whisperBlue },
          ]}
        >
          <ModalHeaderWithClose
            title={Strings.ASSIGN_MEMBERS}
            subTitle={name}
            handleClose={handleClose}
          />
        </View>
      </BottomSheetModalWrapper>
    );
  },
);
