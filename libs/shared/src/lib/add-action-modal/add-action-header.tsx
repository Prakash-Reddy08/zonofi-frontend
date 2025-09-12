import React, { useContext } from 'react';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '../contexts/ThemeContext';
import { CustomSvg } from '../custom-svg/custom-svg';
import { SHARED_SVGS } from '../assets';
import { globalStyles } from '../styles/global-style';
import './add-action-header.scss';
interface AddActionHeaderProps {
  onClose: () => void;
  headerText?: string;
  subHeader?: string | React.ReactNode;
}

export const AddActionHeader: React.FC<AddActionHeaderProps> = ({
  onClose,
  headerText,
  subHeader,
}) => {
  const { theme } = useContext(ThemeContext);
  const goBack = () => {};
  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        marginBottom: '12px',
        padding: '16px',
        backgroundColor: '#fff',
      }}
    >
      <div
        style={{
          ...globalStyles.flex1,
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
        }}
      >
        <div
          style={{
            ...globalStyles.displayFlex,
            gap: 8,
            alignItems: 'center',
          }}
        >
          {/* <div onClick={goBack}>
            <Icon
              name="chevron-back"
              type="ionicon"
              size={40}
              color={theme.text.primary}
            />
          </div> */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* <span
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
              onClick={onClose}
            >
              <img sizes="24px" src={SHARED_SVGS.LeftArrow} />
            </span> */}
            <div
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: 16,
                color: theme.text.primary,
              }}
            >
              {headerText}
            </div>
            <div
              style={{
                ...theme.fontConfig.regular,
                fontSize: 16,
                color: theme.text.primary,
              }}
            >
              {subHeader}
            </div>
          </div>
        </div>

        <div
          className="addActionHeadCloseIcon"
          style={{ cursor: 'pointer', padding: '8px' }}
          onClick={onClose}
        >
          <CustomSvg
            svg={SHARED_SVGS.CloseIconNewComp}
            colors={{ fill: '#000' }}
          />
        </div>
      </div>
    </div>
  );
};
