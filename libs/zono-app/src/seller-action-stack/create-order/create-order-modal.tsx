import React, { memo, Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { SVGS } from '../../assets';
import { ThreadActionModal } from '../../threads-stack';
import { Strings } from '../../constants';
import { colors } from '../../styles';
import { useCreateOrderActions } from '../../hooks';

interface CreateOrderModalProps {
  onClose: () => void;
}

const getIconByType = (type: string, color: string) => {
  switch (type) {
    case 'photo':
      return <SVGS.PhotoBlack fill={color} />;
    case 'camera':
      return <SVGS.CameraBlack fill={color} />;
    case 'csv':
      return <SVGS.CSVfile fill={color} />;
    case 'catalogue':
      return <SVGS.Catalogue fill={color} />;
    default:
      return null;
  }
};

export const CreateOrderModal = React.forwardRef(
  (props: CreateOrderModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const snapPoints = React.useMemo(() => ['40%'], []);
    const onModalClose = () => {
      //@ts-ignore
      ref.current?.close();
    };

    const { createOrderActions: defaultActions } =
      useCreateOrderActions(onModalClose);

    const createOrderActions = defaultActions.map((action) => ({
      ...action,
      icon: getIconByType(action.iconType, colors['lightTheme'].black),
    }));

    return (
      <ThreadActionModal
        ref={ref}
        onBackdropPress={onClose}
        onLeftTextPress={onClose}
        tittleText={Strings.CREATE_ORDER}
        threadActionData={createOrderActions}
        snapPoints={snapPoints}
      />
    );
  },
);
