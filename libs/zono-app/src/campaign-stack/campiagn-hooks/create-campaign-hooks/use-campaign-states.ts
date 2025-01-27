import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';
import { TemplateTypeEnum, highlightedMessageOptions } from '../../helper';
import {
  CampaignDetails,
  dispatch,
  updateTemplateCampaignType,
} from '@zonofi/seller-rtk-store';

export const useCampaignStates = (campaignDetails?: CampaignDetails) => {
  const { campaignName = '', productView = '' } = campaignDetails ?? {};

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
    if (campaignName) {
      setStates((prevState) => ({
        ...prevState,
        campaignName: campaignName,
      }));
    }
  }, [campaignName]);

  useEffect(() => {
    if (productView) {
      const templateType =
        productView === 'GALLERY'
          ? TemplateTypeEnum.CAROUSAL
          : TemplateTypeEnum.ONE_FORM;
      dispatch(updateTemplateCampaignType(templateType));
    }
  }, [productView]);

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
