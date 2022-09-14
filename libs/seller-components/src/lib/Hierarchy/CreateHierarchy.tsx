import React, { useState } from 'react';
import { Text, View, KeyboardAvoidingView } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { useLinkTo } from '@react-navigation/native';
import Header from './header';
import { Styles } from '../InviteCustomers/index.styles';
import { FloatingTextInput } from '../FloatingTextInput';

const CreateHierarchy = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  const [name, setName] = useState('');
  React.useEffect(() => {
    setName('');
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Header
        title="Create new hierarchy"
        goBack={() => props.navigation.goBack()}
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="position"
        keyboardVerticalOffset={-260}
      >
        <View style={{ marginTop: '20%' }}>
          <View
            style={{
              alignSelf: 'center',
              marginHorizontal: 70,
              alignItems: 'center',
            }}
          >
            <Icon type="material" name="group" size={50} color="#fff" />
            <Text
              style={[
                fonts.regular,
                fontSize.p2,
                {
                  color: colors.white,
                  textAlign: 'center',
                  marginVertical: 10,
                },
              ]}
            >
              You can create hierarchy to segment customers into multiple
              hierarchies as per your business needs
            </Text>
          </View>
          <View style={{ marginHorizontal: 25, marginTop: 26 }}>
            {
              //Todo
              /* <FloatingTextInput
              maxLength={60}
              containerStyle={[Styles.inputContainerStyle, fonts.regular]}
              placeholderTextstyle={fonts.regular}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                Styles.textInputStyle,
                fonts.regular,
                { color: colors.white },
              ]}
              title="Hierarchy name"
              value={name}
              onChangeText={setName}
            /> */
            }
          </View>
        </View>
      </KeyboardAvoidingView>
      {name.trim().length > 3 ? (
        <LinearGradient
          colors={['#50c9ff', '#007ab2']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}
        >
          <Button
            uppercase={false}
            style={[styles.loginButton]}
            onPress={() => linkTo(`/admin/hierarchy/segmentation?name=${name}`)}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0, paddingRight: 10 },
              ]}
            >
              Create and Continue
            </Text>
          </Button>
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
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              Create and Continue
            </Text>
          </Button>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '5rem',
    position: 'absolute',
    bottom: '15rem',
    left: 0,
    right: 0,
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
  },
  loginButton: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
});

export default CreateHierarchy;
