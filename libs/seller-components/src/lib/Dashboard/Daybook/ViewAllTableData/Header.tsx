import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { DashboardColors } from '../../colors';
import { ArrowBack } from '../../../Icons';
import EStyleSheet from 'react-native-extended-stylesheet';
import Popup from 'reactjs-popup';
import DateRangePicker from '../../DateRangePicker';
import DateFilterPickerModal from '../../DateFilterPickerModal';
import { DateFilterOption } from '../../enum';
import { InvoiceFilter } from '../../../InvoiceFilter';
import { useRoute } from '@react-navigation/native';
import { ActivityIndicator } from 'react-native-paper';

const Header = ({
  title,
  goBack,
  getDateSelectedId,
  selectedId,
  dateRange,
  sendSMS,
  setSelectedFilters,
  workspaceId,
  appliedFilters,
  smsState,
}) => {
  const route = useRoute();
  return (
    <View style={styles.headerContainer}>
      <View style={styles.titleContainer}>
        <TouchableOpacity
          onPress={() => {
            goBack();
          }}
        >
          <ArrowBack color={DashboardColors.zonoWhite} />
        </TouchableOpacity>
        <Text style={styles.headerText}>{title}</Text>
      </View>
      <View style={styles.dateContainer}>
        {route.name === 'due' && (
          <>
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
          </>
        )}
        <Popup
          trigger={
            <View
              style={{
                height: '100%',
                width:
                  selectedId === DateFilterOption.Date_Range ? '50%' : '45%',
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
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  headerContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: DashboardColors.zonoPrimaryDark,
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
});
export default Header;
