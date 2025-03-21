import {
  colors,
  globalStyles,
  InputType,
  SVGS,
  Switch,
  Text,
  UploadDispatchFrom,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import { Checkbox } from '../../add-product/check-box';
import { Container } from './container';
import { TextInputWithIcon } from './text-input-with-icon';
interface Action {
  key: keyof UploadDispatchFrom;
  label?: string;
  placeHolder?: string;
  type: InputType;
  icon?: React.ReactNode;
  onPress?: () => void;
}

// dispatchDocNumber: string;
// numOfBoxes: string;
// totalWeightINKg: string;
// transporterName: string;
// vehicleNumber: string;
// driverName: string;
// type: string;
// driverPhone: string;
// destinationCity: string;
// destinationZipCode: string;
// destinationAddress: string;
// termsOfDelivery: string;
interface Props {
  uploadForm: UploadDispatchFrom;
  onUpdateForm: (params: Partial<UploadDispatchFrom>) => void;
}
export const DispatchDestinationEditSection: React.FC<Props> = ({
  uploadForm,
  onUpdateForm,
}) => {
  const [isVisible, setIsVisible] = React.useState<boolean>(false);
  const actions: Action[] = [
    {
      key: 'destinationCity',
      label: 'Enter the delivery destination of the customer',
      placeHolder: 'Enter City Name',
      type: InputType.TEXT,
      icon: <SVGS.CityLocation />,
    },
    {
      key: 'destinationZipCode',
      placeHolder: 'Enter Pincode',
      type: InputType.TEXT,
      icon: <SVGS.Pincode />,
    },
    {
      key: 'destinationAddress',
      placeHolder: 'Enter Provide Address',
      type: InputType.TEXT,
      icon: <SVGS.LocationBlack />,
    },
    {
      type: InputType.CHECKBOX,
      key: 'updateCustomerMaster',
      label: 'Update the customer master',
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
                isSelected={uploadForm['updateCustomerMaster']}
                selectedColor={colors['lightTheme'].black}
                id={'1'}
                type={'box'}
                onPress={() =>
                  onUpdateForm({
                    updateCustomerMaster: !uploadForm['updateCustomerMaster'],
                  })
                }
                unselectedBorderColor={colors['lightTheme'].dimGray}
                unselectedborderWidth={1}
                unselectedBoxSize={16}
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
                value={uploadForm[input.key] as string}
                placeholder={input.placeHolder!}
                onChangeText={(text) => {
                  onUpdateForm({
                    [input.key]: text,
                  });
                }}
                icon={input.icon}
              />
            </View>
          );
        })}
    </Container>
  );
};
