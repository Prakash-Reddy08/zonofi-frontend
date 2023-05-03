import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Button, useTheme } from 'react-native-paper';
import moment from 'moment';
import { connect } from 'react-redux';
import Header from './header.web';
import Sidebar from './Sidebar';
import {
  INVOICE_REGISTER,
  GSTR_1,
  GST_INVOICE_REGISTER,
  NIL_INVOICE,
  HSN_SUMMARY,
  DEBIT_NOTE_REGISTER,
  CREDIT_NOTE_REGISTER,
} from './constants';
import InvoiceRegister from './InvoiceRegister';
import GstInvoicRegister from './GstInvoiceRegister';
import CreditTable from './CreditTable';
import DebitTable from './DebitTable';
import HSNTable from './hsnTable';
import NilTable from './nilTable';
import Gstr from './Gstr';
import DateInput from './DateInput';

// removed seller store

// import { userOperations, workspacesOperations } from '@zonofi/seller-store';
import { Api } from '@zonofi/seller-helpers';
import Icon from 'react-native-easy-icon';
const ReportsContainer = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const [activeTab, setActiveTab] = useState(INVOICE_REGISTER);
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [data, setData] = useState([]);
  const [salesRegisterData, setSalesRegisterData] = useState([]);
  const [totalData, setTotalData] = useState(null);

  useEffect(() => {
    buildData();
    buildSalesData();
  }, [endDate]);

  const buildData = async () => {
    try {
      if (startDate && endDate) {
        let date = moment(startDate).format('DD/MM/YYYY');
        let lastDate = moment(endDate).format('DD/MM/YYYY');
        // const response = await Api.get(
        //   `invoiceservice/reports/invoices/gstInvoiceRegister/${props.workspaceId}?startDate=${date}&endDate=${lastDate}`,
        //   {
        //     headers: {
        //       module: 'integration',
        //       workspaceId: props.workspaceId,
        //     },
        //   }
        // );
        // console.log('reports data', response.data);
        // let successStatus = response.data.invoices.filter(
        //   (item) => item.status === 'U'
        // );
        // setData(successStatus);
        // setTotalData(response.data.total);
      } else {
        // const response = await Api.get(
        //   `invoiceservice/reports/invoices/gstInvoiceRegister/${props.workspaceId}`,
        //   {
        //     headers: {
        //       module: 'integration',
        //       workspaceId: props.workspaceId,
        //     },
        //   }
        // );
        // console.log('reports data', response.data);
        // let successStatus = response.data.invoices.filter(
        //   (item) => item.status === 'U'
        // );
        // setData(successStatus);
        // setTotalData(response.data.total);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const buildSalesData = async () => {
    try {
      if (startDate && endDate) {
        let date = moment(startDate).format('DD/MM/YYYY');
        let lastDate = moment(endDate).format('DD/MM/YYYY');
        // const response = await Api(
        //   `invoiceservice/reports/invoices/salesregister/${props.workspaceId}?startDate=${date}&endDate=${lastDate}`,
        //   {
        //     headers: {
        //       module: 'integration',
        //       workspaceId: props.workspaceId,
        //     },
        //   }
        // );
        // console.log('sales data', response.data);
        // let successStatus = response.data.filter((item) => item.status === 'U');
        // setSalesRegisterData(response.data);
      } else {
        // const response = await Api.get(
        //   `invoiceservice/reports/invoices/salesregister/${props.workspaceId}`,
        //   {
        //     headers: {
        //       module: 'integration',
        //       workspaceId: props.workspaceId,
        //     },
        //   }
        // );
        // console.log('sales data', response.data);
        // let successStatus = response.data.filter((item) => item.status === 'U');
        // setSalesRegisterData(response.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const onSetActiveTab = (tab) => {
    //@ts-ignore
    setStartDate();
    //@ts-ignore
    setEndDate();
    if (tab !== activeTab) {
      setActiveTab(tab);
    }
  };

  const onStartDateChange = (e) => {
    setStartDate(e);
  };

  const onEndDateChange = (e) => {
    setEndDate(e);
  };

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <Header title={activeTab} />
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <Sidebar activeTab={activeTab} setActiveTab={onSetActiveTab} />
        <View style={{ paddingHorizontal: 30 }}>
          <DateInput
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={onStartDateChange}
            onEndDateChange={onEndDateChange}
          />
          <LinearGradient
            colors={['#00aa70', '#49cca0']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradient}
          >
            <Button uppercase={false} style={[styles.buttonStyle]}>
              <Icon
                type="ionicon"
                name="md-download-outline"
                size={16}
                color="white"
              />
              <Text
                style={[
                  //@ts-ignore
                  fonts.semiBold,
                  fontSize.p0, //@ts-ignore

                  { color: colors.white, marginTop: -6, letterSpacing: 0 },
                ]}
              >
                Download in bulk
              </Text>
            </Button>
          </LinearGradient>
          {activeTab === INVOICE_REGISTER && (
            <InvoiceRegister data={salesRegisterData} />
          )}
          {activeTab === GST_INVOICE_REGISTER && (
            <GstInvoicRegister data={data} totalData={totalData} />
          )}
          {activeTab === GSTR_1 && <Gstr setActiveTab={onSetActiveTab} />}
          {activeTab === NIL_INVOICE && <NilTable data={[]} />}
          {activeTab === HSN_SUMMARY && <HSNTable data={[]} />}
          {activeTab === DEBIT_NOTE_REGISTER && <DebitTable data={[]} />}
          {activeTab === CREDIT_NOTE_REGISTER && <CreditTable data={[]} />}
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '6rem',
    justifyContent: 'center',
    height: 34,
    marginTop: 25,
    position: 'absolute',
    right: 50,
    // alignSelf: 'center',
  },
  buttonStyle: {
    height: 35,
    borderRadius: '6rem',
    width: 148,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const mapStateToProps = () => {
  // const user = userOperations.getUser();
  // //@ts-ignore
  // const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // return {
  //   workspaceId: workspaceData.id,
  // };
};

export default connect(mapStateToProps)(ReportsContainer);
