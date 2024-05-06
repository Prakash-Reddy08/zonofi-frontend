import {
  Strings,
  ThemeContext,
  colors,
  ALL_ROUTES,
  Button,
  fontConfig,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { PNGS } from '../Assets';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';

export const PageNotFound = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();

  return (
    <PatternedBackdrop showFooter={true}>
      <View style={styles.outerContainer}>
        <View style={styles.container}>
          <Image
            source={{ uri: PNGS.PageNotFound }}
            style={{ height: 350, width: 300 }}
          />
          <Text
            style={{
              color: '#e85a49',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 24,
              marginTop: -20,
            }}
          >
            {Strings.PAGE_NOT_FOUND}
          </Text>

          <Button
            variant="gradient"
            gradientColors={Object.values(theme.gradientButton)}
            text={Strings.GO_TO_HOME}
            onPress={() => navigate(ALL_ROUTES.HOME_PAGE.path)}
            textStyle={styles.buttonText}
            style={styles.buttonStyles}
            icon={
              <Icon
                type={'font-awesome'}
                name={'arrow-circle-right'}
                color={'white'}
                size={16}
                style={{ marginHorizontal: 8, marginTop: 4 }}
              />
            }
          />
        </View>
      </View>
    </PatternedBackdrop>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: hp(4),
    paddingHorizontal: wp(4),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 20,
    width: '140%',
    height: '68%',
    minHeight: 530,
    // @ts-ignore
    boxShadow: 'rgba(0, 0, 0, 0.01) 0px 0px 10px 10px',
  },
  svg: {
    maxWidth: 180,
    height: 'auto',
    // @ts-ignore
    width: '14vw',
  },
  container: { flexDirection: 'column', alignItems: 'center' },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
  buttonStyles: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    width: 160,
    marginTop: 20,
    borderRadius: 9,
  },
});
