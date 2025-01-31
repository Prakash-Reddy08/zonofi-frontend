import { colors, globalStyles, SVGS, Switch, Text } from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import { Container } from './container';
import { TextInputWithIcon } from './text-input-with-icon';

export const DispatchTransportEditSection = () => {
  const [isVisible, setIsVisible] = React.useState<boolean>(false);
  const sections = [
    {
      title: 'Enter the delivery destination of the customer',
      icon: <SVGS.TruckIcon />,
      placeholder: 'Enter Transporter Name',
      value: '',
    },
    {
      title: 'What is the Vehicle Number?',
      icon: <SVGS.VehicleNo />,
      placeholder: 'Enter Vehicle Number',
      value: '',
    },
    {
      title: 'Provide the driver name & phone number if you know',
      icon: <SVGS.DriverIcon />,
      placeholder: 'Enter Driver Name',
      value: '',
    },
    {
      title: '',
      icon: <SVGS.TruckIcon />,
      placeholder: 'Enter Driver Ph.No',
      value: '',
    },
  ];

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
          Transporter Vehicle Details
        </Text>
      </View>
      {isVisible && (
        <View style={[globalStyles.gap16]}>
          {sections.map((item, index) => (
            <View style={[globalStyles.gap8]}>
              {!!item?.title && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].black,
                    },
                  ]}
                >
                  {item.title}
                </Text>
              )}
              <TextInputWithIcon
                value={item.value}
                icon={item.icon}
                placeholder={item.placeholder}
              />
            </View>
          ))}
        </View>
      )}
    </Container>
  );
};
