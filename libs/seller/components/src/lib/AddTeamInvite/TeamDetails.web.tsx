import React, { useState, useRef, useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { Button, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { FloatingTextInput } from '../FloatingTextInput';
import SelectDropDown from '../Settings/selectDropDown';
import { AnalyticsService, isWeb } from '@zonofi/seller-utilities';
import { ThemeContext, fontConfig, colors } from '@zonofi/shared';

const MOBILE_DIGITS = 10;
interface TeamListProps {
  data: any;
  setData: any;
  onSend: () => void;
  isLoading: boolean;
  errMsg: string;
}
const TeamDetails = (props: TeamListProps) => {
  const scrollViewRef = useRef() as any;
  const [inputCount, setInputCount] = useState(1);
  const [dropDownShown, setDropDownShown] = useState(false);
  const theme2 = useTheme() as any;
  const [userType, setUserType] = useState('');
  const [phone, setPhone] = useState('');
  const { data, setData, onSend, isLoading, errMsg } = props;
  const [errorMsg, setErrorMsg] = useState(errMsg);
  const userTypeOptions = ['CFA', 'Sales'];
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  React.useEffect(() => {
    phone.length === 10 && setErrorMsg('');
  }, [phone]);

  React.useEffect(() => {
    userType !== '' && setErrorMsg('');
  }, [userType]);

  React.useEffect(() => {
    setErrorMsg(errMsg);
  }, [errMsg]);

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

  const inviteUserType = (userType, index) => {
    const newData = [...data];
    if (newData[index]) {
      newData[index].userType = userType;
    } else {
      newData.push({
        userType,
      });
    }
    setData(newData);
  };

  // styles
  const backgroundColor = 'transparent';
  // Button
  const isButtonDisabled = () => {
    const phoneArray = data.map((d) => d.phone) || [];
    const textArray = data.map((d) => d.name) || [];

    if (phoneArray && textArray === undefined) {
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
    return false;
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
    <View style={[{ backgroundColor }, styles.wrapper]}>
      <View style={styles.labelView}>
        <Icon
          type="material-community"
          name="account-group-outline"
          color={theme?.text.secondary}
          size={97}
        />
        <Text
          style={[
            fontConfig.default.segoeRegular,
            {
              width: '356px',
              height: '19px',
              fontFamily: 'normal normal normal 16px/25px Fira Sans',
              textAlign: 'center',
              fontSize: 15,
              color: theme?.text.primary,
            },
          ]}
        >
          Get started by entering the team you want to add
        </Text>
      </View>
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        // onContentSizeChange={() =>
        //   scrollViewRef.current.scrollToEnd({ animated: true })
        // }
        style={{
          maxHeight: 67 * 4.2,
          height: 680,
          padding: 24,
          // borderColor: 'red',
          // borderWidth: 1,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            // borderColor: 'blue',
            // borderWidth: 1,
            margin: 'auto',
            right: 7,
            position: 'relative',
            top: -20,
            flexWrap: 'wrap',
          }}
        >
          <FloatingTextInput
            //@ts-ignore
            containerStyle={[
              styles.inputContainerStyleN,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            deleteInputButtn={[styles.floatingTextInputDelete]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="Enter Full Name"
            value={data[0]?.name ?? ''}
            onChangeText={(v) => inviteUserName(v, 0)}
            titleActiveSize={14}
            titleInActiveSize={18}

            // formatPhone
          />
          <FloatingTextInput
            //@ts-ignore
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            deleteInputButtn={[styles.floatingTextInputDelete]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
              { paddingLeft: 3, paddingTop: 8, marginRight: 7 },
            ]}
            title="Enter Mobile Number"
            disabled={false}
            editable={true}
            isMobileNumber
            countryCode={
              data[0]?.phone && false
                ? data[0]?.phone.slice(0, data[0]?.phone.length - 11)
                : '091'
            }
            // @ts-ignore
            onChangeCountryCode={(v) => v}
            value={data[0]?.phone ?? ''}
            onChangeText={(v) => {
              setPhone(v);
              formatPhone(v, 0);
            }}
            keyboardType="numeric"
            isDeleteIconVisible={isDeleteIconVisible}
            onDelete={() => onDeleteClick(0)}
            titleActiveSize={14}
            titleInActiveSize={18}
          />
          <View style={{ width: 320, marginTop: 20 }}>
            <SelectDropDown
              data={userTypeOptions}
              title="Role"
              containerStyles={[
                styles.selectContainerStyle,
                // {paddingRight: 10 },
              ]}
              disabled={false}
              dropDownContainerStyles={[
                styles.dropDownContainerStyles,

              ]}
              showDropdown={dropDownShown}
              setShowDropdown={setDropDownShown}
              selectedValue={userType}
              changeSelected={(v) => {
                setUserType(v);
                inviteUserType(v, 0);
                setDropDownShown(false);
              }}
              onOpen={() => {}}
            />
          </View>
        </View>

        {[...Array(inputCount - 1)].map((value, index) => (
          <View
            style={{
              flexDirection: 'row',
              margin: 'auto',

              top: -24,
            }}
          >
            <FloatingTextInput
              key={index}
              //@ts-ignore
              containerStyle={[
                styles.inputContainerStyleN2,
                theme2.fonts.regular,
                { borderColor: theme.input.border },
              ]}
              placeholderTextstyle={[
                theme2.fonts.regular,
                styles.placeholderTextstyle,
                { color: theme.input.placeHolder },
              ]}
              deleteInputButtn={[styles.floatingTextInputDelete]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: theme.text.primary, marginLeft: 20 },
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
              //@ts-ignore
              containerStyle={[
                styles.inputContainerStyle2,
                theme2.fonts.regular,
                { borderColor: theme.input.border },
              ]}
              placeholderTextstyle={[
                theme2.fonts.regular,
                styles.placeholderTextstyle,
                { color: theme.input.placeHolder },
              ]}
              deleteInputButtn={[styles.floatingTextInputDelete]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: theme.text.primary},
              ]}
              
              title="Enter Another Mobile Number"
              isMobileNumber
              countryCode={
                // @ts-ignore
                data[0]?.phone && false
                  ? data[0]?.phone.slice(0, data[0]?.phone.length - 11)
                  : '091'
              }
              // @ts-ignore
              onChangeCountryCode={(v) => v}
              value={data[index + 1]?.phone ?? ''}
              onChangeText={(v) => formatPhone(v, index + 1)}
              keyboardType="numeric"
              isDeleteIconVisible={
                isDeleteIconVisible && inputCount !== index + 2
              }
              onDelete={() => onDeleteClick(index + 1)}
              titleActiveSize={14}
              titleInActiveSize={18}
            />
          </View>
        ))}
      </ScrollView>
      {!isButtonDisabled() ? (
        <LinearGradient
          colors={['#4481B4', '#22415A']}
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
                theme2.fonts.semiBold,
                theme2.fontSize.p2,
                { color: theme2.colors.white, letterSpacing: 0 },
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
                theme2.fonts.semiBold,
                theme2.fontSize.p2,
                { color: theme2.colors.white, letterSpacing: 0 },
              ]}
            >
              Send Invite
            </Text>
          </Button>
        </View>
      )}
      <Text style={styles.errorMsg}>{errorMsg}</Text>
    </View>
  );
};

const TEXT_INPUT_SIZE = isWeb() ? 24 : 20;

const styles = EStyleSheet.create({
  wrapper: {
    // height: '100%',
    width: '745px',
    height: '621px',
  },
  labelView: {
    marginTop: 7,
    marginLeft: 30,
    marginRight: 30,
    alignItems: 'center',
  },
  selectContainerStyle: {
    height: 50,
    width: '320rem',
    marginRight: 15,
  },
  label: {
    marginTop: 10,
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    width: 440,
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
    width: '360rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  linearGradient: {
    borderRadius: '5rem',
    width: '360rem',
    justifyContent: 'center',
    bottom: 0,
    marginTop: 110,

    alignSelf: 'center',
  },
  inputContainerStyle: {
    // borderColor: '#34353e',
    borderWidth: 1,
    height: '50rem',
    borderRadius: '6rem',
    marginTop: 18,
    width: 320,
    left: 15,  
     borderColor: '#34353e',
    paddingTop: '10rem',
    marginBottom: 25,
    marginRight: 15,


  },

  inputContainerStyleN: {
    // borderColor: '#34353e',
    borderWidth: 1,
    height: '50rem',
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginTop: 18,
    width: 320,
  },

  textInputStyle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    paddingVertical: 0,
    paddingLeft: '13rem',
  },
  placeholderTextstyle: {
    marginTop: -5,
    paddingLeft: '10rem',
  },

  floatingTextInputDelete: {
    position: 'absolute',
    left: '103%',
    top: -8,
  },
  inputContainerStyleN2: {
    // borderColor: '#34353e',
    borderWidth: 1,
    height: '65rem',
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginTop: 25,
    width: 320,
    right: 5,
  },
  inputContainerStyle2: {
    // borderColor: '#34353e',
    borderWidth: 1,
    height: '65rem',
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginTop: 25,
    width: 320,
    left: 9,
  },
  errorMsg: {
    textAlign: 'center',
    marginTop: 6,
    fontSize: 13,
    color: '#ce4837',
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
  },
  dropDownContainerStyles: {
    width: 320,
    borderColor: '#29346280',
    marginRight: 15,
    zIndex: 420000000,
  },
});

export default TeamDetails;
