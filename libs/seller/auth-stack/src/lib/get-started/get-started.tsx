import { Z_SVGS } from '@zonofi/seller-design-system';
import { Button } from '@zonofi/seller-utilities';
import {
  Environment,
  SHARED_SVGS,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import GetStartedImageCard from '../get-started-image-card/get-started-image-card';
import { getConfigValue } from '@zonofi/common';

/* eslint-disable-next-line */
export interface GetStartedProps {
  navigate: () => void;
}

export const GetStarted: React.FC<GetStartedProps> = ({ navigate }) => {
  const theme = useContext(ThemeContext).theme;
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.row}>
        <View>
          <Text style={styles.light32}>
            {`Welcome to `}
            <Text style={fontConfig.default.segoeRegular}>
              PharmConnect 2.0!
            </Text>
          </Text>
          <Text style={styles.regular18}>A Digital Supply Chain Network.</Text>
        </View>
        {/* <Image
          source={{ uri: Z_SVGS.PharmarackVertical, height: 70, width: 140 }}
        /> */}
        <img
          src={isPharmConnect ? SHARED_SVGS.brandLogo : Z_SVGS.ZonoLogo}
          style={{
            ...styles.brandLogo,
            width: isPharmConnect ? 140 : 80,
          }}
          alt="logo"
        />
      </View>
      <View style={styles.cardsContainer}>
        <View style={[styles.cardsRow, { marginBottom: 8 }]}>
          <View style={styles.cardStyle}>
            <GetStartedImageCard
              image={Z_SVGS.GSManagement}
              title="Multi Principal / Brand Management"
              content="Streamline principal management on one platform. View connected principals, invites, and order details effortlessly, with quick links for easy navigation."
            />
          </View>
          <View style={[styles.mH16, styles.cardStyle]}>
            <GetStartedImageCard
              image={Z_SVGS.GSProducts}
              title="Product Discovery"
              content="Placing your first order is simple. Browse our extensive range of products, choose products, add them to your cart, and proceed to checkout. Your journey to discovering great products begins here."
            />
          </View>
          <View style={styles.cardStyle}>
            <GetStartedImageCard
              image={Z_SVGS.GSOrders}
              title="Order Management"
              content="Place and manage orders seamlessly through the Orders section. Keep track of pending, processed, and delivered orders, ensuring timely fulfilment and delivery."
            />
          </View>
        </View>
        <View style={[styles.cardsRow, { marginTop: 8 }]}>
          <View style={styles.cardStyle}>
            <GetStartedImageCard
              image={Z_SVGS.GSReturns}
              title="Returns Management"
              content="Manage product returns efficiently from the returns page. Create, Submit, and track for quick resolutions"
            />
          </View>
          <View style={[styles.mH16, styles.cardStyle]}>
            <GetStartedImageCard
              image={Z_SVGS.GSLedger}
              title="Returns Management"
              content="Keep your finances in check with the Ledger. You can view all transactions, in real-time for better cash flow management"
            />
          </View>
          <View style={styles.cardStyle}>
            <GetStartedImageCard
              image={Z_SVGS.GSSchemes}
              title="Schemes and Promotions"
              content="Unlock the potential for higher profits with our exclusive Schemes section. Discover promotional offers, discounts, and incentives tailored to your distribution business."
            />
          </View>
        </View>
      </View>
      <Button
        variant={'gradient'}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        text="Get Started"
        outerStyle={styles.button}
        textStyle={styles.buttonText}
        onPress={navigate}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white.color,
    width: wp(90),
    height: '100%',
    borderRadius: 22,
    paddingVertical: 24,
    paddingHorizontal: 40,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  light32: {
    fontSize: 32,
    ...fontConfig.default.segoeSemiLight,
    color: colors.eerieBlack.teritiary,
    paddingVertical: 2,
  },
  regular18: {
    ...fontConfig.default.segoeRegular,
    fontSize: 18,
    color: colors.gray.primary,
    lineHeight: 22,
    paddingVertical: 2,
  },
  cardsContainer: {
    paddingVertical: 32,
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    paddingVertical: hp(2),
    marginHorizontal: wp(25),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
  mH16: { marginHorizontal: 16 },
  cardStyle: {
    width: '33%',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.chineseWhite.color,
  },
  brandLogo: {
    height: 70,
    width: 140,
  },
});

export default GetStarted;
