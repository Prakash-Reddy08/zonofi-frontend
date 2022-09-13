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
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
//todo
import { Ionicons, Feather, Entypo } from '@expo/vector-icons';
import moment from 'moment';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle, AnalyticsService } from '@zonofi/seller-helpers';
import Calendar from './Calender.web';
import RenderFilterOption from './RenderFilterOption';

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
  let isNextPageDisable = Math.ceil(totalRecords / pageSize);
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  let date = `${moment(startDate).format('MMM DD')} -${moment(endDate).format(
    'MMM DD'
  )}`;
  let isOpeningBalancePostive = Math.sign(balanceData?.openingBalance) !== -1;
  let isClosingBalance = Math.sign(balanceData?.closingBalance) !== -1;

  console.log('linkedWorkSpaceData', linkedWorkSpaceData);
  const onSearchCancel = () => {
    setIsSearchOpen(false);
    setText('');
    resetSearch();
  };

  const handleKeyDown = (e) => {
    console.log('handleKeyDown', e.nativeEvent);

    if (e.nativeEvent.key === 'Enter') {
      setSearchText(text);
    }
  };

  return (
    <View style={{ marginTop: 14 }}>
      <View
        style={{
          backgroundColor: '#21222b',
          flexDirection: 'row',
          alignItems: 'center',
          borderLeftWidth: 1,
          borderLeftColor: '#34353e',
          justifyContent: 'space-between',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Pressable onPress={goBack}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={theme.colors.white}
              size={32}
              style={styles.backIconStyle}
            />
          </Pressable>
          <CustomAvatar
            style={[styles.imageStyle]}
            userName={linkedWorkSpaceData?.spaceName ?? customerName}
            source={linkedWorkSpaceData?.profilePic}
            title={imageTitle(
              linkedWorkSpaceData?.spaceName ?? customerName,
              1
            )}
          />
          <Text
            style={[
              theme.fonts.regular,
              theme.fontSize.h4,
              styles.marginLeftStyles,
              { color: theme.colors.white },
            ]}
          >
            {linkedWorkSpaceData?.spaceName ?? customerName}
          </Text>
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
                  <Pressable
                    onPress={() => {
                      handleCSV();
                      AnalyticsService.logEvent({
                        category: 'Ledgers',
                        action: 'ledger_download_clicked',
                      });
                    }}
                  >
                    <Icon
                      type="feather"
                      name="download"
                      size={18}
                      color={'#9295a5'}
                      // style={{marginEnd: 5}}
                      // style={styles.iconStyle}
                    />
                  </Pressable>
                </View>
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
              <Text style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}>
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
              <Text style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}>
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
              <Text style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}>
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
              <Text style={[fontSize.p0, fonts.regular, { color: '#a1a3b4' }]}>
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
            <Calendar
              startDate={startDate}
              endDate={endDate}
              setStartDate={onStartDateChange}
              setEndDate={onEndDateChange}
            />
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
    marginLeft: '5rem',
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
});
