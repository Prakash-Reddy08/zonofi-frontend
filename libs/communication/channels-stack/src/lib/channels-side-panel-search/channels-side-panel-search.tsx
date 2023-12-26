import { FormControl, Input, InputAdornment } from '@mui/material';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import * as React from 'react';
import './styles.css';
import Icon from 'react-native-easy-icon';

interface IChannelsSidePanelSearchProps {
  test?: any;
}

export const ChannelsSidePanelSearch: React.FunctionComponent<
  IChannelsSidePanelSearchProps
> = (props) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcCenter,
        ...globalStyles.width100,
      }}
    >
      <FormControl
        style={{
          ...globalStyles.width100,
          display: 'flex',
          justifyContent: 'flex-end',
          borderStyle: 'solid',
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderColor: '#BFC0C2',
          borderLeft: 0,
          borderRight: 0,
          ...theme.fontConfig.semiBold,
          fontSize: 14,
          color: '#BFC0C2',
        }}
      >
        <Input
          style={{
            display: 'flex',
            justifyContent: 'center',
            height: 42,
            marginLeft: 16,
            width: 'auto',
          }}
          disableUnderline={true}
          placeholder="    Search channel or folder"
          endAdornment={
            <InputAdornment position="end" style={{ marginRight: 16 }}>
              <Icon type="antdesign" size={20} name="search1" color="#BFC0C2" />
            </InputAdornment>
          }
        />
      </FormControl>
    </div>
  );
};
