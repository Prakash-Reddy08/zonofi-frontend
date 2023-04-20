import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, Modal } from 'react-native';
import { SVGS } from '../../Assets';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import 'react-datepicker/dist/react-datepicker.css';
import {
  dispatch,
  useAppSelector,
  getCustomerState,
  updateReminderPayload,
} from '@zonofi/seller-rtk-store';
import { BlurView } from '../../BlurView';
import { FloatingTextInput } from '../../FloatingTextInput';
import { useTheme } from 'react-native-paper';
import DropDown from './DropDown';
import moment from 'moment-timezone';
import _ from 'lodash';

const ReminderTimeModal = (props) => {
  const { showReminderTime, setShowReminderTime, setShowReminderConfirm } =
    props;
  const [showDropdown, setShowDropdown] = useState(false);
  const theme = useTheme() as any;
  const [time, setTime] = useState('');
  const [amount, setAmount] = useState(null);
  const customerState = useAppSelector(getCustomerState);
  const reminderData = customerState?.reminderPayload;

  useEffect(() => {
    setTime(reminderData?.scheduledTime ?? '');
    setAmount(reminderData?.triggerAmount ?? null);
  }, [reminderData]);

  const updatePayloadMethod = () => {
    const data = {
      scheduledTime: time,
      triggerAmount: amount === null ? 0 : parseInt(amount),
    };
    dispatch(updateReminderPayload(data));
  };

  const timeDropDown = () => {
    const locale = 'en';
    const hours = [];
    moment.locale(locale);

    for (let hour = 0; hour < 24; hour++) {
      hours.push(moment({ hour }).format('h:mm A'));
      hours.push(
        moment({
          hour,
          minute: 30,
        }).format('h:mm A')
      );
    }
    return hours;
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={showReminderTime}
      onDismiss={() => {
        setShowReminderTime(false);
      }}
    >
      <BlurView />
      <View style={styles.customerModalBackground}>
        <View style={styles.customerModalUploadHistory}>
          <View style={styles.customerModalTitle}>
            <View style={styles.recordPaymentHeader}>
              <Text style={styles.modalTitleText}>Create Reminder</Text>
            </View>
            <View style={styles.closeIconView}>
              <img
                src={SVGS.CloseIconSVG}
                style={{ position: 'absolute', marginRight: '2rem' }}
                onClick={() => {
                  setShowReminderTime(false);
                }}
                alt=""
              />
            </View>
          </View>
          <View style={{ alignItems: 'center', marginTop: 10 }}>
            <Text style={styles.subtextStyle}>
              Step 03 : Set Reminder Time & Amount
            </Text>
          </View>
          <View
            style={{
              alignItems: 'center',
              marginTop: 30,
              width: '100%',
              zIndex: 9999,
            }}
          >
            <View
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: '70%',
                zIndex: 9999,
              }}
            >
              <Text style={styles.sectionTitle}>
                1. Set Time for the Reminder
              </Text>
              <View
                style={{
                  alignItems: 'center',
                  marginTop: 10,
                  zIndex: 9999,
                  width: '100%',
                }}
              >
                <DropDown
                  data={timeDropDown()}
                  title="Time"
                  showDropdown={showDropdown}
                  setShowDropdown={setShowDropdown}
                  selectedValue={time}
                  changeSelected={setTime}
                />
              </View>
            </View>
          </View>
          <View style={{ alignItems: 'center', marginTop: 30, width: '100%' }}>
            <View
              style={{ display: 'flex', flexDirection: 'column', width: '70%' }}
            >
              <Text style={styles.sectionTitle}>2. Enter Amount</Text>
              <FloatingTextInput
                //@ts-ignore
                containerStyle={styles.viewInput}
                placeholderTextstyle={[theme.fonts.regular]}
                titleActiveColor="#9295a5"
                titleInactiveColor="#9295a5"
                textInputStyles={[theme.fonts.regular, styles.textInputStyle]}
                title={'Amount'}
                value={amount}
                onChangeText={(value) => {
                  setAmount(value.replace(/[^0-9]/g, ''));
                }}
              />
            </View>
          </View>
          <View style={styles.modalButtonContainer}>
            <LinearGradient
              colors={
                !_.isNull(amount) && !_.isEmpty(time)
                  ? ['#50C9FF', '#007AB2']
                  : ['#34353E', '#34353E']
              }
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonContainer}
            >
              <TouchableOpacity
                onPress={() => {
                  updatePayloadMethod();
                  setShowReminderConfirm(true);
                  setShowReminderTime(false);
                }}
                style={styles.modalButton}
                disabled={_.isNull(amount) || _.isEmpty(time)}
              >
                <Text style={styles.recordPaymentButtonLabel}>Next</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = EStyleSheet.create({
  customerModalUploadHistory: {
    width: '560rem',
    height: '550rem',
    borderRadius: 22,
    backgroundColor: '#000000',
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
  modalButtonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: '50rem',
  },
  buttonContainer: {
    borderRadius: 6,
    width: '66%',
  },
  modalButton: {
    width: '100%',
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
  subtextStyle: {
    fontSize: '16rem',
    lineHeight: '21rem',
    fontFamily: 'Fira Sans',
    color: '#6ED2FF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  sectionTitle: {
    fontSize: '16rem',
    lineHeight: '21rem',
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  editStyle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '36rem',
    width: '90rem',
    borderRadius: 6,
    backgroundColor: '#34353E',
  },
  editText: {
    fontSize: '12rem',
    lineHeight: '15rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    letterSpacing: '1.2px',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    opacity: 1,
  },
  reminderMethod: {
    width: '30%',
    height: '120rem',
    borderRadius: 6,
    borderWidth: 1,
    backgroundColor: '#282933',
    padding: 5,
    paddingBottom: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textInputStyle: {
    color: '#FFFFFF',
    letterSpacing: 0,
    opacity: 1,
    fontSize: '20rem',
    lineHeight: '24rem',
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
  viewInput: {
    borderColor: '#34353E',
    height: '65rem',
    borderWidth: 1,
    borderRadius: 6,
    marginTop: '10rem',
    justifyContent: 'center',
    paddingTop: '20rem',
    zIndex: 0,
  },
});

export default ReminderTimeModal;
