import { SafeAreaView, Text, View } from 'react-native';
import { AccountStackNavProps } from '../../navigation';
import { CheckBox, Strings, colors, globalStyles } from '@zonofi/zono-app';
import { Switch } from 'react-native-paper';
import React from 'react';

interface UpdateCard {
  label: string;
  infoMessage: string;
}
interface CheckBoxWithLabel {
  label: string;
  isSelected: boolean;
  onPress: () => void;
}

const CheckBoxWithLabel: React.FC<CheckBoxWithLabel> = ({
  label,
  isSelected,
  onPress,
}) => {
  return (
    <View
      style={[globalStyles.flexRow, globalStyles.flex1, globalStyles.gap12]}
    >
      <CheckBox disabled={true} isSelected={isSelected} onPress={onPress} />
      <Text
        style={[
          globalStyles.poppinMedium16,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const UpdateCard: React.FC<UpdateCard> = ({ label, infoMessage }) => {
  const initialNotifificationSelection = {
    isEmailSelected: true,
    isWebSelected: false,
    isAppSelected: false,
    isSmsSelected: false,
  };
  const [isSwitchOn, setIsSwitchOn] = React.useState(true);
  const [notificationSelection, setNotificationSelection] = React.useState(
    initialNotifificationSelection
  );
  const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);
  const notificationOptions = [
    [
      {
        label: Strings.EMAIL,
        isSelected: notificationSelection.isEmailSelected,
        onPress: () =>
          setNotificationSelection((prevState) => ({
            ...prevState,
            isEmailSelected: !prevState.isEmailSelected,
          })),
      },
      {
        label: Strings.WEB,
        isSelected: notificationSelection.isWebSelected,
        onPress: () =>
          setNotificationSelection((prevState) => ({
            ...prevState,
            isWebSelected: !prevState.isWebSelected,
          })),
      },
    ],
    [
      {
        label: Strings.APP,
        isSelected: notificationSelection.isAppSelected,
        onPress: () =>
          setNotificationSelection((prevState) => ({
            ...prevState,
            isAppSelected: !prevState.isAppSelected,
          })),
      },
      {
        label: Strings.SMS,
        isSelected: notificationSelection.isSmsSelected,
        onPress: () =>
          setNotificationSelection((prevState) => ({
            ...prevState,
            isSmsSelected: !prevState.isSmsSelected,
          })),
      },
    ],
  ];

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.mT14,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mV16]}>
        <Text
          style={[
            globalStyles.poppinMedium16,
            { color: colors['lightTheme'].lightBlack },
          ]}
        >
          {label}
        </Text>
        <Switch
          disabled={true}
          trackColor={{
            false: colors['lightTheme'].grey,
            true: colors['lightTheme'].crayolaBlue,
          }}
          thumbColor={
            isSwitchOn ? colors['lightTheme'].white : colors['lightTheme'].white
          }
          onValueChange={onToggleSwitch}
          value={isSwitchOn}
          style={{ height: 20 }}
        />
      </View>
      <Text
        style={[
          globalStyles.poppinRegular12,
          { color: colors['lightTheme'].spanishGray },
        ]}
      >
        {infoMessage}
      </Text>
      <View style={[globalStyles.gap12, globalStyles.m16]}>
        {notificationOptions.map((notification) => (
          <View style={[globalStyles.flexRow]}>
            {notification.map((item, index) => (
              <CheckBoxWithLabel
                key={index}
                label={item.label}
                isSelected={item.isSelected}
                onPress={item.onPress}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

export const NotificationSettingScreen: React.FC<
  AccountStackNavProps<'NotificationSettingScreen'>
> = () => {
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <UpdateCard
        key={Strings.ORDER_UPDATES}
        label={Strings.ORDER_UPDATES}
        infoMessage={Strings.ORDER_UPDATES_INFO}
      />
      <UpdateCard
        key={Strings.RETURNS_UPDATES}
        label={Strings.RETURNS_UPDATES}
        infoMessage={Strings.RETURNS_UPDATES_INFO}
      />
    </SafeAreaView>
  );
};
