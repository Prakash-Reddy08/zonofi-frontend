import { View } from 'react-native';
import { Container } from './container';
import {
  colors,
  globalStyles,
  SelectInput,
  Switch,
  Text,
} from '@zonofi/zono-app';
import React from 'react';

export const DispatchReferenceEditSection = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  const actions = [
    {
      title: 'Please select the order number & invoice number for the dispatch',
      icon: '',
      label: 'Select Order',
    },
    {
      icon: '',
      label: 'Select Invoice',
    },
  ];
  return (
    <Container>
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
          Reference
        </Text>
      </View>
      {/* <View style={[globalStyles.gap12]}> */}
      {isVisible &&
        actions.map((input, key) => (
          <View style={[globalStyles.gap12]}>
            {!!input.title && (
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].phantomBlack,
                  },
                ]}
              >
                {input.title}
              </Text>
            )}
            <SelectInput
              isEmpty={true}
              placeholderText={input.label}
              onPress={() => {}}
              borderRadius={8}
            />
          </View>
        ))}
      {/* </View> */}
    </Container>
  );
};
