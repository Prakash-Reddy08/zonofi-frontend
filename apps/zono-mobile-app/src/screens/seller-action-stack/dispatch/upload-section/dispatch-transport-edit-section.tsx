import {
  colors,
  globalStyles,
  SVGS,
  Switch,
  Text,
  UploadDispatchFrom,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import { Container } from './container';
import { TextInputWithIcon } from './text-input-with-icon';

interface Props {
  uploadForm: UploadDispatchFrom;
  onUpdateForm: (params: Partial<UploadDispatchFrom>) => void;
}

export const DispatchTransportEditSection: React.FC<Props> = ({
  uploadForm,
  onUpdateForm,
}) => {
  const [isVisible, setIsVisible] = React.useState<boolean>(false);
  const sections: {
    title: string;
    icon: React.ReactNode;
    placeholder: string;
    key: keyof UploadDispatchFrom;
  }[] = [
    {
      title: 'Enter the delivery destination of the customer',
      icon: <SVGS.TruckIcon />,
      placeholder: 'Enter Transporter Name',
      key: 'transporterName',
    },
    {
      title: 'What is the Vehicle Number?',
      icon: <SVGS.VehicleNo />,
      placeholder: 'Enter Vehicle Number',
      key: 'vehicleNumber',
    },
    {
      title: 'Provide the driver name & phone number if you know',
      icon: <SVGS.DriverIcon />,
      placeholder: 'Enter Driver Name',
      key: 'driverName',
    },
    {
      title: '',
      icon: <SVGS.TruckIcon />,
      placeholder: 'Enter Driver Ph.No',
      key: 'driverPhone',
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
                value={uploadForm[item.key] as string}
                icon={item.icon}
                placeholder={item.placeholder}
                onChangeText={(text) => {
                  onUpdateForm({
                    [item.key]: text,
                  });
                }}
                style={[globalStyles.height50]}
              />
            </View>
          ))}
        </View>
      )}
    </Container>
  );
};
