import {
  dispatch,
  getActionToastData,
  updateActionToastData,
  updateActionToastDataVisibility,
  actionToastContent,
  useAppSelector,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { MultiToast } from '@zonofi/seller-design-system';

interface ClientModalProps {
  clientId: string;
  clientSecret: string;
}

export const ClientModal: React.FC<ClientModalProps> = ({
  clientId,
  clientSecret,
}) => {
  const { theme } = useContext(ThemeContext);
  const actionToastData = useAppSelector(getActionToastData);

  return (
    <div className='client-model'>
      <div className='client_id zono-font-semiBold'>
        Clent Id:
      </div>
      <div className='client_info zono-font-regular'>
        {clientId}
      </div>
      <div className='secret_id zono-font-semiBold'>
        Client Secret Id:
      </div>
      <div className='secret_info'>
        <span className='client_secret_id zono-font-regular'>
          {clientSecret}
        </span>
        <img
          src={SHARED_SVGS.CopyIcon}
          alt=""
          onClick={() => {
            navigator.clipboard.writeText(clientSecret);
            const actionToastContentData = actionToastContent({
              actionPerformed: 'copied',
              entity: 'link',
            });
            dispatch(
              updateActionToastData({
                visibility: true,
                title: actionToastContentData.title,
                description: actionToastContentData.description,
                type: MultiToastType.SUCCESS,
              })
            );
          }}
        />
      </div>
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
    </div>
  );
};
