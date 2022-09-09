import React from 'react';
import { Text, View, ScrollView, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
//todo
import { MaterialIcons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import LedgerDetailsListView from './LedgerDetailsListView';
import LedgerDetailsChartView from './LedgerDetailsChartView';
import moment from 'moment';

const MonthlyTab = (props) => {
  const {
    isListView,
    isSearchOpen,
    balanceData,
    endDate,
    startDate,
    tabIndex,
  } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  let date = `${moment(startDate).format('MMM DD')} -${moment(endDate).format(
    'MMM DD'
  )}`;

  let isOpeningBalancePostive = Math.sign(balanceData?.openingBalance) !== -1;
  let isClosingBalance = Math.sign(balanceData?.closingBalance) !== -1;

  return (
    <View>
      {!isSearchOpen && (
        <View style={styles.topBox}>
          <View style={styles.topBoxInnerView}>
            <Text style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}>
              Opening Balance
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[
                  fonts.regular,
                  {
                    color: isOpeningBalancePostive ? '#1ec17f' : '#e85b49',
                    fontSize: 8,
                    marginTop: 4,
                  },
                ]}
              >
                ₹
              </Text>
              <Text
                style={[
                  fontSize.p3,
                  fonts.regular,
                  {
                    color: isOpeningBalancePostive ? '#1ec17f' : '#e85b49',
                  },
                ]}
              >
                {(balanceData?.openingBalance ?? 0)
                  ?.toFixed(2)
                  .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
              </Text>
              <Text
                style={[
                  fonts.regular,
                  {
                    color: isOpeningBalancePostive ? '#1ec17f' : '#e85b49',
                    fontSize: 8,
                    marginTop: 4,
                  },
                ]}
              >
                Cr
              </Text>
            </View>
          </View>
          <View
            style={{ height: 30, backgroundColor: '#2d2f38', width: 1.5 }}
          />
          <View style={styles.topBoxInnerView}>
            <Text style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}>
              {!isClosingBalance ? 'To Pay' : 'To Receive'}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[
                  fonts.regular,
                  {
                    color: isClosingBalance ? '#1ec17f' : '#e85b49',
                    fontSize: 8,
                    marginTop: 4,
                  },
                ]}
              >
                ₹
              </Text>
              <Text
                style={[
                  fontSize.p3,
                  fonts.regular,
                  { color: isClosingBalance ? '#1ec17f' : '#e85b49' },
                ]}
              >
                {Math.abs(balanceData?.closingBalance ?? 0)
                  .toFixed(2)
                  .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
              </Text>
              <Text
                style={[
                  fonts.regular,
                  {
                    color: isClosingBalance ? '#1ec17f' : '#e85b49',
                    fontSize: 8,
                    marginTop: 4,
                  },
                ]}
              >
                Dr
              </Text>
            </View>
          </View>
        </View>
      )}
      {/* {filterData.length > 0 && !isSearchOpen && (
        <ScrollView
          horizontal
          style={{maxHeight: 40, marginTop: -6, marginBottom: 10}}
          contentContainerStyle={{
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {filterData?.map((item, index) => {
            return (
              <TouchableOpacity
                style={styles.item}
                key={index}
                onPress={() => {
                  onFilterSelection(item);
                }}>
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p0,
                    {color: '#a1a3b4', paddingRight: 10},
                  ]}>
                  {item}
                </Text>
                <MaterialIcons name="close" size={20} color="#34353e" />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )} */}
      <View style={[styles.dividerLine]} />
      <View style={{ flexDirection: 'row', padding: 15 }}>
        <View style={{ width: '35%' }}>
          <Text style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}>
            {date}
          </Text>
          <Text style={[fontSize.p1, fonts.regular, { color: colors.white }]}>
            {isListView ? 'Details' : 'Summary'}
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ minWidth: 90 }}>
            <Text
              style={[
                fontSize.p0,
                fonts.regular,
                { color: '#a1a3b4', textAlign: 'center' },
              ]}
            >
              Credited
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  {
                    color: '#1ec17f',
                    fontSize: 8,
                    marginTop: -8,
                    textAlign: 'center',
                  },
                ]}
              >
                ₹
              </Text>
              <Text
                style={[
                  fonts.regular,
                  { color: '#1ec17f', fontSize: 15, textAlign: 'center' },
                ]}
              >
                {(balanceData?.creditAmount ?? 0)
                  .toFixed(2)
                  .toString()
                  .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
              </Text>
            </View>
          </View>
          <View style={{ paddingLeft: 25 }}>
            <Text
              style={[
                fontSize.p0,
                fonts.regular,
                { color: '#a1a3b4', textAlign: 'center' },
              ]}
            >
              Debited
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[
                  fonts.regular,
                  { color: '#e85b49', fontSize: 8, marginTop: 2 },
                ]}
              >
                ₹
              </Text>
              <Text style={[fonts.regular, { color: '#e85b49', fontSize: 15 }]}>
                {(balanceData?.debitAmount ?? 0)
                  .toFixed(2)
                  .toString()
                  .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
              </Text>
            </View>
          </View>
        </View>
      </View>
      {/* <LinearGradient
        colors={['#21222b', '#000000']}
        start={{y: 0.0, x: 0.0}}
        end={{y: 0.5, x: 0.0}}
        style={{flex: 1}}>
        {isListView ? (
          <LedgerDetailsListView
            ledgerItems={ledgerItems}
            onPagination={onPagination}
            onOpenExpandView={onOpenExpandView}
            isLoading={isLoading}
            HEADER_MAX_HEIGHT={HEADER_MAX_HEIGHT}
          />
        ) : (
          <LedgerDetailsChartView summaryData={summaryData} />
        )}
      </LinearGradient> */}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    backgroundColor: '#020203',
    flex: 0.38,
    // paddingHorizontal: '15rem',
  },
  topBox: {
    backgroundColor: '#21222b',
    marginVertical: '20rem',
    marginHorizontal: '15rem',
    borderRadius: '4rem',
    flexDirection: 'row',
    paddingVertical: '12rem',
    alignItems: 'center',
  },
  topBoxInnerView: {
    width: '48%',
    alignItems: 'center',
  },
  dividerLine: {
    backgroundColor: '#1f2023',
    height: 0.8,
  },
  item: {
    backgroundColor: '#1a1b23',
    height: '34rem',
    borderRadius: '17rem',
    paddingVertical: '8rem',
    paddingHorizontal: '10rem',
    margin: '12rem',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export default MonthlyTab;
