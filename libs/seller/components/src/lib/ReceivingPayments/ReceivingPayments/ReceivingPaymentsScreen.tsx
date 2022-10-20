import React, { useEffect, useState, useRef } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Modal } from 'react-native-paper';
import ReceivingPaymentsHeader from './ReceivingPaymentsHeader';
import ReceivingPaymentsSummary from './ReceivingPaymentsSummary';
import ReactTable from '../../ReactTable';
import { SVGS } from '../../Assets';
import EStyleSheet from 'react-native-extended-stylesheet';
import { TextInput, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment-timezone';
import { Colors } from '../colors';
import ZonoMoneyHeader from '../../ZonoMoney/ZonoMoneyHeader';
import ReceivingPaymentsFloatingNav from './ReceivingPaymentsFloatingNav';
import { Columns, Data } from './data';
import DropDown from '../DropDown';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../style.css';

const data = ['manish', 'rajesh', 'toni', 'manish', 'rajesh', 'toni'];

interface ReceivingPaymentsScreenProps {}

const ReceivingPaymentsScreen: React.FC<
  ReceivingPaymentsScreenProps
> = ({}) => {
  const navigation = useNavigation();
  const [showTeamMembersModal, setShowTeamMembersModal] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false);

  const navigateToRecordReceivePayments = () => {
    setShowTeamMembersModal(false);
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'recordReceivingPayments',
    });
  };
  const navigateToDetails = () => {
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'receivingPaymentsDetails',
    });
  };
  const renderTeamMembersModal = () => {
    return (
      <Modal
        visible={showTeamMembersModal}
        onDismiss={() => {
          setShowTeamMembersModal(false);
        }}
      >
        <View style={styles.customerModalBackground}>
          <View style={styles.customerModalUploadHistory}>
            <View style={styles.customerModalTitle}>
              <View style={styles.recordPaymentHeader}>
                <Text style={styles.modalTitleText}>Record Payment</Text>
              </View>
              <View style={styles.closeIconView}>
                <img
                  src={SVGS.CloseIconSVG}
                  style={{ position: 'absolute', marginRight: '2rem' }}
                  onClick={() => {
                    setShowTeamMembersModal(false);
                  }}
                />
              </View>
            </View>
            <View style={{ alignItems: 'center', marginTop: 40, zIndex: 9999 }}>
              <DropDown
                data={data}
                title="Select Team Member"
                showDropdown={showDropDown}
                setShowDropdown={setShowDropDown}
                selectedValue={'Manish'}
                changeSelected={() => {}}
                onOpen={() => {}}
              />
            </View>
            <View
              style={{
                alignItems: 'center',
                marginTop: 30,
                zIndex: 999,
                width: '66%',
                justifyContent: 'center',
                backgroundColor: '#21222B',
                alignSelf: 'center',
              }}
            >
              <DatePicker
                className="date-picker-input"
                selected={''}
                onChange={() => {}}
                dateFormat="MMMM d, yyyy"
              />
            </View>
            <Pressable
              onPress={() => {
                navigateToRecordReceivePayments();
              }}
            >
              <View style={styles.modalButtonContainer}>
                <LinearGradient
                  colors={['#50C9FF', '#007AB2']}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalButton}
                >
                  <Button
                    onPress={() => {
                      navigateToRecordReceivePayments();
                    }}
                    uppercase={false}
                    disabled={false}
                  >
                    <Text style={styles.recordPaymentButtonLabel}>
                      Record Payment
                    </Text>
                  </Button>
                </LinearGradient>
              </View>
            </Pressable>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.flexOne}
    >
      <View style={styles.screenView}>
        <View style={styles.transactionHeader}>
          <ZonoMoneyHeader />
          <ReceivingPaymentsHeader />
        </View>
        <View style={styles.subHeaderView}>
          <ReceivingPaymentsSummary />
          <View style={styles.paginationView}>
            <Text style={styles.paginationText}>100 - 200 of 15000</Text>
            <TouchableOpacity
              style={styles.marginRightOneHalf}
              onPress={() => {}}
            >
              <img
                src={
                  true
                    ? SVGS.LeftArrowCircleIconActive
                    : SVGS.LeftArrowCircleIcon
                }
                style={{ marginRight: '0.3rem', width: '90%' }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {}}>
              <img
                src={
                  true
                    ? SVGS.RightArrowCircleIconActive
                    : SVGS.RightArrowCircleIcon
                }
                style={{ marginRight: '0.3rem', width: '90%' }}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={[styles.tranasactionTableView, { height: '81%' }]}>
          <ReactTable
            columns={Columns}
            data={Data}
            isCustomer={false}
            navigation={navigateToDetails}
            padding={3}
          />
        </View>
        <ReceivingPaymentsFloatingNav
          handleRecordPayment={() => {
            setShowTeamMembersModal(true);
          }}
        />
        {showTeamMembersModal && renderTeamMembersModal()}
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    backgroundColor: Colors.zonoPrimaryDark,
  },
  details: {
    backgroundColor: Colors.zonoBlackishShade,
  },
  table: {
    marginTop: '1%',
  },
  customerModalUploadHistory: {
    width: '560rem',
    height: '422rem',
    borderRadius: 22,
    backgroundColor: '#21222b',
  },
  customerModalTitle: {
    flexDirection: 'row',
    marginTop: '25rem',
  },
  modalTitleText: {
    fontSize: 26,
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  searchInputContainer: {
    alignItems: 'center',
    marginTop: '30rem',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  searchInput: {
    height: '56rem',
    width: '370rem',
    backgroundColor: '#21222B',
  },
  customerListContainer: {
    position: 'relative',
    zIndex: 9999,
  },
  customerList: {
    alignSelf: 'center',
    position: 'absolute',
    width: '66%',
    marginLeft: '3%',
    backgroundColor: '#21222b',
    maxHeight: '300rem',
    borderRadius: 6,
    borderColor: '#34353E',
    borderWidth: '1rem',
  },
  customerListItem: {
    fontSize: '16rem',
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    opacity: 1,
    marginTop: '4rem',
    marginBottom: '4rem',
    marginLeft: '4rem',
  },
  modalButtonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: '50rem',
  },
  modalButton: {
    width: '66%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '56rem',
    alignItems: 'center',
  },
  customerModalBackground: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexOne: {
    flex: 1,
  },
  screenView: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  subHeaderView: {
    display: 'flex',
    flexDirection: 'row',
    marginHorizontal: 15,
    marginVertical: 10,
    height: '8%',
    width: '100%',
  },
  paginationView: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginLeft: '-1.5%',
    width: '16%',
  },
  paginationText: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    color: Colors.zonoWhite,
    marginRight: 10,
    marginBottom: 2,
  },
  marginRightOneHalf: {
    marginRight: '1.5%',
  },
  tranasactionTableView: {
    backgroundColor: Colors.zonoBlackishShade,
  },
  recordPaymentHeader: { width: '67%', alignItems: 'flex-end' },
  closeIconView: { width: '33%', alignItems: 'flex-end' },
  recordPaymentButtonLabel: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalUploadHistory: {
    width: '80%',
    height: '90%',
    borderRadius: 12,
    backgroundColor: '#21222b',
  },
  transactionHeader: {
    height: '8.75%',
    flexDirection: 'row',
    width: '100%',
  },
});

export default ReceivingPaymentsScreen;
