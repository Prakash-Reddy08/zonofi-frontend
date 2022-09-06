import React, { useState } from 'react';
import { View } from 'react-native';
import { Colors } from '../colors';
import moment from 'moment-timezone';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import ZonoMoneyHeader from 'Features/ZonoMoney/ZonoMoneyHeader';
import { connect } from 'react-redux';
import Header from './Header';
import _ from 'lodash';
import TodayDetails from './TodayDetails/TodayDetails';
import { userOperations } from '../../../State/Ducks/User';
import { paymentsOperations } from '../../../State/Ducks/Payments';
import { paymentInvoiceOperations } from '../../../State/Ducks/Invoices';
import useDaybookPage from './custom-hooks/getDaybookScreen';
import DayPickerModal from './DayPickerModal/DayPickerModal';
import {
  getUserPreferencesState,
  updateFilterInfo,
} from '../../../State/Ducks/UserPreferences/Operations';
import { useAppSelector } from '../../../Hooks/useReduxHook';
import { UserPreferenceEnum } from '../../../State/Ducks/UserPreferences/userPreferencesModel';
import { dispatch } from 'App';

const Daybook = ({
  workspaceId,
  getPaymentsDaybookData,
  getTodayPaymentsCustomerData,
  getTodayInvoicesCustomerData,
  getInvoicesDaybookData,
  getPaymentsDaybookPDF,
}) => {
  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date = userPreferencesData?.data[UserPreferenceEnum.DAYBOOK];
  const { getDateFilter } = useDaybookPage(date);
  const getSelectedDay = () => {
    if (!_.isUndefined(date)) {
      return `${moment(date.startDate, 'DD/MM/YYYY').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const updateDaybookFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateFilterInfo({
        id: UserPreferenceEnum.DAYBOOK,
        startDate: startDate,
        endDate: endDate,
        type: selectedId,
      })
    );
  };

  return (
    <LinearGradient
      colors={[Colors.zonoPrimaryDark, Colors.zonoBlack]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <View style={styles.header}>
        <ZonoMoneyHeader />
        <Header
          getDateSelectedId={(dateSelectedId) => {
            getDateFilter(
              dateSelectedId,
              setOpenDatePickerModal,
              updateDaybookFilterInfo,
              openDatePickerModal
            );
          }}
          selectedId={date.type}
          selectedDay={getSelectedDay()}
        />
      </View>
      <View style={styles.detailsContainer}>
        <TodayDetails
          getPaymentsDaybookData={getPaymentsDaybookData}
          workspaceId={workspaceId}
          getTodayPaymentsCustomerData={getTodayPaymentsCustomerData}
          getTodayInvoicesCustomerData={getTodayInvoicesCustomerData}
          getInvoicesDaybookData={getInvoicesDaybookData}
          getPaymentsDaybookPDF={getPaymentsDaybookPDF}
          date={date}
          selectedId={date.type}
        />
      </View>
      {openDatePickerModal && (
        <DayPickerModal
          openDialog={openDatePickerModal}
          closeDialog={() => setOpenDatePickerModal(false)}
          getDate={(selectedDate) => {
            updateDaybookFilterInfo(selectedDate, selectedDate, 'Select Date');
          }}
        />
      )}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '8.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  detailsContainer: {
    display: 'flex',
    width: '100%',
    height: '91%',
    paddingBottom: 10,
  },
});

const mapStateToProps = (props) => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  return {
    workspaceId: workspaceId,
  };
};

const mapDispatchToProps = {
  getPaymentsDaybookData: paymentsOperations.getPaymentsDaybookData,
  getTodayPaymentsCustomerData: paymentsOperations.getTodayPaymentsCustomerData,
  getTodayInvoicesCustomerData:
    paymentInvoiceOperations.getTodayInvoicesCustomerData,
  getInvoicesDaybookData: paymentInvoiceOperations.getInvoicesDaybookData,
  getPaymentsDaybookPDF: paymentsOperations.getPaymentsDaybookPDF,
};
export default connect(mapStateToProps, mapDispatchToProps)(Daybook);
