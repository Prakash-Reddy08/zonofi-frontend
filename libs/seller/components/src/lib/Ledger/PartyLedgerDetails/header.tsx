import React, { useState } from 'react';
import {
  View,
  Pressable,
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import Popup from 'reactjs-popup';
import { AnalyticsService } from '@zonofi/seller-helpers';
import Calendar from './Calender.web';
import RenderFilterOption from './RenderFilterOption';
import { PrincipalHeader } from '../../PrincipalHeader';

export default (props) => {
  const {
    goBack,
    linkedWorkSpaceData,
    startDate,
    endDate,
    onStartDateChange,
    onEndDateChange,
    onNextPage,
    onPreviousPage,
    isSearchOpen,
    setIsSearchOpen,
    setSearchText,
    filterData,
    setSelectedFilter,
    selectedFilter,
    onFilterSelection,
    isFilterOpen,
    setIsFilterOpen,
    handleCSV,
    handlePDF,
    isDownload,
    startRecord,
    endRecord,
    totalRecords,
    pageNo,
    pageSize,
    customerName,
    balanceData,
    isShowTransaction,
    resetSearch,
  } = props;
  const [text, setText] = useState('');
  const isNextPageDisable = Math.ceil(totalRecords / pageSize);
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const date = `${moment(startDate).format('MMM DD')} -${moment(endDate).format(
    'MMM DD'
  )}`;
  const isOpeningBalancePostive = Math.sign(balanceData?.openingBalance) !== -1;
  const isClosingBalance = Math.sign(balanceData?.closingBalance) !== -1;

  // console.log('linkedWorkSpaceData', linkedWorkSpaceData);
  const onSearchCancel = () => {
    setIsSearchOpen(false);
    setText('');
    resetSearch();
  };

  const handleKeyDown = (e) => {
    // console.log('handleKeyDown', e.nativeEvent);

    if (e.nativeEvent.key === 'Enter') {
      setSearchText(text);
    }
  };

  const downloadButton = (text, download) => {
    return (
      <TouchableOpacity
        onPress={() => download()}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 8,
        }}
      >
        <Text
          style={[
            fonts.semiBold,
            fontSize.p1,
            ,
            {
              color: '#fff',
            },
          ]}
        >
          {text}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <View
        style={{
          zIndex: 999,
          height: 73,
          padding: 5,
          backgroundColor: '#2D2F39',
        }}
      >
        <PrincipalHeader PrincipalTabSearch="" />
      </View>
      <View
        style={{
          backgroundColor: '#21222b',
          borderLeftWidth: 1,
          borderLeftColor: '#34353e',
        }}
      >
        <View
          style={{
            backgroundColor: '#21222b',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '1%',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* <Pressable onPress={goBack}>
            <Ionicons
              name="chevron-back"
              color={theme.colors.white}
              size={32}
              style={styles.backIconStyle}
            />
          </Pressable> */}

            <View style={{ paddingLeft: 20 }}>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  { color: '#a1a3b4', lineHeight: 16 },
                ]}
              >
                {date}
              </Text>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p2,
                  { color: colors.white, lineHeight: 26 },
                ]}
              >
                Transaction Details
              </Text>
            </View>
          </View>
          {!isSearchOpen ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {!isFilterOpen && (
                <View
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 4,
                    backgroundColor: '#34353e',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 10,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      setIsSearchOpen(true);
                      AnalyticsService.logEvent({
                        category: 'Ledger',
                        action: 'ledger_search_opened',
                      });
                    }}
                  >
                    <Icon
                      type="feather"
                      name="search"
                      size={18}
                      color="#9295a5"
                    />
                  </TouchableOpacity>
                </View>
              )}
              <RenderFilterOption
                filterData={filterData}
                selectedFilter={selectedFilter}
                onFilterSelection={onFilterSelection}
                setIsFilterOpen={setIsFilterOpen}
              />
              {isFilterOpen && (
                <TouchableOpacity
                  style={{ marginRight: 10 }}
                  onPress={() => {
                    setSelectedFilter(new Map());
                    setIsFilterOpen(false);
                  }}
                >
                  <Icon
                    type="ionicon"
                    name="ios-close"
                    size={28}
                    color="#9295a5"
                  />
                </TouchableOpacity>
              )}
              {isDownload && !isFilterOpen ? (
                <ActivityIndicator
                  size="large"
                  color="#fff"
                  style={styles.loadingStyle}
                />
              ) : (
                !isFilterOpen && (
                  <Popup
                    position={'bottom right'}
                    trigger={
                      <View style={styles.downloadButtonView}>
                        <Icon
                          type="feather"
                          name="download"
                          size={18}
                          color={'#9295a5'}
                          // style={{marginEnd: 5}}
                          // style={styles.iconStyle}
                        />
                      </View>
                    }
                  >
                    <View style={styles.popOverView}>
                      <Text style={[fonts.regular, styles.popOverTitle]}>
                        MORE OPTIONS
                      </Text>
                      {downloadButton('Download as PDF', handlePDF)}
                      {downloadButton('Download as CSV', handleCSV)}
                    </View>
                  </Popup>
                )
              )}
            </View>
          ) : (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 20,
              }}
            >
              <View style={styles.inputView}>
                <TextInput
                  value={text}
                  onChangeText={setText}
                  placeholder="Search ledger…"
                  placeholderTextColor="#9295a5"
                  autoFocus
                  // returnKeyType="search"
                  style={[
                    fontSize.p1,
                    fonts.regular,
                    { color: colors.white, paddingVertical: 0 },
                  ]}
                  onKeyPress={handleKeyDown}
                />
                <Icon
                  type="entypo"
                  onPress={() => setText('')}
                  name="cross"
                  color="#9295a5"
                  size={20}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignSelf: 'center',
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    setSearchText(text);
                    AnalyticsService.logEvent({
                      category: 'Ledger',
                      action: 'ledger_search_go_clicked',
                    });
                  }}
                >
                  <Text
                    style={[
                      fontSize.semiBold,
                      {
                        color: '#a1a3b4',
                        fontSize: 12,
                        letterSpacing: 1.2,
                        paddingRight: 10,
                      },
                    ]}
                  >
                    GO
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => {
                    onSearchCancel();
                  }}
                >
                  <Text
                    style={[
                      fontSize.semiBold,
                      {
                        color: '#a1a3b4',
                        fontSize: 12,
                        letterSpacing: 1.2,
                        paddingRight: 10,
                      },
                    ]}
                  >
                    CANCEL
                  </Text>{' '}
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
        <View
          style={{
            backgroundColor: '#21222b',
            flexDirection: 'row',
            alignItems: 'center',
            borderLeftWidth: 1,
            borderLeftColor: '#34353e',
          }}
        >
          {!isShowTransaction && (
            <View style={styles.topContainer}>
              <View style={styles.childView}>
                <Text
                  style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}
                >
                  Opening Balance
                </Text>
                <Text
                  style={[
                    fontSize.p3,
                    fonts.regular,
                    {
                      color: isOpeningBalancePostive ? '#1ec17f' : '#e85b49',
                      lineHeight: 24,
                    },
                  ]}
                >
                  ₹
                  {(balanceData?.openingBalance ?? 0)
                    .toFixed(2)
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
                </Text>
                <View style={styles.dividerLine} />
              </View>
              <View style={styles.childView}>
                <Text
                  style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}
                >
                  Credited
                </Text>
                <Text
                  style={[
                    fontSize.p3,
                    fonts.regular,
                    { color: '#1ec17f', lineHeight: 24 },
                  ]}
                >
                  ₹
                  {(balanceData?.creditAmount ?? 0)
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
                </Text>
                <View style={styles.dividerLine} />
              </View>
              <View style={styles.childView}>
                <Text
                  style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}
                >
                  Debited
                </Text>
                <Text
                  style={[
                    fontSize.p3,
                    fonts.regular,
                    { color: '#e85b49', lineHeight: 24 },
                  ]}
                >
                  ₹
                  {(balanceData?.debitAmount ?? 0)
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
                </Text>
                <View style={styles.dividerLine} />
              </View>
              <View style={styles.childView}>
                <Text
                  style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}
                >
                  {!isClosingBalance ? 'To Pay' : 'To Receive'}
                </Text>
                <Text
                  style={[
                    fontSize.p3,
                    fonts.regular,
                    {
                      color: isClosingBalance ? '#1ec17f' : '#e85b49',
                      lineHeight: 24,
                    },
                  ]}
                >
                  ₹
                  {Math.abs(balanceData?.closingBalance ?? 0)
                    .toFixed(2)
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
                </Text>
              </View>
            </View>
          )}
          <View
            style={{
              flex: 0.5,
              alignItems: 'flex-end',
              justifyContent: 'flex-end',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {startDate && endDate && (
                <Calendar
                  startDate={startDate}
                  endDate={endDate}
                  setStartDate={onStartDateChange}
                  setEndDate={onEndDateChange}
                />
              )}
              <View
                style={{
                  paddingLeft: 15,
                  flexDirection: 'row',
                  alignItems: 'center',
                  // marginTop: 5,
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    { color: colors.white, paddingRight: 4 },
                  ]}
                >
                  {startRecord}-{endRecord} of {totalRecords}
                  {/* {`${startRecord}-${endRecord} of ${totalInvoices}`} */}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    if (pageNo > 1) {
                      onPreviousPage();
                    }
                  }}
                >
                  <Icon
                    type="entypo"
                    name="chevron-left"
                    size={24}
                    color={pageNo > 1 ? '#9295a5' : '#34353e'}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    if (pageNo < isNextPageDisable) {
                      onNextPage();
                    }
                  }}
                >
                  <Icon
                    type="entypo"
                    name="chevron-right"
                    size={24}
                    color={pageNo < isNextPageDisable ? '#9295a5' : '#34353e'}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

const styles = EStyleSheet.create({
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '6rem',
  },
  imageStyle: {
    width: '40rem',
    height: '40rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '20rem',
    marginLeft: '18rem',
  },
  marginLeftStyles: {
    marginLeft: '10rem',
  },
  iconStyle: {
    paddingHorizontal: '10rem',
  },
  shareIconStyle: {
    paddingRight: '10rem',
    paddingLeft: '8rem',
  },
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginRight: '10rem',
  },
  circleView: {
    width: '32rem',
    height: '32rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '16rem',
  },
  crossIcon: {
    width: '32rem',
    height: '32rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '16rem',
    marginLeft: '10rem',
    marginRight: '10rem',
  },
  loadingStyle: {
    marginLeft: '9rem',
    marginRight: '6rem',
  },
  topView: {
    // position: 'absolute',
    // top: '25rem',
    // right: '15rem',
    marginRight: '15rem',
    backgroundColor: '#1a1b23',
    width: '100rem',
    height: '36rem',
    borderRadius: '4rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconView: {
    width: '46rem',
    height: '30rem',
    marginHorizontal: '2rem',
    borderRadius: '4rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputView: {
    // height: 40,
    width: '30vw',
    borderColor: '#292933', // #34353e
    borderWidth: 3,
    borderRadius: 6,
    color: '#fff',
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: '1vw',
  },
  topContainer: {
    marginVertical: 20,
    marginHorizontal: 25,
    backgroundColor: '#21222b',
    borderRadius: 6,
    border: '2px solid #3a3c46',
    flexDirection: 'row',
    // flex: 1,
    paddingVertical: 5,
    width: '520rem',
    flex: 0.5,
  },
  childView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dividerLine: {
    position: 'absolute',
    right: 0,
    width: 2,
    height: 30,
    backgroundColor: '#3a3c46',
  },
  popOverView: {
    backgroundColor: '#34353e',
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    borderRadius: 4,
    width: 188,
    right: -5,
  },
  popOverTitle: {
    color: '#9295a5',
    marginTop: 15,
    marginBottom: 10,
    letterSpacing: 1,
    fontSize: 10,
  },
  downloadButtonView: {
    width: 34,
    height: 34,
    borderRadius: 4,
    backgroundColor: '#34353e',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
});
