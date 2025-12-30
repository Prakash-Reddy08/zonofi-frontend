import React, { useContext } from 'react';
import { ThemeContext } from '../../../../../../shared/src/lib/contexts/ThemeContext';
import { SHARED_SVGS } from '../../../../../../shared/src/lib/assets';
import { DispatchNoteDetailState } from '../dispatch-note-detail-drawer';
import GetStatus from './getStatus';

interface HeaderProps {
  dispatchNoteDetails: DispatchNoteDetailState;
  onClose: () => void;
}
const Header = (props: HeaderProps) => {
  const { dispatchNoteDetails } = props;
  const { theme } = useContext(ThemeContext);
  const getColor = (status: string) => {
    if (status === 'DELIVERED') {
      return {
        bgColor: '#64e6ba1a',
        fontColor: '#00c17f',
      };
    }

    return { bgColor: '#4481b41a', fontColor: '#4481b4' };
  };
  return (
    <div className="dispatch-note-detail-header">
      <div className="dispatch-note-detail-id-status">
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: '#000',
            fontWeight: 500,
          }}
        >
          {/* {dispatchNoteDetails.awbLrDocketNumber} */}
          Dispatch Details
        </span>
        {/* <GetStatus
          text={dispatchNoteDetails.status}
          bgColor={
            getColor(dispatchNoteDetails.status.toLocaleUpperCase()).bgColor
          }
          fontColor={
            getColor(dispatchNoteDetails.status.toLocaleUpperCase()).fontColor
          }
        /> */}
      </div>
      <div>
        <img
          alt="cross-icon"
          src={SHARED_SVGS.CloseIconNew}
          onClick={() => props.onClose()}
          width="20px"
          height="20px"
          style={{
            cursor: 'pointer',
          }}
        />
      </div>
    </div>
  );
};

export default Header;
