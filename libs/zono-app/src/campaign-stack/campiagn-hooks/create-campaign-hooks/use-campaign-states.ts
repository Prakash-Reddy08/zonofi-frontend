import { useEffect, useState, useCallback } from 'react';
import { Keyboard } from 'react-native';
import { highlightedMessageOptions } from '../../helper';
import {
  CampaignDetails,
  dispatch,
  updateTemplateCampaignType,
} from '@zonofi/seller-rtk-store';
import { TemplateTypeEnum } from '../../../types';
import { isIos } from '@zonofi/common';

export const useCampaignStates = (campaignDetails?: CampaignDetails) => {
  const { campaignName: initialCampaignName = '', productView = '' } =
    campaignDetails ?? {};

  const [campaignName, setCampaignName] = useState(initialCampaignName);
  const [states, setStates] = useState({
    highlightedOptionsModal: false,
    selectedHighlightedKey: '',
    customMessageModal: false,
    isKeyboardShow: false,
  });

  const [highlightedMessageData, setHighlightedMessageData] = useState(
    highlightedMessageOptions
  );

  useEffect(() => {
    setCampaignName(initialCampaignName);
  }, [initialCampaignName]);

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
      isIos() ? 'keyboardWillShow' : 'keyboardDidShow',
      () => {
        setStates((prevState) => ({
          ...prevState,
          isKeyboardShow: true,
        }));
      }
    );

    const keyboardDidHideListener = Keyboard.addListener(
      isIos() ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setStates((prevState) => ({
          ...prevState,
          isKeyboardShow: false,
          customMessageModal: false,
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
    campaignName,
    setCampaignName,
    closeModal,
    highlightedMessageData,
    setHighlightedMessageData,
    onHighlightedMessagePress,
  };
};
