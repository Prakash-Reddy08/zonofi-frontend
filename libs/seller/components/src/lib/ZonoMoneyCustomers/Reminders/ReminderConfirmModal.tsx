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
import {
  dispatch,
  useAppSelector,
  getCustomerState,
} from '@zonofi/seller-store';
import CustomAvatar from '../../CustomAvatar';
import { BlurView } from '../../BlurView';
import { weekDays } from './constants';
import moment from 'moment-timezone';

const ReminderConfirmModal = (props) => {
  const {
    showReminderConfirm,
    setShowReminderConfirm,
    setShowReminderMethod,
    setShowReminderFrequency,
    setShowReminderTime,
    createReminder,
    workspaceId,
  } = props;
  const customerState = useAppSelector(getCustomerState);
  const reminderPayload = customerState?.reminderPayload;
  const [payload, setPayload] = useState({});

  const getMethod = () => {
    const str = [];
    reminderPayload?.isWhatsapp && str.push('Whatsapp');
    reminderPayload?.isEmail && str.push('Email');
    reminderPayload?.isSMS && str.push('SMS');
    return str.join();
  };

  const getFrequency = () => {
    if (reminderPayload?.reminderFrequency?.length > 0) {
      const isEveryDay = Object.values(
        reminderPayload?.reminderFrequency[0]
      ).includes('*');
      const isMonthly = Object.keys(
        reminderPayload?.reminderFrequency[0]
      ).includes('monthDay');
      const name =
        reminderPayload?.reminderFrequency[0].scheduleType === 'INVOICE_DATE'
          ? 'Due Date'
          : isMonthly
          ? `Monthly • ${getMonthDays()}`
          : isEveryDay
          ? 'Every Day'
          : `Weekly • ${getWeekDays()}`;
      return name;
    }
    return null;
  };

  const getWeekDays = () => {
    let days = [''];
    const freq = reminderPayload?.reminderFrequency;
    if (freq?.length > 0) {
      days = freq?.map((x) => weekDays[x.weekDay]);
    }
    return days.join(',');
  };

  const getMonthDays = () => {
    let days = [''];
    const freq = reminderPayload?.reminderFrequency;
    if (freq?.length > 0) {
      days = freq?.map((x) => getOrdinalSuffix(x.monthDay));
    }
    return days.join(',');
  };

  const getOrdinalSuffix = (i) => {
    let j = i % 10;
    let k = i % 100;
    if (j == 1 && k != 11) {
      return i + 'st';
    }
    if (j == 2 && k != 12) {
      return i + 'nd';
    }
    if (j == 3 && k != 13) {
      return i + 'rd';
    }
    return i + 'th';
  };

  useEffect(() => {
    const inviteIds = reminderPayload?.inviteIds?.map((x) => x.inviteId);
    setPayload({
      ...reminderPayload,
      inviteIds: inviteIds,
      workspaceId: workspaceId,
      scheduledTime: moment(reminderPayload?.scheduledTime, 'h:mm A').format(
        'HH:mm'
      ),
    });
  }, [reminderPayload]);

  const card = (title, icon, infoText, value, onEdit) => {
    return (
      <View
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '70%',
          marginBottom: 20,
        }}
      >
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.cardContainer}>
          <View style={styles.cardIcon}>
            <img src={icon} height={22} width={22} />
          </View>
          <View style={styles.cardInfoContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.topText}>{infoText}</Text>
              <Text style={styles.bottomText}>{value}</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                onEdit();
              }}
              style={styles.editIcon}
            >
              <img src={SVGS.CreateIcon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };
  return (
    <Modal
      animationType="fade"
      transparent
      visible={showReminderConfirm}
      onDismiss={() => {
        setShowReminderConfirm(false);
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
                  setShowReminderConfirm(false);
                }}
              />
            </View>
          </View>
          <View style={{ alignItems: 'center', marginTop: 30, width: '100%' }}>
            {card(
              '1. Contacts Details',
              SVGS.UserLogo,
              'No of Contacts who will get the Reminders',
              `${reminderPayload?.inviteIds?.length} Members`,
              () => {
                setShowReminderConfirm(false);
              }
            )}
            {card(
              '2. Reminders Method',
              SVGS.Whatsapp,
              'Reminders Method',
              `Reminder will be sent on ${getMethod()}`,
              () => {
                setShowReminderConfirm(false);
                setShowReminderMethod(true);
              }
            )}
            {card(
              '3. Reminder Frequency',
              SVGS.UploadInvoiceHistory,
              'Reminder Time and how Frequently it is',
              `${getFrequency()}`,
              () => {
                setShowReminderConfirm(false);
                setShowReminderFrequency(true);
              }
            )}
            {card(
              '4. Reminder Time & Amount',
              SVGS.CircleIconSVG,
              'Reminder Time & Amount',
              `${reminderPayload?.scheduledTime} • ₹${reminderPayload?.triggerAmount}`,
              () => {
                setShowReminderConfirm(false);
                setShowReminderTime(true);
              }
            )}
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
                  createReminder(payload);
                  setShowReminderConfirm(false);
                }}
                style={styles.modalButton}
                disabled={false}
              >
                <Text style={styles.recordPaymentButtonLabel}>Confirm</Text>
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
    marginTop: '40rem',
    marginBottom: '40rem',
  },
  buttonContainer: {
    borderRadius: 6,
    width: '70%',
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
  cardContainer: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: '#2D2F39',
    borderRadius: 6,
    marginTop: 6,
  },
  cardIcon: {
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#373A46',
    width: '15%',
    borderRadius: 6,
  },
  cardInfoContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '85%',
  },
  textContainer: {
    justifyContent: 'center',
    paddingLeft: 14,
  },
  topText: {
    color: '#9295A5',
    fontSize: '10rem',
    lineHeight: '14rem',
    fontFamily: 'Fira Sans',
    opacity: 1,
  },
  bottomText: {
    color: '#FFFFFF',
    fontSize: '14rem',
    lineHeight: '19rem',
    fontFamily: 'Fira Sans',
    opacity: 1,
    fontWeight: 'bold',
  },
  editIcon: {
    marginRight: 16,
  },
});

export default ReminderConfirmModal;
