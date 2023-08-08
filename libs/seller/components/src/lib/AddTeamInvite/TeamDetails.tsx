//@ts-nocheck
import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { Button, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { FloatingTextInput } from '../FloatingTextInput';
import { AnalyticsService, isWeb } from '@zonofi/seller-utilities';

const MOBILE_DIGITS = 10;
interface TeamListProps {
  data: any;
  setData: any;
  onSend: () => void;
  isLoading: boolean;
}
const TeamDetails = (props: TeamListProps) => {
  const scrollViewRef = useRef() as any;
  const [inputCount, setInputCount] = useState(1);
  const theme = useTheme() as any;
  const { data, setData, onSend, isLoading } = props;

  const formatPhone = (rawPhone, index) => {
    let phone = rawPhone.match(/\d+/g) || [];
    phone = phone[0] || '';
    if (phone.length >= MOBILE_DIGITS) {
      phone = phone.substring(0, MOBILE_DIGITS);
    }

    if (phone.length >= 4 && index + 1 === inputCount) {
      setInputCount(inputCount + 1);
    }

    const newData = [...data];
    if (newData[index]) {
      newData[index].phone = phone;
      // newData[index].inviteDetails = {email: '', name: ''};
    } else {
      newData.push({
        phone,
        // inviteDetails: {email: '', name: ''},
      });
    }
    setData(newData);
  };

  const inviteUserName = (name, index) => {
    const newData = [...data];
    if (newData[index]) {
      newData[index].name = name;
      // newData[index].inviteDetails = {email: '', name: ''};
    } else {
      newData.push({
        name,
        // inviteDetails: {email: '', name: ''},
      });
    }
    setData(newData);
  };

  // styles
  const backgroundColor = 'transparent';
  // Button
  // const isButtonDisabled = () => {
  //   const phoneArray = data.map((d) => d.phone) || [];
  //   const isValidPhone = phoneArray.filter((p) => p.length === 10) || [];
  //   return !isValidPhone.length;
  // };
  const isButtonDisabled = () => {
    const phoneArray = data.map((d) => d.phone) || [];
    const textArray = data.map((d) => d.name) || [];

    if (phoneArray && textArray == undefined) {
      const isValidPhone = phoneArray.filter((p) => p.length === 10) || [];
      return !isValidPhone.length;
    }
    // if (textArray) {
    //   const isValidPhone = textArray.filter((p) => p.length === 25) || [];
    //   return !isValidPhone.length;
    // }
    // if (phoneArray) {
    //   const isValidPhone = phoneArray.filter((p) => p.length === 10) || [];
    //   return !isValidPhone.length;
    // }
  };

  const onDeleteClick = (index) => {
    if (data[index]) {
      const newData = data.filter((d, i) => i !== index);
      setData(newData);
      setInputCount(inputCount - 1);
    }
  };

  const isDeleteIconVisible = inputCount > 1;
  return (
    <>
      <ScrollView style={[{ backgroundColor }, styles.wrapper]}>
        <View style={styles.labelView}>
          <Icon
            name="account-group-outline"
            type="material-community"
            color={'#fff'}
            size={30}
          />
          <Text style={[theme.fonts.regular, styles.label]}>
            Get started by entering the team you want to add
          </Text>
        </View>

        <FloatingTextInput
          containerStyle={[styles.inputContainerStyleText, theme.fonts.regular]}
          placeholderTextstyle={theme.fonts.regular}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            styles.textInputStyle,
            theme.fonts.regular,
            { color: theme.colors.white },
          ]}
          title="Enter Full Name"
          onChangeCountryCode={(v) => v}
          value={data[0]?.name ?? ''}
          onChangeText={(v) => inviteUserName(v, 0)}

          // isDeleteIconVisible={isDeleteIconVisible}
          // onDelete={() => onDeleteClick(0)}
        />
        <FloatingTextInput
          containerStyle={[styles.inputContainerStyle, theme.fonts.regular]}
          placeholderTextstyle={theme.fonts.regular}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            styles.textInputStyle,
            theme.fonts.regular,
            { color: theme.colors.white },
          ]}
          title="Enter Mobile Number"
          isMobileNumber
          countryCode={'091'}
          onChangeCountryCode={(v) => v}
          value={data[0]?.phone}
          onChangeText={(v) => formatPhone(v, 0)}
          keyboardType="numeric"
          isDeleteIconVisible={isDeleteIconVisible}
          onDelete={() => onDeleteClick(0)}
        />
        {[...Array(inputCount - 1)].map((value, index) => (
          <View>
            <FloatingTextInput
              key={index}
              containerStyle={[
                styles.inputContainerStyleText,
                theme.fonts.regular,
              ]}
              placeholderTextstyle={[
                theme.fonts.regular,
                styles.placeholderTextstyle,
              ]}
              deleteInputButtn={[styles.floatingTextInputDelete]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                theme.fonts.regular,
                { color: theme.colors.white },
              ]}
              title="Enter Full Name"
              // isDeleteIconVisible={
              //   isDeleteIconVisible && inputCount !== index + 2
              // }
              // onDelete={() => onDeleteClick(index + 1)}
              value={data[index + 1]?.name ?? ''}
              onChangeText={(v) => inviteUserName(v, index + 1)}
            />

            <FloatingTextInput
              key={index}
              containerStyle={[styles.inputContainerStyle, theme.fonts.regular]}
              placeholderTextstyle={theme.fonts.regular}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                theme.fonts.regular,
                { color: theme.colors.white },
              ]}
              title="Enter Another Mobile Number"
              isMobileNumber
              countryCode={'091'}
              onChangeCountryCode={(v) => v}
              value={data[index + 1]?.phone}
              onChangeText={(v) => formatPhone(v, index + 1)}
              keyboardType="numeric"
              isDeleteIconVisible={
                isDeleteIconVisible && inputCount !== index + 2
              }
              onDelete={() => onDeleteClick(index + 1)}
            />
          </View>
        ))}
      </ScrollView>
      {!isButtonDisabled() ? (
        <LinearGradient
          colors={['#50c9ff', '#007ab2']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}
        >
          <Button
            uppercase={false}
            style={[styles.loginButton]}
            onPress={() => {
              onSend();
              AnalyticsService.logEvent({
                category: 'Team Invite',
                action: 'invite_sent',
              });
            }}
            disabled={isButtonDisabled()}
          >
            <Text
              style={[
                theme.fonts.semiBold,
                theme.fontSize.p2,
                { color: theme.colors.white, letterSpacing: 0 },
              ]}
            >
              Send Invite
            </Text>
          </Button>
          <View style={{ position: 'absolute', right: 60, top: 5 }}>
            {isLoading && <ActivityIndicator size="large" color="#fff" />}
          </View>
        </LinearGradient>
      ) : (
        <View style={styles.linearGradient}>
          <Button
            uppercase={false}
            disabled
            style={[styles.loginButton, { backgroundColor: 'grey' }]}
          >
            <Text
              style={[
                theme.fonts.semiBold,
                theme.fontSize.p2,
                { color: theme.colors.white, letterSpacing: 0 },
              ]}
            >
              Send Invite
            </Text>
          </Button>
        </View>
      )}
    </>
  );
};

const TEXT_INPUT_SIZE = isWeb() ? 26 : 20;

const styles = EStyleSheet.create({
  wrapper: {
    height: '100%',
    marginBottom: '10rem',
  },
  labelView: {
    marginTop: 90,
    marginLeft: 30,
    marginRight: 30,
    alignItems: 'center',
  },
  label: {
    marginTop: 6,
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    width: 200,
  },
  textInput: {
    marginTop: 26,
    marginLeft: 20,
    marginRight: 20,
  },
  nextButton: {
    marginTop: 26,
    marginLeft: 20,
    marginRight: 20,
    borderRadius: 4,
    marginBottom: 50,
  },
  loginButton: {
    // marginTop: 84,
    width: isWeb() ? '30vw' : '360rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginBottom: '30rem',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: '25rem',
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: '75rem',
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginTop: 16,
    marginLeft: 20,
    marginRight: 20,
    width: '90%',
  },
  inputContainerStyleText: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: '75rem',
    borderRadius: '6rem',
    paddingTop: '30rem',
    marginTop: 16,
    marginLeft: 20,
    marginRight: 20,
    width: '90%',
    paddingLeft: '7rem',
  },
  textInputStyle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
});

export default TeamDetails;
