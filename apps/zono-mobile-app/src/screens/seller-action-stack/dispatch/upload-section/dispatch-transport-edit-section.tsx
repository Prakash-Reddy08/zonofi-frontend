import { View } from 'react-native';
import { Container } from './container';
import { globalStyles, Switch, Text } from '@zonofi/zono-app';
import React from 'react';

export const DispatchTransportEditSection = () => {
  const [toggle, setToggle] = React.useState<boolean>(false);
  return (
    <Container>
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
        <Switch
          value={toggle}
          onValueChange={() => {
            setToggle(false);
          }}
        />
        <Text></Text>
      </View>
    </Container>
  );
};
