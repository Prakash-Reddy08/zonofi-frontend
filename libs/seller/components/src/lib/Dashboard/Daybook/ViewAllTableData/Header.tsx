import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { DashboardColors } from '../../colors';
import { ArrowBack, FileDownload, FilterIcon } from '../../../Icons';
import EStyleSheet from 'react-native-extended-stylesheet';
import Popup from 'reactjs-popup';
import DateRangePicker from '../../DateRangePicker';
import DateFilterPickerModal from '../../DateFilterPickerModal';
import { DateFilterOption } from '../../enum';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ActivityIndicator } from 'react-native-paper';
import {
  ArithmeticOperatorInputOptions,
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { SmartFilter } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';

const Header = ({
  title,
  getDateSelectedId,
  selectedId,
  dateRange,
  setShowTemplateModal,
  setSelectedFilters,
  workspaceId,
  appliedFilters,
  smsState,
  handleCSV,
  handlePDF,
  isDownload,
  disableDownload,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const route = useRoute();
  const navigation = useNavigation();

  const goBack = () => {
    //@ts-ignore
    navigation?.navigate('App', { screen: 'reports' });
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
          style={{
            color: theme.text.primary,
            fontSize: 14,
            fontWeight: 'bold',
            fontFamily: 'Fira Sans',
          }}
        >
          {text}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <View
      style={[
        styles.headerContainer,
        {
          backgroundColor: theme.linearGradient.primary,
        },
      ]}
    >
      <View style={styles.titleContainer}>
        <TouchableOpacity
          onPress={() => {
            goBack();
          }}
        >
          <ArrowBack color={theme.text.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerText, { color: theme.text.primary }]}>
          {title}
        </Text>
      </View>
      <View style={styles.dateContainer}>
        {route.name === 'due' && (
          <>
            <TouchableOpacity
              onPress={() => {
                setShowTemplateModal(true);
              }}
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
          </>
        )}
        <Popup
          trigger={
            <View
              style={{
                height: '100%',
                width:
                  selectedId === DateFilterOption.Date_Range ? '50%' : '30%',
              }}
            >
              {selectedId === DateFilterOption.Date_Range ? (
                <DateRangePicker
                  placeholder={dateRange}
                  selectedId={DateFilterOption.Date_Range}
                  getDateSelectedId={(dateSelectedId) => {
                    getDateSelectedId(dateSelectedId);
                  }}
                />
              ) : (
                <DateRangePicker
                  placeholder={selectedId}
                  selectedId={selectedId}
                  getDateSelectedId={(dateSelectedId) => {
                    getDateSelectedId(dateSelectedId);
                  }}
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
        {disableDownload && (
          <Popup
            position={'bottom right'}
            trigger={
              <View style={styles.downloadIconTouchable}>
                {isDownload ? (
                  <FileDownload color={'#9295A5'} />
                ) : (
                  <ActivityIndicator
                    size="small"
                    color="#9295A5"
                    style={styles.loadingStyle}
                  />
                )}
              </View>
            }
          >
            <View
              style={[
                styles.popOverView,
                {
                  backgroundColor: theme.dropDown.background,
                },
              ]}
            >
              <Text
                style={[styles.popOverTitle, { color: theme.text.primary }]}
              >
                MORE OPTIONS
              </Text>
              {downloadButton('Download as PDF', handlePDF)}
              {downloadButton('Download as CSV', handleCSV)}
            </View>
          </Popup>
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  headerContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingRight: 20,
    paddingLeft: 20,
    justifyContent: 'space-between',
  },
  titleContainer: {
    height: '100%',
    width: '30%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    color: DashboardColors.zonoWhite,
    letterSpacing: 0,
    textAlign: 'left',
    opacity: 1,
    fontSize: '20rem',
    lineHeight: '24rem',
    fontWeight: 'bold',
    marginLeft: '10rem',
  },
  dateContainer: {
    height: '56%',
    width: '40%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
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
  popOverView: {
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
  downloadIconTouchable: {
    width: '40rem',
    height: '40rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '1%',
    marginLeft: '1%',
    borderRadius: 4,
  },
});
export default Header;
