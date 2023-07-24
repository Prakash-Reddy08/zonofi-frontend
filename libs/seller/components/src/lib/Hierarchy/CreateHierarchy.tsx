import React, { useContext, useState } from 'react';
import { Text, View, KeyboardAvoidingView } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import Header from './header';
import { Styles } from '../InviteCustomers/index.styles';
import { FloatingTextInput } from '../FloatingTextInput';
import {
  LinearGradientCard,
  PHARMA_CUSTOMER_ROUTES,
  PHARMA_CUSTOMER_ROUTES_VARIABLES,
  ThemeContext,
  fontConfig,
} from '@zonofi/shared';
import { useNavigate, useNavigation } from 'react-router-dom';

const CreateHierarchy = (props) => {
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;
  const [name, setName] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  React.useEffect(() => {
    setName('');
  }, []);
  const navigate = useNavigate();
  return (
    <View style={{ flex: 1 }}>
      <Header
        title="Create new hierarchy"
        goBack={() => (props.navigation ? navigate(-1) : window.history.back())}
      />
      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '92%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 20,
        }}
      >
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
              <Icon
                type="material"
                name="group"
                size={50}
                color={theme.text.secondary}
              />
              <Text
                style={[
                  fonts.regular,
                  fontSize.p2,
                  {
                    color: theme.enableEdit ? '#fff' : theme.input.label,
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
              <FloatingTextInput
                //@ts-ignore
                maxLength={60}
                containerStyle={[
                  Styles.inputContainerStyle,
                  fonts.regular,
                  { borderColor: theme.input.border },
                ]}
                placeholderTextstyle={[
                  fonts.regular,
                  { color: theme.input.placeHolder },
                ]}
                titleActiveColor="#9295a5"
                titleInactiveColor="#9295a5"
                textInputStyles={[
                  Styles.textInputStyle,
                  fontConfig.default.segoeRegular,
                  { color: theme.text.primary },
                ]}
                title="Hierarchy name"
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
        {name.trim().length > 3 ? (
          <LinearGradient
            colors={['#4481B4', '#22415A']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradient}
          >
            <Button
              uppercase={false}
              style={[styles.loginButton]}
              onPress={
                () =>
                  navigate(
                    PHARMA_CUSTOMER_ROUTES_VARIABLES.HIERARCHY_SEGMENTATION(
                      name
                    )
                  )
                // linkTo(`/admin/hierarchy/segmentation?name=${name}`)
              }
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
      </LinearGradientCard>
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
