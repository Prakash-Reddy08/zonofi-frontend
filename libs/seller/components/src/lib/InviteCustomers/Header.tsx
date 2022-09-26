import React from 'react';
import { Pressable, View, StatusBar } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Appbar, useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { isWeb } from '@zonofi/seller-helpers';

export default (props) => {
  const { goBack = () => {} } = props;

  // Style definition
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { bgColor1, white } = colors;
  const { bold } = fonts;
  const { h1 } = fontSize;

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
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header
        style={{ backgroundColor: isWeb() ? '#21222b' : '#020203' }}
      >
        <Pressable onPress={goBack}>
          <Icon
            type="ionicon"
            name="chevron-back"
            color={colors.white}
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
            { color: colors.white },
          ]}
        />
      </Appbar.Header>
    </View>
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
});
