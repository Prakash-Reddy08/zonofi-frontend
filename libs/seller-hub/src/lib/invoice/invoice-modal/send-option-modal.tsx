import React from 'react';
import './send-option-modal.scss';
import { Dialog, Radio, Slide } from '@mui/material';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';
import { Divider } from '../../components';

interface SendOptionsModalProps {
  open: boolean;
  onClose: () => void;
  optionType: string;
  onRequestPress: () => void;
  onInvoicPress: () => void;
}

export const SendOptionsModal: React.FC<SendOptionsModalProps> = ({
  open,
  onClose,
  optionType = '',
  onRequestPress,
  onInvoicPress,
}) => {
  const sendOptions = [
    {
      key: 'payment',
      title: 'Payment Request',
      description: 'Customer never seen before.',
      icon: SVGS.SendPayment,
      onPress: onRequestPress,
    },
    {
      key: 'invoice',
      title: 'Invoices',
      description:
        'Customer has order history in Gokul Refoils and Solvent Ltd',
      icon: SVGS.SendInvoice,
      onPress: onInvoicPress,
    },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      PaperProps={{
        className: 'send-modal__paper',
        sx: {
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          margin: 0,
          maxWidth: '100%',
          borderTopLeftRadius: '16px',
          borderTopRightRadius: '16px',
        },
      }}
      sx={{
        '& .MuiDialog-container': {
          alignItems: 'flex-end',
        },
      }}
    >
      <View className="send-modal">
        <View className="send-modal__header">
          <View>
            <Text className="send-modal__header-title font-semibold">Send</Text>
            <Text className="send-modal__header-desc font-regular">
              {'Select what action you want to make'}
            </Text>
          </View>
          <TouchableOpacity className="send-modal__cross" onPress={onClose}>
            <img src={SVGS.CloseCross} alt="Close" width={16} height={16} />
          </TouchableOpacity>
        </View>

        <View className="send-modal__content">
          {sendOptions.map((option, index) => (
            <>
              <TouchableOpacity
                key={option.key}
                className={`send-modal__option`}
                onPress={option.onPress}
              >
                <View className={`send-modal__option_v2 `}>
                  <img src={option.icon} />
                  <View className="send-modal__info">
                    <Text className="send-modal__title font-semibold">
                      {option.title}
                    </Text>
                    <Text className="send-modal__description font-regular">
                      {option.description}
                    </Text>
                  </View>
                </View>
                <img
                  src={
                    optionType === option.key
                      ? SVGS.SelectedRadio
                      : SVGS.CircleUnselected
                  }
                />
              </TouchableOpacity>
              {index !== sendOptions.length - 1 && (
                <Divider className="bottom-divide-style" />
              )}
            </>
          ))}
        </View>
      </View>
    </Dialog>
  );
};
