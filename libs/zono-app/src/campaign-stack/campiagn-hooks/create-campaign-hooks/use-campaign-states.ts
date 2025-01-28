import { useEffect, useState, useCallback } from 'react';
import { Keyboard } from 'react-native';
import { highlightedMessageOptions } from '../../helper';
import {
  CampaignDetails,
  dispatch,
  updateTemplateCampaignType,
} from '@zonofi/seller-rtk-store';
import { TemplateTypeEnum } from '../../../types';

export const useCampaignStates = (campaignDetails?: CampaignDetails) => {
  const { campaignName = '', productView = '' } = campaignDetails ?? {};

  const [states, setStates] = useState({
    highlightedOptionsModal: false,
    selectedHighlightedKey: '',
    customMessageModal: false,
    campaignName: campaignName,
    isKeyboardShow: false,
  });

  const [highlightedMessageData, setHighlightedMessageData] = useState(
    highlightedMessageOptions
  );

  useEffect(() => {
    if (campaignName && campaignName !== states.campaignName) {
      setStates((prevState) => ({
        ...prevState,
        campaignName,
      }));
    }
  }, [campaignName, states.campaignName]);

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
      () => {
        setStates((prevState) => ({
          ...prevState,
          customMessageModal: false,
          isKeyboardShow: false,
        }));
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const onHighlightedMessagePress = useCallback((key: string) => {
    Keyboard.dismiss();
    setStates((prevState) => ({
      ...prevState,
      highlightedOptionsModal: true,
      selectedHighlightedKey: key,
      customMessageModal: false,
    }));
  }, []);

  const closeModal = useCallback(() => {
    setStates((prevState) => ({
      ...prevState,
      highlightedOptionsModal: false,
    }));
  }, []);

  return {
    states,
    setStates,
    closeModal,
    highlightedMessageData,
    setHighlightedMessageData,
    onHighlightedMessagePress,
  };
};
