import React, { useContext } from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  MultiToast,
  ThemeContext,
  actionToastContent,
  colors,
} from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  MultiToastType,
  dispatch,
  getActionToastData,
  updateActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface ClipBoardLine {
  header: string;
  text: string;
}

export const ClipBoardLine: React.FC<ClipBoardLine> = ({ header, text }) => {
  const { theme } = useContext(ThemeContext);
  const actionToastData = useAppSelector(getActionToastData);

  const handleCopy = async (text: string) => {
    Clipboard.setString(text);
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
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', marginTop: 13 }}>
      <div
        style={{
          fontSize: 12,
          fontWeight: '800',
          color: colors.eerieBlack.opacity40,
          fontFamily: theme.fontConfig.semiBold.fontFamily,
        }}
      >
        {header}
      </div>
      <div style={{ display: 'flex', flexDirection: 'row' }}>
        <div
          style={{
            color: colors.raisinBlack.secondary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontWeight: '400',
            fontSize: 16,
            marginTop: 2,
            marginRight: 6,
          }}
        >
          {text}
        </div>
        <div
          onClick={() => handleCopy(text)}
          style={{ height: 20, width: 20, marginTop: 5, cursor: 'pointer' }}
        >
          <img src={Z_SVGS.Copy} style={{ width: 13, height: 16 }} alt="copy" />
        </div>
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
