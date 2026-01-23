import { ThemeContext, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import React from 'react';
import Icon from 'react-native-easy-icon';
import './chat-details-header.scss';

interface ChatDetailsHeaderProps {
  onClose?: (value: React.SetStateAction<boolean>) => void;
  goBack: () => void;
  isBackShow: boolean;
  headerText: string | React.ReactNode;
  showClose?: boolean;
}
export const ChatDetailsHeader: React.FC<ChatDetailsHeaderProps> = ({
  onClose,
  goBack,
  isBackShow,
  headerText,
  showClose = true,
}) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <div className="pn-header">
      <div className="pn-header__left">
        {isBackShow && (
          <div
            onClick={() => {
              goBack();
            }}
            style={{ cursor: 'pointer' }}
          >
            <img
              src={SHARED_SVGS.ArrowLeft}
              alt=""
              style={{ marginLeft: 5, marginRight: 5, marginTop: 6 }}
            />
          </div>
        )}

        <div
          style={{
            marginLeft: isBackShow ? 0 : 16,
            ...theme.fontConfig.regular,
          }}
          className="pn-header__left__text comms-font-size-regular"
        >
          {headerText}
        </div>
      </div>
      {showClose && (
        <div className="pn-header__right">
          <Tooltip title="Close" arrow>
            <div
              onClick={() => {
                onClose && onClose(false);
              }}
              className="closeIcon"
              style={{ cursor: 'pointer' }}
            >
              <Icon
                type={'antdesign'}
                name={'close'}
                size={24}
                // style={{ marginHorizontal: 16 }}
              />
            </div>
          </Tooltip>
        </div>
      )}
    </div>
  );
};
