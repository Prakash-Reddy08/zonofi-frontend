/* eslint-disable jsx-a11y/accessible-emoji */
import React, { useRef, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  ScrollView,
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
// @ts-ignore
import openURLInBrowser from 'react-native/Libraries/Core/Devtools/openURLInBrowser';

import Checkmark from './icons/checkmark.svg';
import Book from './icons/book.svg';
import ChevronRight from './icons/chevron-right.svg';
import Blog from './icons/blog.svg';
import Courses from './icons/courses.svg';
import YouTube from './icons/youtube.svg';
import Pointer from './icons/pointer.svg';
import VSCode from './icons/vscode.svg';
import NxCloud from './icons/nx-cloud.svg';
import GitHub from './icons/github.svg';
import Terminal from './icons/terminal.svg';
import Heart from './icons/heart.svg';
import ZIcon from '../assets/svgs/z_icon.svg';
import ZIconLogo from '../assets/svgs/zonofi_small_logo.svg';
import {
  ButtonVariants,
  colors,
  ZButton,
  ZlabelInput,
  LinearGradientCard,
  fontConfig,
} from '@zonofi/design-system';
import {
  InputKeyboardType,
  mobileNumberValidate,
  onlyDigits,
  Strings,
  valueRequired,
} from '@zonofi/helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { LoginCard, RewardLinearGradientCard } from '@zonofi/auth-stack';
import { AppNavigator } from '../navigation';
import { store, persistor } from '@zonofi/state';
import { createStore } from '@reduxjs/toolkit';

const App = () => {
  const [whatsNextYCoord, setWhatsNextYCoord] = useState<number>(0);
  const scrollViewRef = useRef<null | ScrollView>(null);
  // const { store, persistor } = appConfigureStore();

  const { width } = useWindowDimensions();
  const RewardCardList = [
    {
      rewardText: Strings.COMPLETE_FIRST_PAYMENT_GET,
      buttonText: Strings.PAY_NOW,
      rewardAmount: 1200,
      buttonPress: () => console.log('pressed'),
      colors: [
        colors.purpleLinearGradient.firstcolor,
        colors.purpleLinearGradient.secondcolor,
      ],
    },
    {
      rewardText: Strings.COMPLETE_FIRST_PAYMENT_GET,
      buttonText: Strings.PAY_NOW,
      rewardAmount: 1200,
      buttonPress: () => console.log('pressed'),
      colors: [
        colors.pinkLinearGradient.firstcolor,
        colors.pinkLinearGradient.secondcolor,
      ],
    },
  ];
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppNavigator />
      </PersistGate>
    </Provider>
    // <>
    //   <StatusBar barStyle="dark-content" />
    //   <SafeAreaView>
    //     <AppNavigator/>
    //     <ScrollView
    //       style={[styles.parentScrollViewContainer, { width: width }]}
    //     >
    //       <View style={styles.logoContainer}>
    //         <View style={styles.logoTextRow}>
    //           <ZIconLogo />
    //           <Text style={styles.logoText}>
    //             {Strings.ZONOFI.toLocaleUpperCase()}
    //           </Text>
    //         </View>
    //         <View style={styles.HDivider} />
    //       </View>
    //       <LoginCard />
    //       <ScrollView
    //         horizontal={true}
    //         style={{ width: width, paddingLeft: wp('5%') }}
    //       >
    //         {RewardCardList.map((value, index) => {
    //           return (
    //             <RewardLinearGradientCard
    //               key={index}
    //               buttonOnPress={value.buttonPress}
    //               buttonText={value.buttonText}
    //               colors={value.colors}
    //               rewardAmount={value.rewardAmount}
    //               rewardText={value.rewardText}
    //             />
    //           );
    //         })}
    //       </ScrollView>
    //     </ScrollView>
    //   </SafeAreaView>
    // </>
  );
};
const styles = StyleSheet.create({
  cardFontStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 18,
  },
  parentScrollViewContainer: {
    backgroundColor: colors.background.color,
    height: '100%',
  },
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
    marginTop: hp('5%'),
  },
  logoText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 18,
    paddingLeft: 10,
  },
  logoTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  HDivider: {
    backgroundColor: 'grey',
    width: wp('40%'),
    marginTop: hp('2%'),
    height: 1,
  },
  scrollView: {
    backgroundColor: '#ffffff',
  },
  codeBlock: {
    backgroundColor: 'rgba(55, 65, 81, 1)',
    marginVertical: 12,
    padding: 12,
    borderRadius: 4,
  },
  monospace: {
    color: '#ffffff',
    fontFamily: 'Courier',
    marginVertical: 4,
  },
  comment: {
    color: '#cccccc',
  },
  marginBottomSm: {
    marginBottom: 6,
  },
  marginBottomMd: {
    marginBottom: 18,
  },
  marginBottomLg: {
    marginBottom: 24,
  },
  textLight: {
    fontWeight: '300',
  },
  textBold: {
    fontWeight: '500',
  },
  textCenter: {
    textAlign: 'center',
  },
  text2XS: {
    fontSize: 12,
  },
  textXS: {
    fontSize: 14,
  },
  textSm: {
    fontSize: 16,
  },
  textMd: {
    fontSize: 18,
  },
  textLg: {
    fontSize: 24,
  },
  textXL: {
    fontSize: 48,
  },
  textContainer: {
    marginVertical: 12,
  },
  textSubtle: {
    color: '#6b7280',
  },
  section: {
    marginVertical: 24,
    marginHorizontal: 12,
  },
  shadowBox: {
    backgroundColor: 'white',
    borderRadius: 24,
    shadowColor: 'black',
    shadowOpacity: 0.15,
    shadowOffset: {
      width: 1,
      height: 4,
    },
    shadowRadius: 12,
    padding: 24,
    marginBottom: 24,
  },
  listItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItemTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  appTitleText: {
    paddingTop: 12,
    fontWeight: '500',
  },
  hero: {
    borderRadius: 12,
    backgroundColor: '#143055',
    padding: 36,
    marginBottom: 24,
  },
  heroTitle: {
    flex: 1,
    flexDirection: 'row',
  },
  heroTitleText: {
    color: '#ffffff',
    marginLeft: 12,
  },
  heroText: {
    color: '#ffffff',
    marginVertical: 12,
  },
  whatsNextButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    borderRadius: 8,
    width: '50%',
    marginTop: 24,
  },
  learning: {
    marginVertical: 12,
  },
  love: {
    marginTop: 12,
    justifyContent: 'center',
  },
});

export default App;
