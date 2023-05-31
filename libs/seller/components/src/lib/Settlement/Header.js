import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Popup from 'reactjs-popup';
import { useTheme } from 'react-native-paper';
import { DateRangePicker, DateRangePickerModal } from '../Invoices';
import { DateFilterPickerModal } from '../Payments/PaymentTransactionsList/DateFilter';
import { PaymentsDateFilterOption } from '../Payments';
import { SVGS } from '../Assets';
import { ThemeContext } from '@zonofi/shared';

const HeaderMain = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const themedefault = useTheme();
  const { colors, fonts, fontSize } = themedefault;
  const {
    getDateRangeString,
    getDateSelectedId,
    openDateRangePickerModal,
    pagination,
    setPagination,
    updateSettlementFilterInfo,
    date,
    setOpenDateRangePickerModal,
    isSearchOpen,
    setIsSearchOpen,
    setSearchText,
  } = props;

  const [text, setText] = useState('');
  const renderSearchBar = () => {
    return (
      <View style={styles.searchBarView}>
        <View style={styles.inputView}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Search by Payment Id, Settlement UTR"
            placeholderTextColor="#9295a5"
            // autoFocus
            style={[
              fontSize.p1,
              fonts.regular,
              {
                color: theme.text.primary,
                paddingVertical: 0,
                width: '21rem',
              },
            ]}
            onKeyPress={handleKeyPress}
          />

          <img
            src={SVGS.CloseIconSVG}
            alt=""
            onClick={() => setText('')}
            style={{
              color: '#9295a5',
            }}
            height="20px"
          />
        </View>
        <View style={styles.searchBarActionView}>
          <TouchableOpacity
            onPress={() => {
              setPagination({
                ...pagination,
                pageNo: 1,
              });
              setSearchText(text?.length > 2 ? text : '');
            }}
          >
            <Text style={[fontSize.semiBold, styles.searchBarGo]}>GO</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.searchBarTouchableCancel}
            onPress={() => {
              setPagination({
                ...pagination,
                pageNo: 1,
              });
              setText('');
              setSearchText('');
              setIsSearchOpen(false);
            }}
          >
            <Text style={[fontSize.semiBold, styles.searchBarCancelText]}>
              CANCEL
            </Text>{' '}
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const handleKeyPress = ({ nativeEvent: { key: keyValue } }) => {
    if (keyValue === 'Enter') {
      setPagination({
        ...pagination,
        pageNo: 1,
      });
      setSearchText(text?.length > 2 ? text : '');
    } else if (keyValue === 'Escape') {
      setPagination({
        ...pagination,
        pageNo: 1,
      });
      setText('');
      setSearchText('');
      setIsSearchOpen(false);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '93%',
        backgroundColor: theme.header.primary,
        paddingHorizontal: '1%',
      }}
    >
      {isSearchOpen && renderSearchBar()}
      {!isSearchOpen && (
        <>
          <TouchableOpacity
            style={styles.searchIconTouchable}
            onPress={() => {
              setIsSearchOpen(true);
            }}
          >
            <View
              style={[
                styles.searchIconView,
                {
                  backgroundColor: theme.highlight.primary,
                },
              ]}
            >
              <img src={SVGS.SearchIcon} alt="" height="16px" />
            </View>
          </TouchableOpacity>
          <Popup
            trigger={
              <View
                style={{
                  height: '56%',
                  width:
                    date?.type === PaymentsDateFilterOption.Date_Range
                      ? '37%'
                      : '25%',
                  borderWidth: 1,
                  borderColor: '#25262E',
                  borderRadius: 6,
                  opacity: 1,
                  marginTop: '0.5%',
                }}
              >
                {date?.type === PaymentsDateFilterOption.Date_Range ? (
                  <DateRangePicker
                    placeholder={getDateRangeString()}
                    selectedId={PaymentsDateFilterOption.Date_Range}
                  />
                ) : (
                  <DateRangePicker
                    placeholder={date?.type}
                    selectedId={date?.type}
                  />
                )}
              </View>
            }
          >
            <DateFilterPickerModal
              getDateSelectedId={(dateSelectedId) => {
                getDateSelectedId(dateSelectedId);
              }}
              selectedId={date?.type}
            />
          </Popup>

          {openDateRangePickerModal && (
            <DateRangePickerModal
              openDialog={true}
              route="customerLedger"
              closeDialog={() => setOpenDateRangePickerModal(false)}
              getRangeDates={(fromDate, toDate) => {
                if (fromDate && toDate) {
                  let obj = {
                    startDate: fromDate,
                    endDate: toDate,
                    type: 'Date Range',
                  };
                  setPagination({ ...pagination, pageNo: 1 });
                  updateSettlementFilterInfo(fromDate, toDate, 'Date Range');
                }
              }}
            />
          )}
        </>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  searchIconTouchable: {
    width: '10%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBarView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '5%',
    borderRadius:'4px',
  },
  searchBarActionView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  searchBarGo: {
    color: '#a1a3b4',
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
  searchBarTouchableCancel: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBarCancelText: {
    color: '#a1a3b4',
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
  inputView: {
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
});

export default HeaderMain;
