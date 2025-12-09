import React from 'react';
import { SHARED_SVGS } from '../assets';
import {
  ComponentTypeEnum,
  dispatch,
  updateTemplateCategory,
  updateTemplateComponents,
  updateTemplateLanguage,
  updateTemplateName,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES } from '../routes';

interface CreateTemplateProps {
  setInitialJson?: (json: any) => void;
  pageNo: string;
  pageSize: string;
  wabaId: string;
}
export const CreateTemplate: React.FC<CreateTemplateProps> = ({
  setInitialJson,
  pageNo,
  pageSize,
  wabaId,
}) => {
  const navigate = useNavigate();
  return (
    <div
      className="whatsapp-add-template"
      onClick={() => {
        setInitialJson?.({});
        dispatch(updateTemplateName(''));
        dispatch(updateTemplateLanguage(''));
        dispatch(updateTemplateCategory(''));
        dispatch(
          updateTemplateComponents([
            {
              type: ComponentTypeEnum.BODY,
              text: '',
              example: { body_text: [] },
            },
            {
              type: ComponentTypeEnum.CAROUSEL,
              cards: [
                {
                  components: [
                    {
                      type: ComponentTypeEnum.BODY,
                      text: '',
                      example: { body_text: [] },
                    },
                    {
                      type: ComponentTypeEnum.HEADER,
                      format: 'IMAGE',
                      example: { header_handle: [] },
                    },
                  ],
                },
              ],
            },
          ])
        );
        navigate(
          `template-manager?templateId=${''}&wabaId=${wabaId}&pageNo=${pageNo}&pageSize=${pageSize}&screen=${'add'}&platformFlag=1`
        );
      }}
    >
      <img src={SHARED_SVGS.AddCircle} alt="plus icon" width={20} height={20} />
      <span className="whatsapp-add-template-text">Add Template</span>
    </div>
  );
};
