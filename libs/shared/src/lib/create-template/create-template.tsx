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

interface CreateTemplateProps {
  setInitialJson?: (json: any) => void;
  setWhatsappTemplateDrawer?: any;
}
export const CreateTemplate: React.FC<CreateTemplateProps> = ({
  setInitialJson,
  setWhatsappTemplateDrawer,
}) => {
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
              example: { body_text: [['']] },
            },
          ])
        );
        setWhatsappTemplateDrawer?.({
          open: true,
          screen: 'add',
        });
      }}
    >
      <img src={SHARED_SVGS.AddCircle} alt="plus icon" width={20} height={20} />
      <span className="whatsapp-add-template-text">Add Template</span>
    </div>
  );
};
