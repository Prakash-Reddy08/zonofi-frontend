import { SafeAreaView, Text, View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import { CheckBox, Strings, colors, globalStyles } from '@zonofi/zono-app';
import { Switch } from 'react-native-paper';
import React from 'react';

interface UpdateCard {
  label: string;
  infoMessage: string;
}

const UpdateCard = ({ label, infoMessage }) => {
  const [isSwitchOn, setIsSwitchOn] = React.useState(true);
  const [isEmailSelected, setIsEmailSelected] = React.useState(true);
  const [isWebSelected, setIsWebSelected] = React.useState(false);
  const [isSmsSelected, setIsSmsSelected] = React.useState(false);
  const [isAppSelected, setIsAppSelected] = React.useState(false);
  const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);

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
      <View style={[globalStyles.flexRow, globalStyles.mV16]}>
        <View
          style={[globalStyles.flexRow, globalStyles.flex1, globalStyles.gap12]}
        >
          <CheckBox
            disabled={true}
            isSelected={isEmailSelected}
            onPress={() => {
              setIsEmailSelected((prevState) => !prevState);
            }}
          />
          <Text
            style={[
              globalStyles.poppinMedium16,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.EMAIL}
          </Text>
        </View>
        <View
          style={[globalStyles.flexRow, globalStyles.flex1, globalStyles.gap12]}
        >
          <CheckBox
            disabled={true}
            isSelected={isWebSelected}
            onPress={() => {
              setIsWebSelected((prevState) => !prevState);
            }}
          />
          <Text
            style={[
              globalStyles.poppinMedium16,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.WEB}
          </Text>
        </View>
      </View>
      <View style={[globalStyles.flexRow]}>
        <View
          style={[globalStyles.flexRow, globalStyles.flex1, globalStyles.gap12]}
        >
          <CheckBox
            disabled={true}
            isSelected={isAppSelected}
            onPress={() => {
              setIsAppSelected((prevState) => !prevState);
            }}
          />
          <Text
            style={[
              globalStyles.poppinMedium16,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.APP}
          </Text>
        </View>
        <View
          style={[globalStyles.flexRow, globalStyles.flex1, globalStyles.gap12]}
        >
          <CheckBox
            disabled={true}
            isSelected={isSmsSelected}
            onPress={() => {
              setIsSmsSelected((prevState) => !prevState);
            }}
          />
          <Text
            style={[
              globalStyles.poppinMedium16,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.SMS}
          </Text>
        </View>
      </View>
    </View>
  );
};

export const NotificationSettingScreen: React.FC<
  QuickLinksStackNavProps<'NotificationSettingScreen'>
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
