import React from 'react';
import { Text, View, ScrollView, Pressable } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { Data } from './data';
import CustomerHelpSingleSectionContent from './customerHelpSingleSectionComponent';

const CustomerHelpSectionContent = () => {
  const theme = useTheme() as any;
  const { fonts } = theme;

  const customerHelpHeader = (data) => {
    return (
      <View style={styles.customerHeaderView}>
        <Text style={[styles.descriptioHeader]}>{data.header}</Text>

        <Text style={[fonts.regular, styles.descriptionOne]}>
          {data.descriptionOne}
        </Text>
        <Text
          style={[fonts.regular, styles.descriptionTwo, { width: '47rem' }]}
        >
          {data.descriptioTwo}
        </Text>
      </View>
    );
  };

  const customerMiddle = (data) => {
    return (
      <View style={[styles.customerHeaderView, { marginTop: '4%' }]}>
        <View
          style={{
            flexDirection: 'row',
          }}
        >
          <Text style={styles.numberStyle}>1</Text>
          <Text style={[styles.descriptioHeaderMiddle]}>{data.header}</Text>
        </View>

        <View
          style={{
            marginTop: '1.4%',
          }}
        >
          <Text style={[fonts.regular, styles.descriptionTwo]}>
            {data.text1}
          </Text>
          {data.text2 && (
            <Text style={[fonts.regular, styles.descriptionTwo]}>
              {data.text2}
            </Text>
          )}

          {data.step1 && data.step2 && (
            <>
              <Text
                style={{
                  flexDirection: 'row',
                  marginTop: 20,
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    styles.descriptionTwo,
                    {
                      width: '47rem',
                      fontWeight: 'bold',
                      fontSize: RFPercentage(1.2),
                    },
                  ]}
                >
                  {`STEP 1 - `}
                </Text>
                <Text
                  style={[
                    fonts.regular,
                    styles.descriptionTwo,
                    { width: '47rem', fontSize: RFPercentage(1) },
                  ]}
                >
                  {data.step1}
                </Text>
              </Text>

              <Text
                style={{
                  flexDirection: 'row',
                  marginTop: 10,
                  flexWrap: 'wrap',
                }}
              >
                <>
                  <Text
                    style={[
                      fonts.regular,
                      styles.descriptionTwo,
                      {
                        width: '47rem',
                        fontWeight: 'bold',
                        fontSize: RFPercentage(1.2),
                      },
                    ]}
                  >
                    {`STEP 2 - `}
                  </Text>
                  <Text
                    style={[
                      fonts.regular,
                      styles.descriptionTwo,
                      { width: '47rem', fontSize: RFPercentage(1) },
                    ]}
                  >
                    {data.step2}
                  </Text>
                </>
              </Text>
            </>
          )}

          {data.step1 && data.step2 && (
            <>
              <Text style={[fonts.regular, styles.descriptionTwo]}>
                <Text style={styles.pointCustomerText}>{data.point1}</Text>
              </Text>
              <Text style={[fonts.regular, styles.descriptionTwo]}>
                <Text style={styles.pointCustomerText}>{data.point2}</Text>
              </Text>
              <Text style={[fonts.regular, styles.descriptionTwo]}>
                <Text style={styles.pointCustomerText}>{data.point3}</Text>
              </Text>
              <Text style={[fonts.regular, styles.descriptionTwo]}>
                <Text style={styles.pointCustomerText}>{data.point4}</Text>
              </Text>

              <Text
                style={{
                  flexDirection: 'row',
                  marginTop: 20,
                }}
              >
                <>
                  <Text
                    style={[
                      fonts.regular,
                      styles.descriptionTwo,
                      {
                        width: '47rem',
                        fontWeight: 'bold',
                        fontSize: RFPercentage(1.2),
                      },
                    ]}
                  >
                    {`STEP 3 - `}
                  </Text>
                  <Text
                    style={[
                      fonts.regular,
                      styles.descriptionTwo,
                      { width: '47rem', fontSize: RFPercentage(1) },
                    ]}
                  >
                    {data.step3}
                  </Text>
                </>
              </Text>

              <Text style={[fonts.regular, styles.descriptionTwo]}>
                <Text style={styles.pointCustomerText}>{data.point5}</Text>
              </Text>
            </>
          )}
        </View>
      </View>
    );
  };

  const customerLastSection = (data) => {
    return (
      <View
        style={[
          styles.customerHeaderView,
          { marginTop: 10, paddingBottom: '12%' },
        ]}
      >
        <Text
          style={{
            flexDirection: 'row',
            marginTop: 20,
          }}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwoTitleText,
              {
                color: '#9295A5',
              },
            ]}
          >
            {data.title1}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwo,
              { width: '47rem', fontSize: RFPercentage(1) },
            ]}
          >
            {data.text1}
          </Text>
        </Text>

        <Text
          style={{
            flexDirection: 'row',
            marginTop: 10,
          }}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwoTitleText,
              {
                color: '#9295A5',
              },
            ]}
          >
            {data.title2}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwo,
              { fontSize: RFPercentage(1) },
            ]}
          >
            {data.text2}
          </Text>
        </Text>

        <Text
          style={{
            flexDirection: 'row',
            marginTop: 20,
          }}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwoTitleText,
              {
                color: '#9295A5',
              },
            ]}
          >
            {data.title3}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwo,
              { fontSize: RFPercentage(1) },
            ]}
          >
            {data.text3}
          </Text>
        </Text>
        <Text
          style={[
            fonts.regular,
            styles.descriptionTwo,
            { fontSize: RFPercentage(1) },
          ]}
        >
          {data.text3Sub}
        </Text>

        <Text
          style={{
            flexDirection: 'row',
            marginTop: 10,
          }}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwoTitleText,
              {
                color: '#9295A5',
              },
            ]}
          >
            {data.title4}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwo,
              { fontSize: RFPercentage(1) },
            ]}
          >
            {data.text4}
          </Text>
        </Text>

        <Text
          style={{
            flexDirection: 'row',
            marginTop: 10,
          }}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwoTitleText,
              {
                color: '#9295A5',
              },
            ]}
          >
            {data.title5}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwo,
              { fontSize: RFPercentage(1) },
            ]}
          >
            {data.text5}
          </Text>
        </Text>

        <Text
          style={{
            flexDirection: 'row',
            marginTop: 10,
          }}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwoTitleText,
              {
                color: '#9295A5',
              },
            ]}
          >
            {data.title6}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwo,
              { fontSize: RFPercentage(1) },
            ]}
          >
            {data.text6}
          </Text>
        </Text>

        <Text
          style={{
            flexDirection: 'row',
            marginTop: 10,
          }}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwoTitleText,
              {
                color: '#9295A5',
              },
            ]}
          >
            {data.title7}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwo,
              { fontSize: RFPercentage(1) },
            ]}
          ></Text>
        </Text>

        <Text
          style={{
            flexDirection: 'row',
            marginTop: 10,
          }}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwoTitleText,
              {
                color: '#9295A5',
              },
            ]}
          >
            {data.title8}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwo,
              { fontSize: RFPercentage(1) },
            ]}
          >
            {data.text8}
          </Text>
        </Text>

        <Text
          style={[
            fonts.regular,
            styles.descriptionTwo,
            { fontSize: RFPercentage(1) },
          ]}
        >
          {data.text8Sub}
        </Text>

        <Text
          style={{
            flexDirection: 'row',
            marginTop: 10,
          }}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwoTitleText,
              {
                color: '#9295A5',
              },
            ]}
          >
            {data.title9}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.descriptionTwo,
              { fontSize: RFPercentage(1) },
            ]}
          >
            {data.text9}
          </Text>
        </Text>
      </View>
    );
  };
  return (
   // removed seller store
    <View style={[{ height: '91.25%', width: '100%' }]}>
      <ScrollView style={{ marginBottom: '2%' }}>
        {customerHelpHeader(Data.TabZero)}
        {customerMiddle(Data.TabOne)}
        <CustomerHelpSingleSectionContent 
          data={Data.TabTwoTwo} 
          uploadInvoices={undefined} 
          uploadCustomers={undefined} 
        />
        {customerLastSection(Data.TabFour)}
      </ScrollView>
    </View>
  );
};

const styles = EStyleSheet.create({
  pointCustomerText: {
    position: 'relative',
    top: 2,
    fontSize: RFPercentage(1),
  },
  pointsCustomerView: {
    width: 4,
    height: 5,
    borderRadius: 20,
    backgroundColor: 'white',
    padding: 4,
  },
  customerHeaderView: {
    marginLeft: 20,
    marginTop: 25,
    fontWeight: 900,
  },
  descriptioHeader: {
    fontSize: RFPercentage(1.8),
    color: 'white',
    flexWrap: 'wrap',
  },
  descriptioHeaderMiddle: {
    fontSize: RFPercentage(2.3),
    color: 'white',
    flexWrap: 'wrap',
  },
  descriptionOne: {
    marginTop: 10,
    flexWrap: 'wrap',
    fontSize: RFPercentage(1),
    color: 'white',
  },
  descriptionTwo: {
    color: 'white',
    marginTop: 10,
    flexWrap: 'wrap',
    fontSize: RFPercentage(1.1),
  },
  descriptionTwoTitleText: {
    marginTop: 10,
    flexWrap: 'wrap',
    fontSize: RFPercentage(1),
  },
  numberStyle: {
    fontSize: RFPercentage(3.8),
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'left',
    opacity: 0.1,
    marginTop: '-1.4%',
  },
});

export default CustomerHelpSectionContent;
