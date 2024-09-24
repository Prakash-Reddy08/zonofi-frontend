import React, { useContext } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';
import { SHARED_SVGS } from '../../assets';

interface HeaderProps {
  onClose: () => void;
}
const Header = (props: HeaderProps) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="dispatch-note-detail-header">
      <div className="dispatch-note-detail-id-status">
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: '#1D1D22',
          }}
        >
          4IXIYFH
        </span>
        <span>Status</span>
      </div>
      <div>
        <img
          alt="cross-icon"
          src={SHARED_SVGS.CrossIcon}
          onClick={() => props.onClose()}
          width="24px"
          height="24px"
          style={{
            cursor: 'pointer',
          }}
        />
      </div>
    </div>
  );
};

export default Header;
