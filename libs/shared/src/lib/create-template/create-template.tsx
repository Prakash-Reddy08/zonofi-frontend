import React from 'react';
import { SHARED_SVGS } from '../assets';

interface CreateTemplateProps {
  setInitialJson: any;
  setWhatsappTemplateDrawer: any;
}
export const CreateTemplate: React.FC<CreateTemplateProps> = ({
  setInitialJson,
  setWhatsappTemplateDrawer,
}) => {
  return (
    <div
      className="whatsapp-add-template"
      onClick={() => {
        setInitialJson({});
        setWhatsappTemplateDrawer({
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
