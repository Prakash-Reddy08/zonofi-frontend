/* eslint-disable-next-line */

import React, { useContext } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import SchemeDetailsItem from '../scheme-details-item/scheme-details-item'
import { Scheme ,GetScheme} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { ThemeContext } from '@zonofi/shared';
import SchemeDetailsSection from "../scheme-details-section/scheme-details-section"

export interface SchemeDetailsProps {
  schemDetails: GetScheme;
  enableIcon: boolean;
}

export const SchemeDetails: React.FC<SchemeDetailsProps> = ({
  schemDetails,
  enableIcon,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const data = [
    {
      heading: 'Product Identifiers',
      value: (
        <View>
          <SchemeDetailsItem
            heading={'Title'}
            value={schemDetails?.name}
          />
          <View style={styles.offerbox}>
            For every {schemDetails?.minimumQty} you will get {schemDetails?.discountPercentage}% discount
          </View>
          <SchemeDetailsItem
            heading={'Scheme Type'}
            value={schemDetails?.promotionType}
          />
          {/* <SchemeDetailsItem
            heading={'Start Date - End Date'}
            value={schemDetails?.startsAt.toString() - schemDetails?.endsAt.toString()}
          /> */}

          {/* <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem heading={'UPC'} value={schemDetails?.upc} />
            </View>
            <SchemeDetailsItem
              heading={'HSN Code'}
              value={schemDetails?.hsn}
            />
          </View> */}
          {/* <SchemeDetailsItem heading={'Collections'} value={''} /> */}
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Offer Details',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'Min Qty'}
                value={!_.isUndefined(schemDetails?.minimumQty) && schemDetails?.minimumQty.toString()}
              />
            </View>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'Max Qty'}
                value={!_.isUndefined(schemDetails?.minimumQty) && schemDetails?.minimumQty.toString()}
              />
            </View>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'Discount'}
                value={schemDetails?.discountPercentage?.toString() + '%'}
              />
            </View>
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Product Details',
      value: (
        <>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'SKU Code'}
                value={schemDetails?.sku}
              />
            </View>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'PTS'}
                value={schemDetails?.pts}
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'PTR'}
                value={schemDetails?.ptr}
              />
            </View>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'MRP'}
                value={schemDetails?.mrp}
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'UPC'}
                value={schemDetails?.upc}
              />
            </View>
          </View>
        </>
      ),
      divider: true,
    },
    {
      heading: 'Base Unit & Pack Size',
      value: (
        <>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'Base UoM'}
                value={schemDetails?.baseUom}
              />
            </View>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'Pack Size'}
                value={schemDetails?.packSize.toString()}
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <SchemeDetailsItem
                heading={'Box Qty'}
                value={schemDetails?.boxQty?.toString()}
              />
            </View>
          </View>
        </>
      ),
      divider: false,
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ height: '80vh' }}
    >
      {data.map((item) => (
        <SchemeDetailsSection
          heading={item.heading}
          value={item.value}
          divider={item.divider}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 25,
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
  width: {
    width: '50%',
  },
  offerbox:{
    borderWidth:1,
    borderColor:'orange',
    paddingVertical:'2%',
    paddingHorizontal:'2%',
    width:'80%',
    fontColor:'orange',


  }
});

export default SchemeDetails;
