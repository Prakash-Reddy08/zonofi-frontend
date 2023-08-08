import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Popup from 'reactjs-popup';
import Menu from './Menu';
import ArrowUpIcon from './Icons/ArrowUpIcon';

interface TooltipProps {
  disabled?: boolean;
}
const Tooltip: React.FC<TooltipProps> = ({ disabled }) => {
  return (
    <View>
      <Popup
        trigger={
          <TouchableOpacity>
            <ArrowUpIcon />
          </TouchableOpacity>
        }
        position={'top left'}
        on={['hover', 'focus']}
        closeOnDocumentClick
      >
        <Menu disabled={disabled} />
      </Popup>
    </View>
  );
};

export default Tooltip;
