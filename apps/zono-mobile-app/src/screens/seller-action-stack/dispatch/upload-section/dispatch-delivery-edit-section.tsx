import React from 'react';
import { Container } from './container';
import { colors, globalStyles, Switch, Text } from '@zonofi/zono-app';
import { View } from 'react-native';
import { TextInputWithIcon } from './text-input-with-icon';

export const DispatchDeliveryEditSection = () => {
  const [isVisible, setIsVisible] = React.useState<boolean>(false);
  return (
    <Container style={[globalStyles.gap16]}>
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
        <Switch
          value={isVisible}
          onValueChange={() => {
            setIsVisible((prev) => !prev);
          }}
          defaultStyles={{
            headColor: colors['lightTheme'].dimGray,
            bgColor: colors['lightTheme'].snowColor,
          }}
          activeStyles={{
            headColor: colors['lightTheme'].white,
            bgColor: colors['lightTheme'].limeGreen,
          }}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].black,
            },
          ]}
        >
          Terms of delivery
        </Text>
      </View>
      {isVisible && (
        <TextInputWithIcon
          title="Enter terms of delivery for the customer"
          placeholder="Enter here..."
          multiline
        />
      )}
    </Container>
  );
};
