import {
  dispatch,
  getActionToastData,
  updateActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  MultiToast,
  MultiToastType,
  SHARED_SVGS,
  ThemeContext,
  actionToastContent,
  colors,
  globalStyles,
} from '@zonofi/shared';
import React, { useContext } from 'react';

interface AccesTokenModalProps {
  clientId: string;
  clientSecret: string;
}

export const AccesTokenModal: React.FC<AccesTokenModalProps> = ({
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
        padding: 24,
        marginTop: 20,
        marginLeft: 18,
      }}
    >
      <div
        style={{
          ...theme.fontConfig.bold,
          color: theme.text.primary,
          fontSize: 16,
        }}
      >
        {clientId}
      </div>
      <div
        style={{
          ...theme.fontConfig.regular,
          color: colors.black.opacity80,
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: 14,
          paddingTop: 24,
        }}
      >
        Client Secret Id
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
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => {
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
        >
          <img src={SHARED_SVGS.CopyIcon} alt="" />
        </span>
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
