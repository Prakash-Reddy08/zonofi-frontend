import React, { useState } from 'react';
import {
  Text,
  View,
  Animated,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { Data } from './data';
import InvoiceHelpSingleSectionContent from './InvoiceHelpSingleSectionComponent';

const InvoiceHelpSectionContent = () => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const [tabIndex, setTabIndex] = useState(0);

  return (
    <View style={[{ height: '91.25%', width: '100%' }]}>
      <Animated.View>
        <View style={styles.animatedMainView}>
          <View style={styles.tabView}>
            <TouchableOpacity
              onPress={() => {
                setTabIndex(0);
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  tabIndex === 0 && fonts.bold,
                  tabIndex === 0 ? styles.selectedTab : styles.tab,
                ]}
              >
                {Data.TabZero.header}
              </Text>
              {tabIndex === 0 && <View style={styles.selectedTabHighlighter} />}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setTabIndex(1);
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  tabIndex === 1 && fonts.bold,
                  tabIndex === 1 ? styles.selectedTab : styles.tab,
                  styles.paddingLeftTwenty,
                ]}
              >
                Downloadable CSV file
              </Text>
              {tabIndex === 1 && (
                <View
                  style={[
                    styles.selectedTabHighlighter,
                    styles.marginLeftTwenty,
                  ]}
                />
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setTabIndex(2);
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  tabIndex === 2 && fonts.bold,
                  tabIndex === 2 ? styles.selectedTab : styles.tab,
                  styles.paddingLeftTwenty,
                ]}
              >
                Tally Integration
              </Text>
              {tabIndex === 2 && (
                <View
                  style={[
                    styles.selectedTabHighlighter,
                    styles.marginLeftTwenty,
                  ]}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
        <View style={[styles.DividerLine]} />
      </Animated.View>

      {tabIndex === 0 && (
        <ScrollView style={{ marginBottom: '2%' }}>
          {/* removed seller store */}
          <InvoiceHelpSingleSectionContent data={Data.TabZero} uploadInvoices={undefined} />
          <InvoiceHelpSingleSectionContent data={Data.TabOne} uploadInvoices={undefined} />
          <View style={{ marginHorizontal: 20, marginTop: 30 }}>
            <Text
              style={[
                fonts.bold,
                styles.whiteColor,
                { fontSize: RFPercentage(1.4) },
              ]}
            >
              {'2. Import Invoices'}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '70%',
              }}
            >
              <InvoiceHelpSingleSectionContent
                data={Data.TabTwoOne}
                isMiddleOne uploadInvoices={undefined}              />
              <Text
                style={[
                  fonts.bold,
                  styles.whiteColor,
                  { fontSize: RFPercentage(1.4), marginTop: '5%' },
                ]}
              >
                {'OR'}
              </Text>
              <InvoiceHelpSingleSectionContent
                data={Data.TabTwoTwo}
                isMiddleOne uploadInvoices={undefined}              />
            </View>
          </View>
          <InvoiceHelpSingleSectionContent data={Data.TabThree} uploadInvoices={undefined} />
          <InvoiceHelpSingleSectionContent data={Data.TabFour} uploadInvoices={undefined} />
        </ScrollView>
      )}
      {tabIndex === 1 && (
        <View style={{ height: '100%' }}>
          <InvoiceHelpSingleSectionContent data={Data.TabOne} uploadInvoices={undefined} />
        </View>
      )}
      {tabIndex === 2 && (
        <View style={{ height: '100%' }}>
          <InvoiceHelpSingleSectionContent data={Data.TabTwoTwo} uploadInvoices={undefined} />
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  flexOne: {
    flex: 1,
  },
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 0,
    height: '10%',
  },
  tab: {
    color: '#FFFFFF',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTab: {
    color: '#FFFFFF',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTabHighlighter: {
    height: 3,
    backgroundColor: '#50C9FF',
    borderRadius: 3,
  },
  dividerLine: {
    marginLeft: '8rem',
    height: '1rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '15rem',
  },
  paddingLeftTwenty: {
    paddingLeft: 20,
  },
  marginLeftTwenty: {
    marginLeft: 20,
  },
  whiteColor: {
    color: '#FFFFFF',
  },
  flexDirectionRow: {
    flexDirection: 'row',
  },
});

export default InvoiceHelpSectionContent;
