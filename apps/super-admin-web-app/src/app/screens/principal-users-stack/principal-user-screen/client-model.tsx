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
    <div
      style={{
        background: theme.primary,
        border: '1px solid #C9CCD680',
        borderRadius: 4,
        padding: 15,
      }}
    >
      <div
        style={{
          ...theme.fontConfig.semiBold,
          color: colors.black.opacity80,
        }}
      >
        Clent Id:
      </div>
      <div
        style={{
          ...theme.fontConfig.regular,
          color: theme.text.primary,
          fontSize: 16,
          whiteSpace: 'nowrap',
        }}
      >
        {clientId}
      </div>
      <div
        style={{
          ...theme.fontConfig.semiBold,
          color: colors.black.opacity80,
          paddingTop: 20,
        }}
      >
        Client Secret Id:
      </div>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
          ...globalStyles.borderRd8,
          ...globalStyles.p12,
          ...globalStyles.mT8,
          background: '#F5F5F5',
          border: '1px solid #DFE0E080',
          maxWidth: 400,
        }}
      >
        <span
          style={{
            ...theme.fontConfig.regular,
            color: theme.text.primary,
            fontSize: 16,
            whiteSpace: 'nowrap',
            overflow: 'auto',
          }}
        >
          {clientSecret}
        </span>
        <img
          src={SHARED_SVGS.CopyIcon}
          alt=""
          style={{ cursor: 'pointer' }}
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
