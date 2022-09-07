import React, { useState } from 'react';
import { View, TouchableOpacity, TextInput, Pressable } from 'react-native';
import moreVertIcon from '../../../Assets/moreVertIcon.svg';
import InvoiceDoc from '../../../Assets/invoice_doc.svg';
import { STRINGS } from '../strings';
import searchIcon from '../../../Assets/searchIcon.svg';
import DateRangePicker from '../../../Features/Invoices/DateRangePicker/DateRangePicker';
import RenderFilterOption from './RenderFilterOption';
import { useTheme } from 'react-native-paper';
import { Entypo } from '@expo/vector-icons';
import EStyleSheet from 'react-native-extended-stylesheet';
import Popup from 'reactjs-popup';
import DateFilterPickerModal from './DateFilter/DateFilterPickerModal';
import { PaymentsDateFilterOption } from '../types/enums';
import { Colors } from '../colors';
import { Button, Text } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { PaymentsMoreOptionArray1 } from '../helpers';
import { RFPercentage } from 'react-native-responsive-fontsize';
import FileDownload from '../../../Common/Components/Icons/FileDownload';

interface PaymentsHeaderProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
  dateRange: string;
  setShowCustomersModal: (value: React.SetStateAction<boolean>) => void;
  selectedFilter: any;
  setSelectedFilter: (value: React.SetStateAction<any>) => void;
  setSearchText: (value: React.SetStateAction<string>) => void;
  setPageNo: (value: React.SetStateAction<number>) => void;
  downloadPaymentCSVFile: () => void;
}

const PaymentsTransactionsHeader: React.FC<PaymentsHeaderProps> = ({
  getDateSelectedId,
  selectedId,
  dateRange,
  setShowCustomersModal,
  selectedFilter,
  setSelectedFilter,
  setSearchText,
  downloadPaymentCSVFile,
  setPageNo,
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [text, setText] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openSwitchOptions, setOpenSwitchOptions] = useState(false);
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;

  const filterData = [
    { name: 'Success', type: 'Success' },
    { name: 'Pending', type: 'Pending' },
    { name: 'Failed', type: 'Failed' },
    { name: 'Cancelled', type: 'Cancelled' },
  ];

  const onFilterSelection = (item) => {
    let oldSelectedFilter = new Map(selectedFilter);
    if (oldSelectedFilter.get(`${item.type}`)) {
      oldSelectedFilter.delete(`${item.type}`);
    } else {
      oldSelectedFilter.set(`${item.type}`, item.name);
    }
    setPageNo(1);
    setSelectedFilter(oldSelectedFilter);
  };

  const handleKeyPress = ({ nativeEvent: { key: keyValue } }) => {
    if (keyValue === 'Enter') {
      setPageNo(1);
      setSearchText(text?.length > 2 ? text : '');
    } else if (keyValue === 'Escape') {
      setPageNo(1);
      setText('');
      setSearchText('');
      setIsSearchOpen(false);
    }
  };

  const navigation = useNavigation();

  const renderSearchBar = () => {
    return (
      <View style={styles.searchBarView}>
        <View style={styles.inputView}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Search by Payment Id, Customer Name"
            placeholderTextColor="#9295a5"
            autoFocus
            style={[
              fontSize.p1,
              fonts.regular,
              {
                color: colors.white,
                paddingVertical: 0,
                width: '21rem',
              },
            ]}
            onKeyPress={handleKeyPress}
          />
          <Entypo
            onPress={() => setText('')}
            name="cross"
            color="#9295a5"
            size={20}
          />
        </View>
        <View style={styles.searchBarActionView}>
          <TouchableOpacity
            onPress={() => {
              setPageNo(1);
              setSearchText(text?.length > 2 ? text : '');
            }}
          >
            <Text style={[fontSize.semiBold, styles.searchBarGo]}>GO</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.searchBarTouchableCancel}
            onPress={() => {
              setPageNo(1);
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

  return (
    <View style={styles.mainView}>
      {/* <View style={styles.leftView}>
        <img src={InvoiceDoc} />
        <Text style={styles.headerLeftText}>{STRINGS.Payments}</Text>
      </View> */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-end',
          height: '100%',
          width: '100%',
          marginRight:
            selectedId === PaymentsDateFilterOption.Date_Range ? '3%' : '-1%',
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
              <View style={styles.searchIconView}>
                <img src={searchIcon} />
              </View>
            </TouchableOpacity>
            <RenderFilterOption
              filterData={filterData}
              selectedFilter={selectedFilter}
              onFilterSelection={onFilterSelection}
              setIsFilterOpen={setIsFilterOpen}
            />
            <Popup
              trigger={
                <View
                  style={{
                    height: '56%',
                    width:
                      selectedId === PaymentsDateFilterOption.Date_Range
                        ? '38%'
                        : '25%',
                    marginRight: '1%',
                  }}
                >
                  {selectedId === PaymentsDateFilterOption.Date_Range ? (
                    <DateRangePicker
                      placeholder={dateRange}
                      selectedId={PaymentsDateFilterOption.Date_Range}
                    />
                  ) : (
                    <DateRangePicker
                      placeholder={selectedId}
                      selectedId={selectedId}
                    />
                  )}
                </View>
              }
            >
              <DateFilterPickerModal
                getDateSelectedId={(dateSelectedId) => {
                  getDateSelectedId(dateSelectedId);
                }}
                selectedId={selectedId}
              />
            </Popup>
            {/* <Pressable
              style={styles.recordPaymentPresseble}
              onPress={() => {
                setShowCustomersModal(true);
              }}>
              <LinearGradient
                colors={['#50C9FF', '#007AB2']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                style={styles.recordPaymentLinearGradient}>
                <Button
                  uppercase={false}
                  style={[styles.buttonStyle]}
                  onPress={() => {
                    setShowCustomersModal(true);
                  }}>
                  <Text style={styles.recordPaymentText}>Record Payment</Text>
                </Button>
              </LinearGradient>
            </Pressable> */}
            {/* <Popup
              position={'bottom right'}
              open={openSwitchOptions}
              onClose={() => setOpenSwitchOptions(false)}
              trigger={
                <Pressable onPress={() => setOpenSwitchOptions(true)}>
                  <View>
                    <img
                      src={moreVertIcon}
                      style={{
                        width: '10%',
                        height: '55%',
                        marginLeft: '0.5rem',
                        marginRight: '1.2rem',
                      }}
                    />
                  </View>
                </Pressable>
              }>
              <View style={styles.moreOptionsView}>
                <Text style={styles.moreOptionLabel}>
                  {STRINGS.MORE_OPTIONS}
                </Text>

                {PaymentsMoreOptionArray1.map((value) => {
                  return (
                    <TouchableOpacity
                      style={styles.moreOptionTouchable}
                      onPress={() => {
                        setOpenSwitchOptions(false);
                        value.text === 'Switch to Invoices'
                          ? navigation.navigate('invoices')
                          : value.text === 'Help'
                          ? navigation.navigate('invoiceHelp')
                          : value.action();
                        setOpenSwitchOptions(false);
                      }}>
                      <View>{value.icon}</View>

                      <Text style={styles.moreOptionText}>{value.text}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </Popup> */}
          </>
        )}
        <TouchableOpacity
          style={styles.downloadIconTouchable}
          onPress={() => downloadPaymentCSVFile()}
        >
          <View style={styles.searchIconView}>
            <FileDownload color={'#9295A5'} height="23" width="23" />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  mainView: {
    flexDirection: 'row',
    backgroundColor: Colors.zonoPrimaryDark,
    justifyContent: 'flex-end',
    alignItems: 'center',
    //height: '8.75%',
    width: '55%',
  },
  leftView: { flexDirection: 'row', padding: 20, alignItems: 'center' },
  headerLeftText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.55),
    color: Colors.zonoWhite,
    marginLeft: 15,
  },
  rightView: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '35%',
  },
  rightViewMarginRightDateRange: {
    marginRight: '3%',
  },
  rightViewMarginRight: {
    marginRight: '-1%',
  },
  searchIconTouchable: {
    width: '10%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  downloadIconTouchable: {
    width: '10%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '1%',
  },
  searchIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    backgroundColor: '#34353e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateRangePickerView: {
    height: '56%',
  },
  dateRangePickerViewDateRange: {
    width: '58%',
  },
  dateRangePickerViewDateOther: {
    width: '30%',
  },
  recordPaymentPresseble: {
    width: '35%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '1%',
  },
  recordPaymentLinearGradient: {
    marginLeft: '2%',
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '55%',
    alignItems: 'center',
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
  buttonStyle: {
    borderRadius: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  recordPaymentText: {
    fontSize: RFPercentage(1),
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  moreVertIcon: {
    width: '10%',
    height: '55%',
    marginLeft: '0.5rem',
    marginRight: '1.2rem',
  },
  moreOptionsView: {
    flex: 1,
    flexDirection: 'column',
    height: 120,
    width: 190,
    backgroundColor: Colors.zonoMidnightSkyBackground,
    padding: 12,
    borderRadius: 10,
  },
  moreOptionLabel: {
    fontFamily: 'Fira Sans',
    fontSize: 10,
    color: Colors.zonoDarkGrey,
    marginBottom: 15,
  },
  moreOptionTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  moreOptionText: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    color: Colors.zonoWhite,
  },
  searchBarView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '5%',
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
});

export default PaymentsTransactionsHeader;
