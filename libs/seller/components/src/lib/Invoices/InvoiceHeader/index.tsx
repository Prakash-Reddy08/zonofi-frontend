import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import DateRangePicker from '../DateRangePicker';
import DateFilterPickerModal from '../DateFilterPickerModal';
import Popup from 'reactjs-popup';
import { InvoicesDateFilterOption } from '../types/enum';
import UploadProgressBar from '../UploadProgressBar';
import EStyleSheet from 'react-native-extended-stylesheet';
import { SmartFilter } from '@zonofi/seller-utilities';
import {
  ArithmeticOperatorInputOptions,
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { FilterIcon } from '../../Icons';

interface InvoiceHeaderProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
  dateRange: string;
  latestInvoice: any;
  setShowUploadInvoicesModal: any;
  smsState: any;
  setShowTemplateModal: any;
}

const InvoiceHeader: React.FC<InvoiceHeaderProps> = ({
  getDateSelectedId,
  selectedId,
  dateRange,
  latestInvoice,
  setShowUploadInvoicesModal,
  smsState,
  setShowTemplateModal,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        backgroundColor: theme.header.primary,
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: -1,
        //height: '8.75%',
        width: '55%',
        borderRadius:4,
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
            onPress={() => {
              setShowTemplateModal(true);
            }}
            disabled={smsState.disabled}
            style={
              smsState.disabled
                ? [
                    styles.buttonDisabledStyle,
                    {
                      backgroundColor: theme.button.primary,
                    },
                  ]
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
            <SmartFilter
              listInputItemOptions={[
                ListInputItemOptions.customers,
                ListInputItemOptions.routes,
              ]}
              stringInputItemOptions={[StringInputItemOptions.customerCode]}
              arithmeticInputItemOptions={[
                ArithmeticOperatorInputOptions.pendingPayment,
              ]}
              icon={<FilterIcon />}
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
    marginRight: '4rem',
  },
});

export default InvoiceHeader;
