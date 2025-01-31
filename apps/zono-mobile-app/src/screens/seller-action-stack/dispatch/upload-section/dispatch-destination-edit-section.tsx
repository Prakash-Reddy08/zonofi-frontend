import {
  colors,
  globalStyles,
  InputType,
  SVGS,
  Switch,
  Text,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import { Checkbox } from '../../add-product/check-box';
import { Container } from './container';
import { TextInputWithIcon } from './text-input-with-icon';
interface Action {
  key: string;
  label?: string;
  placeHolder?: string;
  type: InputType;
  icon?: React.ReactNode;
  value: string | boolean;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
}
export const DispatchDestinationEditSection = () => {
  const [isSelected, setIsSelected] = React.useState<boolean>(false);
  const [isVisible, setIsVisible] = React.useState<boolean>(false);
  const actions: Action[] = [
    {
      key: 'city',
      label: 'Enter the delivery destination of the customer',
      placeHolder: 'Enter City Name',
      type: InputType.TEXT,
      icon: <SVGS.CityLocation />,
      value: '',
      onChangeText: (text: string) => {},
    },
    {
      key: 'pincode',
      placeHolder: 'Enter Pincode',
      type: InputType.TEXT,
      icon: <SVGS.Pincode />,
      value: '',
      onChangeText: (text: string) => {},
    },
    {
      key: 'address',
      placeHolder: 'Enter Provide Address',
      type: InputType.TEXT,
      icon: <SVGS.LocationBlack />,
      value: '',
      onChangeText: (text: string) => {},
    },
    {
      type: InputType.CHECKBOX,
      key: 'updateCustomerMaster',
      label: 'Update the customer master',
      value: isSelected,
      onPress: () => {
        setIsSelected((prev) => !prev);
      },
    },
  ];
  return (
    <Container style={globalStyles.gap16}>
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
          Destination
        </Text>
      </View>
      {isVisible &&
        actions.map((input, key) => {
          return input.type === InputType.CHECKBOX ? (
            <View key={key} style={[globalStyles.flexRow, globalStyles.gap4]}>
              <Checkbox
                key={input.key}
                isSelected={false}
                selectedColor={colors['lightTheme'].black}
                // isDisable={true}
                id={'1'}
                type={'box'}
                onPress={() => {}}
                unselectedBorderColor={colors['lightTheme'].dimGray}
                unselectedborderWidth={1}
              />
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].black,
                  },
                ]}
              >
                {input.label}
              </Text>
            </View>
          ) : (
            <View key={key} style={[globalStyles.gap8]}>
              {!!input.label && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].phantomBlack,
                    },
                  ]}
                >
                  {input.label}
                </Text>
              )}
              <TextInputWithIcon
                key={input.key}
                value={input.value as string}
                placeholder={input.placeHolder!}
                onChangeText={input.onChangeText!}
                icon={input.icon}
              />
            </View>
          );
        })}
    </Container>
  );
};
