import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThreadActionModal } from '../../../threads-stack';
import { Strings } from '../../../constants';
import { SVGS } from '../../../assets';
import { colors } from '../../../styles';

interface PaymentFileActionProps {
  onClose: () => void;
  onViewImagePress: () => void;
  onParseImagePress?: () => void;
  onDeleteImagePress?: () => void;
  showParseAction?: boolean;
  showDeleteAction?: boolean;
}

export const PaymentFileAction = React.forwardRef(
  (props: PaymentFileActionProps, ref: Ref<BottomSheetModal>) => {
    const {
      onClose,
      onViewImagePress,
      onParseImagePress,
      onDeleteImagePress,
      showParseAction = true,
      showDeleteAction = true,
    } = props;
    const snapPoints = React.useMemo(() => ['32%'], []);

    const baseActions = [
      {
        icon: <SVGS.ViewImage />,
        text: Strings.VIEW_IMAGE,
        onPress: onViewImagePress,
        showLoader: false,
      },
    ];

    const parseAction =
      showParseAction && onParseImagePress
        ? [
            {
              icon: <SVGS.ParseImage />,
              text: Strings.PARSE,
              onPress: onParseImagePress,
              showLoader: false,
            },
          ]
        : [];

    const deleteAction =
      showDeleteAction && onDeleteImagePress
        ? [
            {
              icon: <SVGS.Delete />,
              text: Strings.DELETE,
              onPress: onDeleteImagePress,
              showLoader: false,
              titleColor: colors['lightTheme'].red70Opacity,
            },
          ]
        : [];

    const paymentFileActions = [
      ...baseActions,
      ...parseAction,
      ...deleteAction,
    ];

    return (
      <ThreadActionModal
        ref={ref}
        onBackdropPress={onClose}
        onLeftTextPress={onClose}
        tittleText={Strings.ACTIONS}
        threadActionData={paymentFileActions}
        snapPoints={snapPoints}
      />
    );
  },
);
