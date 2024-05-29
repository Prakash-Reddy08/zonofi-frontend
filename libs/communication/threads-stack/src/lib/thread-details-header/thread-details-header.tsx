import { ThemeContext, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import Icon from 'react-native-easy-icon';
import './styles.scss';

interface ThreadHeaderProps {
  onClose: (value: React.SetStateAction<boolean>) => void;
  goBack: () => void;
  isBackShow: boolean;
}
export const ThreadHeader: React.FC<ThreadHeaderProps> = ({
  onClose,
  goBack,
  isBackShow,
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
            <Icon
              type={'ionicon'}
              name={'chevron-back'}
              size={20}
              style={{ marginHorizontal: 16 }}
            />
          </div>
        )}

        <div
          style={{ marginLeft: isBackShow ? 0 : 16 }}
          className="pn-header__left__text comms-font-size-regular"
        >
          Thread Details
        </div>
      </div>
      <div className="pn-header__right">
        <div
          onClick={() => {
            onClose(false);
          }}
          style={{ cursor: 'pointer' }}
        >
          <Icon
            type={'antdesign'}
            name={'close'}
            size={24}
            style={{ marginHorizontal: 16 }}
          />
        </div>
      </div>
    </div>
  );
};
