import { useEffect } from 'react';
import {
  dispatch,
  getBodyPartKeysData,
  updateTemplateCampaignData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const useBodyPartKeys = (bodyPartText: string) => {
  const bodyPartKeysData = useAppSelector(getBodyPartKeysData);

  useEffect(() => {
    if (bodyPartText) {
      const regex = /\*?\{\{(\d+)\}\}\*?/g;
      let match;
      const placeholdersArray = [];

      while ((match = regex.exec(bodyPartText)) !== null) {
        const placeholder = match[0].replace(/\*/g, '');
        placeholdersArray.push({
          key: placeholder,
          label: '',
          value: '',
        });
      }

      placeholdersArray.sort((a, b) => {
        const matchA = a.key.match(/\d+/);
        const matchB = b.key.match(/\d+/);

        const numA = matchA ? parseInt(matchA[0], 10) : 0;
        const numB = matchB ? parseInt(matchB[0], 10) : 0;
        return numA - numB;
      });

      dispatch(
        updateTemplateCampaignData({
          bodyPartKeysData: placeholdersArray,
        })
      );
    }
  }, [bodyPartText]);

  return bodyPartKeysData;
};
