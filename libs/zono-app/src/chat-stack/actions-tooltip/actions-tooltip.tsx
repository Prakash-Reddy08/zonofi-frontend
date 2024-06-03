import { Modal } from 'react-native';
import { MessageActionInterface } from '@zonofi/pubnub-common';
import { TooltipContent } from './tooltip-content';

interface ActionsTooltipProps {
  showToolTip: boolean;
  onClose: () => void;
  tooltipPosition: {
    x: number;
    y: number;
  };
  msgActions: MessageActionInterface[];
}

export const ActionsTooltip: React.FC<ActionsTooltipProps> = ({
  showToolTip,
  onClose,
  tooltipPosition,
  msgActions,
}) => {
  return (
    <Modal transparent={true} visible={showToolTip} onRequestClose={onClose}>
      <TooltipContent
        position={{
          x: tooltipPosition.x,
          y: tooltipPosition.y,
        }}
        onClose={onClose}
        tooltipItems={msgActions}
      />
    </Modal>
  );
};
