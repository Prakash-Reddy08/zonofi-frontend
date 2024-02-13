import React from 'react';
import Icon from 'react-native-easy-icon';

interface OrderActionButton {
  handleApprove: () => void;
  handleReject: () => void;
}
export const OrderActionButton: React.FC<OrderActionButton> = ({
  handleApprove,
  handleReject,
}) => {
  const [buttonColor, setButtonColor] = React.useState({
    approve: '#4481B4',
    reject: '#EA0500',
  });

  const onRejectMouseEnter = () => {
    setButtonColor((prev) => ({ ...prev, reject: 'white' }));
  };
  const onRejectMouseLeave = () => {
    setButtonColor((prev) => ({ ...prev, reject: '#EA0500' }));
  };

  const onApproveMouseEnter = () => {
    setButtonColor((prev) => ({ ...prev, approve: 'white' }));
  };
  const onApproveMouseLeave = () => {
    setButtonColor((prev) => ({ ...prev, approve: '#4481B4' }));
  };
  return (
    <div className="bottom-buttom">
      <div
        className="button approve"
        onMouseEnter={onApproveMouseEnter}
        onMouseLeave={onApproveMouseLeave}
        onClick={handleApprove}
      >
        <Icon
          color={buttonColor.approve}
          type="antdesign"
          name="check"
          size={18}
          nativeID="drawer-button-approve"
        />
        <span>Approve</span>
      </div>
      <div
        className="button reject"
        onMouseEnter={onRejectMouseEnter}
        onMouseLeave={onRejectMouseLeave}
        onClick={handleReject}
      >
        <Icon
          color={buttonColor.reject}
          type="antdesign"
          name="close"
          size={18}
        />
        <span>Reject</span>
      </div>
    </div>
  );
};
