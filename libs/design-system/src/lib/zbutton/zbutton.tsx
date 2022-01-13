import React from 'react';
import {Button as PaperButton} from 'react-native-paper'
import { View, Text, Button } from 'react-native';

export enum ButtonVariants {
  outlined_action = 'outlined_action',
  color_filled_action = 'color_filled_action'
}
/* eslint-disable-next-line */
// type ReactPaperButtonProps = React.ComponentProps<typeof Button>
export interface ZButtonProps {
  variant: ButtonVariants
  text: string
}

export const ZButton:React.FC<ZButtonProps> = ({variant,text}) => {
  return (
    <View>
      <Button title='tEXT'>{text}</Button>
      {/* <Button title='text'></Button> */}
    </View>
  );
}

// export default ZButton;
