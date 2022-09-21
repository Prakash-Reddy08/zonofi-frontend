import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import {
  Text,
  StyleSheet,
  View,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { fontConfig, GradientView } from '@zonofi/seller-app-design-system';
import { Strings } from '@zonofi/helpers';
import { colors } from '@zonofi/seller-app-design-system';
import {
  Claims,
  LedgerSummaryCard,
  Orders,
  WorkspaceHeader,
} from '@zonofi/seller-home-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Divider } from 'react-native-paper';
export const PrincipalScreen: React.FC<
  HomeStackNavProps<'PrincipalScreen'>
> = ({ navigation }) => {
  const { width } = useWindowDimensions();
  return (
    <GradientView style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <View style={styles.innerContainer}>
          <WorkspaceHeader />
          <Divider style={styles.divider} />
          <Text style={styles.text}>{Strings.PRINCIPAL_LEDGER}</Text>
          <LedgerSummaryCard />
        </View>
        <View style={styles.order}>
          <Text style={styles.text}>{Strings.LATEST_ORDERS}</Text>
          <Orders />
        </View>
        <View style={styles.claim}>
          <Text style={styles.text}>{Strings.LATEST_CLAIMS}</Text>
          <Claims />
        </View>
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingLeft: wp(8.5),
    paddingVertical: 0,
  },
  text: {
    color: colors.white.color,
    ...fontConfig.default.medium,
    fontSize: 12,
  },
  innerContainer: {
    marginTop: hp(1.5),
    height: hp(33),
    width: wp(78),
    marginRight: wp(1),
  },
  order: {
    width: wp(80),
    marginRight: wp(1),
    height: wp(60),
  },
  claim: {
    width: wp(80),
    marginRight: wp(1),
    height: wp(60),
    marginTop: hp(5),
  },
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: hp(5),
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginVertical: hp(1.7),
  },
});
