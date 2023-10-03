import { Strings, ThemeContext } from '@zonofi/shared';
import React, { MutableRefObject, useContext } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { PNGS, SVGS } from '../../Assets';
import { useLinkTo } from '@react-navigation/native';
import StepIndicatorComponent from '../OrderStatusSteps/StepIndicatorComponent';
import { Divider } from 'react-native-paper';

export interface DistributorDashboardProps {
  tourRef?: MutableRefObject<any>;
}

const DistributorDashboard = ({ tourRef }: DistributorDashboardProps) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const linkTo = useLinkTo();

  const data = [
    {
      imageName: SVGS.Directory,
      imageTag: 'Ledger',
      navigation: 'ledger',
    },
    {
      imageName: SVGS.InventoryIcon,
      imageTag: 'Products',
      navigation: 'products',
    },
    {
      imageName: SVGS.SaleIcon,
      imageTag: 'Schemes',
      navigation: 'schemes',
    },
    {
      imageName: SVGS.InvoiceIcon,
      imageTag: 'Payments',
      navigation: 'checkBook',
    },
    {
      imageName: SVGS.BillIcon,
      imageTag: 'Orders',
      navigation: 'orders',
    },
    {
      imageName: SVGS.CheckList,
      imageTag: 'Claims',
      navigation: 'claims',
    },
  ];

  const onPress = (item) => {
    linkTo(`/admin/principal/${item.navigation}`);
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          {
            backgroundColor: theme.dropDown.background,
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
          },
          styles.header,
        ]}
      >
        <View style={styles.textView}>
          <Text
            style={[
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.bold.fontFamily,
              },
              styles.placeOrderHeader,
            ]}
          >
            {Strings.PLACE_ORDER}
          </Text>
          <Text
            style={[
              styles.PlaceOrderText,
              {
                color: theme.principalCard.heading,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {Strings.FIRST_ORDER_TEXT}
          </Text>
        </View>
      </View>
      <Divider
        style={[
          styles.divider,
          { backgroundColor: theme.principalCard.background },
        ]}
      />
      <View style={styles.orderSteps}>
        <View
          style={[
            {
              backgroundColor: theme.dropDown.background,
              borderBottomLeftRadius: 8,
              borderBottomRightRadius: 8,
              alignItems: 'center',
            },
            styles.StepIndicatorView,
          ]}
        >
          <StepIndicatorComponent tourRef={tourRef} />
          <img
            src={PNGS.SearchDirectory}
            height={200}
            style={{ marginRight: 100 }}
            alt=""
          />
        </View>
      </View>
      {/* <View
        style={[
          styles.header,
          {
            backgroundColor: theme.dropDown.background,
            borderRadius: 8,
            paddingTop: 0,
          },
        ]}
      >
        <Text
          style={[
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 14,
            },
            styles.linkHeaderText,
          ]}
        >
          Quick Links
        </Text>
        <View style={styles.quickLinks}>
          <FlatList
            data={data}
            horizontal={true}
            contentContainerStyle={styles.quickLinks}
            renderItem={({ item }) => {
              return (
                <TouchableOpacity onPress={() => onPress(item)}>
                  <View style={{ alignItems: 'center' }}>
                    <View
                      style={{
                        height: 50,
                        width: 50,
                        borderRadius: 25,
                        backgroundColor: '#4481B426',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <img
                        src={item.imageName}
                        style={{ height: 30, width: 30 }}
                      />
                    </View>
                    <Text
                      style={{
                        fontSize: 14,
                        paddingTop: 10,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                        color: theme.text.primary,
                      }}
                    >
                      {item.imageTag}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    width: '100%',
    // height:
    //   window.innerHeight <= 700
    //     ? '96.5%'
    //     : window.innerHeight <= 900
    //     ? '98%'
    //     : '99.5%',
    // paddingTop: 5,
    // marginTop: '45px',
  },
  header: {
    display: 'flex',
    paddingTop: '15px',
    // marginBottom: '0.25vh',
    paddingBottom: '5px',
    paddingHorizontal: '10px',
  },
  textView: {
    display: 'flex',
    alignContent: 'center',
  },
  quickLinks: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: '20px',
  },
  orderSteps: {
    display: 'flex',
    paddingBottom: '15px',
    flexDirection: 'row',
  },
  linkHeaderText: {
    fontWeight: 'bold',
    paddingTop: '20px',
  },
  StepIndicatorView: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  PlaceOrderText: { fontSize: 12, paddingLeft: '10px', paddingTop: '10px' },
  placeOrderHeader: {
    textAlignVertical: 'center',
    fontSize: 14,
    paddingLeft: '10px',
  },
  divider: {
    width: '100%',
    height: '1.5px',
  },
});

export default DistributorDashboard;
