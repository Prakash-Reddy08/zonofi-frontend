import React, { useEffect, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { SVGS } from '../../Assets';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { getReminders } from '@zonofi/seller-store';
import CustomAvatar from '../../CustomAvatar';
import { BlurView } from '../../BlurView';
import {
  clearSelectedCustomers,
  dispatch,
  clearReminderPayload,
} from '@zonofi/seller-store';

const ReminderSuccessModal = (props) => {
  const {
    showReminderSuccess,
    setShowReminderSuccess,
    setIsManageReminders,
    isManageReminders,
    buildReminderData,
  } = props;

  return (
    <Modal
      animationType="fade"
      transparent
      visible={showReminderSuccess}
      onDismiss={() => {
        setShowReminderSuccess(false);
      }}
    >
      <BlurView />
      <View style={styles.customerModalBackground}>
        <View style={styles.customerModalUploadHistory}>
          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <img src={SVGS.ReminderSuccess} />
          </View>
          <View style={{ alignItems: 'center', marginTop: 30, width: '100%' }}>
            <Text style={styles.title}>Reminder has successfully Created</Text>
          </View>
          <View style={styles.modalButtonContainer}>
            <LinearGradient
              colors={['#50C9FF', '#007AB2']}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonContainer}
            >
              <TouchableOpacity
                onPress={() => {
                  setShowReminderSuccess(false);
                  dispatch(clearSelectedCustomers());
                  dispatch(clearReminderPayload());
                  isManageReminders
                    ? buildReminderData()
                    : setIsManageReminders(true);
                }}
                style={styles.modalButton}
                disabled={false}
              >
                <Text style={styles.recordPaymentButtonLabel}>Done</Text>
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
    marginBottom: '40rem',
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
  title: {
    fontSize: '20rem',
    lineHeight: '24rem',
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    fontWeight: 'bold',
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
});

export default ReminderSuccessModal;
