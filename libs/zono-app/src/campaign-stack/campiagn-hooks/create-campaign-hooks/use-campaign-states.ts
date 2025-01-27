import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';
import { highlightedMessageOptions } from '../../helper';
import { CampaignDetails } from '@zonofi/seller-rtk-store';

export const useCampaignStates = (campaignDetails?: CampaignDetails) => {
  const [states, setStates] = useState<{
    highlightedOptionsModal: boolean;
    selectedHighlightedKey: string;
    customMessageModal: boolean;
    campaignName: string;
    isKeyboardShow: boolean;
  }>({
    highlightedOptionsModal: false,
    selectedHighlightedKey: '',
    customMessageModal: false,
    campaignName: '',
    isKeyboardShow: false,
  });

  const [highlightedMessageData, setHighlightedMessageData] = useState(
    highlightedMessageOptions
  );

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setStates((prevState) => ({
          ...prevState,
          isKeyboardShow: true,
        }));
      }
    );

    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () =>
        setStates((prevState) => ({
          ...prevState,
          customMessageModal: false,
          isKeyboardShow: false,
        }))
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const onHighlightedMessagePress = (key: string) => {
    Keyboard.dismiss();
    setStates((prevState) => ({
      ...prevState,
      highlightedOptionsModal: true,
      selectedHighlightedKey: key,
      customMessageModal: false,
    }));
  };

  const closeModal = () => {
    setStates((prevState) => ({
      ...prevState,
      highlightedOptionsModal: false,
    }));
  };

  return {
    states,
    setStates,
    closeModal,
    highlightedMessageData,
    setHighlightedMessageData,
    onHighlightedMessagePress,
  };
};
