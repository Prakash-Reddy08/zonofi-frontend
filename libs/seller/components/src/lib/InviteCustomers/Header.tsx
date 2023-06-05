import React, { useContext } from 'react';
import { Pressable, View, StatusBar } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { isWeb } from '@zonofi/seller-helpers';
import { ThemeContext } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';

export default (props) => {
  const { goBack = () => {} } = props;

  // Style definition
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;
  const { h1 } = fontSize;

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  // const renderSteps = () => {
  //   return (
  //     <View style={styles.stepsContainer}>
  //       <View style={styles.stepsCount}>
  //         <Text style={styles.currentStep}>{currentStep}</Text>
  //         <Text style={styles.totalSteps}>{` / ${totalSteps}`}</Text>
  //       </View>
  //       <Text style={styles.stepsText}>STEPS</Text>
  //     </View>
  //   )
  // }

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={[
          styles.mainView,
          {
            backgroundColor: theme.header.primary,
            width: '100%',
          },
        ]}
      >
        <StatusBar backgroundColor={theme.header.primary} />
        <View
          style={{
            backgroundColor: isWeb() ? theme.header.primary : '#020203',
            height: 45,
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Pressable onPress={goBack}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={theme.text.secondary}
              size={32}
              style={{ alignItems: 'center', justifyContent: 'center' }}
            />
          </Pressable>
          <Appbar.Content
            title={'Add Customer'}
            titleStyle={[
              fonts.regular,
              h1,
              styles.marginLeftStyles,
              { color: theme.text.primary },
            ]}
          />
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginLeft: 7,
  },
  marginLeftStyles: {
    marginLeft: '-10rem',
  },
  mainView: {
    flexDirection: 'row',
    // backgroundColor: '#2D2F39',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '99%',
    height: '100%',
    margin: 10,
    borderRadius: 10,
  },
});
