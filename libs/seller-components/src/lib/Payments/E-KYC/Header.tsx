import React from 'react';
import { View, Text, Pressable, BackHandler } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useLinkTo } from '@react-navigation/native';
import ArrowBack from '../../../Common/Components/Icons/ArrowBack';
import Dot from '../../../Common/Components/Icons/Dot';
import { isWeb } from '../../../Common/Utils/config';
import { useTheme } from 'react-native-paper';

const isWebPlatform = isWeb();
const Header = ({ showBack, currentStep, setCurrentStep, gstin, name }) => {
  const linkTo = useLinkTo();
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const styles = makeStyles(colors);
  const backHandler = () => {
    currentStep !== 0 && setCurrentStep(currentStep - 1);
  };

  return (
    <View style={styles.headerContainer}>
      { showBack && <Pressable
        onPress={() => {
          backHandler();
        }}>
        <ArrowBack color={colors.white} />
      </Pressable>}
      {isWebPlatform ? (
        <>
          <Text
            style={[
              styles.headerText,
              {
                textTransform: 'capitalize',
              },
            ]}>
            Digital payment
            {name && <Dot color={colors.white} />}
            {name}
            {gstin && <Dot color={colors.white} />}
          </Text>
          {gstin && <Text
            style={[
              styles.headerText,
              {
                textTransform: 'uppercase',
                fontWeight: '600',
              },
            ]}>
            gstin: {gstin}
          </Text>
          }
        </>
      ) : (
        <View>
          <Text
            style={[
              styles.headerText,
              {
                textTransform: 'capitalize',
              },
            ]}>
            Digital payment
          </Text>
          <Text style={styles.headerSubText}>
            {name}
            <Dot color={colors.textColor2} />
            <Text style={{ textTransform: 'uppercase' }}>
              gstin: {gstin}
            </Text>
          </Text>
        </View>
      )}
    </View>
  );
};

const makeStyles = (colors: any) =>
  EStyleSheet.create({
    headerContainer: {
      width: '100%',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      paddingLeft: '24rem',
      backgroundColor: isWebPlatform ? colors.surface : colors.black,
    },
    iconStyle: {
      fontSize: '30rem',
    },
    headerText: {
      color: colors.white,
      letterSpacing: 0,
      textAlign: 'left',
      opacity: 1,
      fontSize: '20rem',
      lineHeight: '24rem',
    },
    headerSubText: {
      color: colors.textColor2,
      letterSpacing: 0,
      textAlign: 'left',
      opacity: 1,
      fontSize: '12rem',
    },
  });

export default Header;
