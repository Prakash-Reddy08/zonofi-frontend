import { colors, fontConfig, LoadingSpinner, Strings } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';

/* eslint-disable-next-line */
export interface CreateSchemeHeaderProps {
  goBack: () => void;
  onCreate: () => void;
  isValid: boolean;
  loading: boolean;
}

export const CreateSchemeHeader: React.FC<CreateSchemeHeaderProps> = ({
  goBack,
  onCreate,
  isValid,
  loading,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.rowCenter}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={'white'}
          size={25}
          onPress={goBack}
        />
        <Text style={styles.text}>{Strings.CREATE_SCHEME}</Text>
      </View>
      <TouchableOpacity
        style={styles.buttonContainer}
        onPress={onCreate}
        disabled={!isValid}
      >
        <LinearGradient
          colors={
            isValid
              ? [colors.eucalyptus.color, colors.munsellGreen.color]
              : [colors.manatee.color, colors.manatee.color]
          }
          style={styles.button}
        >
          {loading ? (
            <LoadingSpinner size={'small'} />
          ) : (
            <Text style={styles.boldText}>{Strings.CREATE}</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.color,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: '1%',
    paddingHorizontal: '1.5%',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  text: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
  },
  buttonContainer: {
    width: '10%',
    height: 35,
  },
  button: {
    borderRadius: 6,
    paddingHorizontal: '3%',
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boldText: {
    ...fontConfig.default.semiBold,
    fontSize: 12,
    color: colors.white.color,
  },
});

export default CreateSchemeHeader;
