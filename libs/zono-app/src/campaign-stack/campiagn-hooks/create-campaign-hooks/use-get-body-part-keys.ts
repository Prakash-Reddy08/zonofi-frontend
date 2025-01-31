import { useEffect } from 'react';
import {
  TemplateComponent,
  dispatch,
  getBodyPartKeysData,
  updateTemplateCampaignData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

interface UseBodyPartKeysProps {
  bodyPartText: TemplateComponent;
  isEdit: boolean;
}

const sortByKeyNumber = (a: { key: string }, b: { key: string }) => {
  const matchA = a.key.match(/\d+/);
  const matchB = b.key.match(/\d+/);

  const numA = matchA ? parseInt(matchA[0], 10) : 0;
  const numB = matchB ? parseInt(matchB[0], 10) : 0;
  return numA - numB;
};

export const useBodyPartKeys = ({
  bodyPartText,
  isEdit,
}: UseBodyPartKeysProps) => {
  const bodyPartKeysData = useAppSelector(getBodyPartKeysData);

  useEffect(() => {
    if (bodyPartText?.text) {
      const regex = /\*?\{\{(\d+)\}\}\*?/g;
      let match;
      const placeholdersArray: { key: string; label: string; value: string }[] =
        [];

      // For create
      if (!isEdit) {
        while ((match = regex.exec(bodyPartText?.text)) !== null) {
          const placeholder = match[0].replace(/\*/g, '');
          placeholdersArray.push({
            key: placeholder,
            label: '',
            value: '',
          });
        }
      }
      // For edit
      else {
        const exampleKeys = bodyPartText.example?.body_text[0] || [];

        while ((match = regex.exec(bodyPartText?.text)) !== null) {
          const placeholder = match[0].replace(/\*/g, '');
          const index = parseInt(placeholder.match(/\d+/)?.[0] || '0', 10) - 1;

          const keyName = exampleKeys[index].replace(/[{}]/g, '');
          placeholdersArray.push({
            key: placeholder,
            label: keyName,
            value: keyName,
          });
        }
      }

      placeholdersArray.sort(sortByKeyNumber);

      if (isEmpty(bodyPartKeysData)) {
        dispatch(
          updateTemplateCampaignData({
            bodyPartKeysData: placeholdersArray,
          })
        );
      }
    }
  }, [bodyPartKeysData, bodyPartText, isEdit]);

  return bodyPartKeysData;
};
