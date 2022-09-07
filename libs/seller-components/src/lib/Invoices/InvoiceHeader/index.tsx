import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import MoreVertIcon from '../../../Common/Components/Icons/MoreVertIcon';
import InvoiceDoc from '../../../Assets/invoice_doc.svg';
import { STRINGS } from '../strings';
import DateRangePicker from '../DateRangePicker';
import { Colors } from '../colors';
import DateFilterPickerModal from '../DateFilterPickerModal';
import { InvoicesMoreOptionArray1 } from '../helpers';
import Popup from 'reactjs-popup';
import { InvoicesDateFilterOption, InvoicesMoreOptions } from '../types/enum';
import UploadProgressBar from '../UploadProgressBar';
import { useNavigation } from '@react-navigation/native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { InvoiceFilter } from 'Common/Components/InvoiceFilter/InvoiceFilter';
import EStyleSheet from 'react-native-extended-stylesheet';

interface InvoiceHeaderProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
  dateRange: string;
  latestInvoice: any;
  setShowUploadInvoicesModal: any;
  setSelectedFilters: any;
  workspaceId: string;
  appliedFilters: any;
  smsState: any;
  sendSMS: any;
}

const InvoiceHeader: React.FC<InvoiceHeaderProps> = ({
  getDateSelectedId,
  selectedId,
  dateRange,
  latestInvoice,
  setShowUploadInvoicesModal,
  setSelectedFilters,
  workspaceId,
  appliedFilters,
  smsState,
  sendSMS,
}) => {
  const navigation = useNavigation();
  const [openSwitchOptions, setOpenSwitchOptions] = useState(false);
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        backgroundColor: Colors.zonoPrimaryDark,
        justifyContent: 'space-between',
        alignItems: 'center',
        //height: '8.75%',
        width: '55%',
      }}
    >
      {/* <View style={{ flexDirection: 'row', padding: 20, alignItems: 'center' }}>
        <img src={InvoiceDoc} />
        <Text
          style={{
            fontFamily: 'Fira Sans',
            fontSize: RFPercentage(1.55),
            color: Colors.zonoWhite,
            marginLeft: 15,
          }}>
          {STRINGS.INVOICES}
        </Text>
      </View> */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          width: '100%',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-end',
            width: '100%',
            height: '100%',
          }}
        >
          {latestInvoice?.totalRecords > latestInvoice?.processedRecords && (
            <UploadProgressBar
              progress={
                (latestInvoice?.processedRecords /
                  latestInvoice?.totalRecords) *
                100
              }
              onClick={() => {
                setShowUploadInvoicesModal(true);
              }}
            />
          )}
          <TouchableOpacity
            onPress={sendSMS}
            disabled={smsState.disabled}
            style={
              smsState.disabled
                ? styles.buttonDisabledStyle
                : styles.buttonStyle
            }
          >
            {!smsState.loading ? (
              <Text style={styles.buttonText}>Send SMS</Text>
            ) : (
              <ActivityIndicator size="small" color="#fff" />
            )}
          </TouchableOpacity>
          <View
            style={{
              padding: 10,
            }}
          >
            <InvoiceFilter
              setSelectedFilters={setSelectedFilters}
              workspaceID={workspaceId}
              appliedFilters={appliedFilters}
            />
          </View>
          <Popup
            trigger={
              <View
                style={{
                  height: '56%',
                  width:
                    selectedId === InvoicesDateFilterOption.Date_Range
                      ? '40%'
                      : '25%',
                  marginRight: '2%',
                }}
              >
                {selectedId === InvoicesDateFilterOption.Date_Range ? (
                  <DateRangePicker
                    placeholder={dateRange}
                    selectedId={InvoicesDateFilterOption.Date_Range}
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
          {/* <Popup
            position={'bottom right'}
            open={openSwitchOptions}
            onClose={() => setOpenSwitchOptions(false)}
            trigger={
              <Pressable
                style={{ marginRight: 10, marginLeft: 10 }}
                onPress={() => setOpenSwitchOptions(true)}>
                <View style={{ paddingLeft: 10, paddingRight: 10 }}>
                  <MoreVertIcon
                    style={{ color: Colors.zonoDarkGrey, cursor: 'pointer' }}
                  />
                </View>
              </Pressable>
            }>
            <View
              style={{
                flex: 1,
                flexDirection: 'column',
                height: 120,
                width: 190,
                backgroundColor: Colors.zonoMidnightSkyBackground,
                padding: 12,
                borderRadius: 10,
              }}>
              <Text
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 10,
                  color: Colors.zonoDarkGrey,
                  marginBottom: 15,
                }}>
                {STRINGS.MORE_OPTIONS}
              </Text>

              {InvoicesMoreOptionArray1.map((value) => {
                return (
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 15,
                    }}
                    onPress={() => {
                      setOpenSwitchOptions(false);
                      value.text === InvoicesMoreOptions.SWITCH_TO_PAY
                        ? navigation.navigate('transactions')
                        : value.text === InvoicesMoreOptions.HELP
                        ? navigation.navigate('invoiceHelp')
                        : value.action();
                      setOpenSwitchOptions(false);
                    }}>
                    <View>{value.icon}</View>

                    <Text
                      style={{
                        fontFamily: 'Fira Sans',
                        fontSize: 14,
                        color: Colors.zonoWhite,
                      }}>
                      {value.text}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Popup> */}
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  buttonText: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  buttonStyle: {
    width: '99rem',
    height: '42rem',
    borderRadius: '6px',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00AA70',
    marginRight: '4rem',
  },
  buttonDisabledStyle: {
    width: '99rem',
    height: '42rem',
    borderRadius: '6px',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#383941',
    marginRight: '4rem',
  },
});

export default InvoiceHeader;
