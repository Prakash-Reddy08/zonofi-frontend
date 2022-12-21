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
  updateReminderPayload,
} from '@zonofi/seller-store';
import CustomAvatar from '../../CustomAvatar';
import { BlurView } from '../../BlurView';

interface Method {
  isSMS: boolean;
  isEmail: boolean;
  isWhatsapp: boolean;
}
const ReminderMethodModal = (props) => {
  const {
    showReminderMethod,
    setShowReminderMethod,
    setShowReminderFrequency,
  } = props;

  const customerState = useAppSelector(getCustomerState);
  const reminderData = customerState?.reminderPayload;
  const list = reminderData?.inviteIds;
  const imageChar = (name) => {
    return name.replace(/[^a-zA-Z]/g, '').substring(0, 1);
  };
  const subList = list.length > 3 ? list.slice(0, 3) : list;
  const [method, setMethod] = useState<Method>();
  const [enableButton, setEnableButton] = useState(false);

  useEffect(() => {
    setMethod({
      isSMS: reminderData?.isSMS ?? false,
      isWhatsapp: reminderData?.isWhatsapp ?? false,
      isEmail: reminderData?.isEmail ?? false,
    });
    setEnableButton(
      reminderData?.isSMS || reminderData?.isWhatsapp || reminderData?.isEmail
    );
  }, [reminderData]);

  const updatePayloadMethod = (updatedObj) => {
    dispatch(updateReminderPayload(updatedObj));
  };

  const updateMethod = (value, isSelected) => {
    switch (value) {
      case 'Whatsapp':
        updatePayloadMethod({
          ...method,
          isWhatsapp: isSelected,
        });
        break;
      case 'Mail':
        updatePayloadMethod({
          ...method,
          isEmail: isSelected,
        });
        break;
      case 'SMS':
        updatePayloadMethod({
          ...method,
          isSMS: isSelected,
        });
        break;
      default:
        break;
    }
  };

  const reminderMethod = (icon, name, isSelected) => {
    return (
      <TouchableOpacity
        onPress={() => {
          updateMethod(name, !isSelected);
        }}
        style={[
          styles.reminderMethod,
          { borderColor: isSelected ? '#87E2BD' : 'none' },
        ]}
      >
        <View
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'flex-end',
            height: 17,
          }}
        >
          {isSelected && <img src={SVGS.CheckBoxGreenSVG} width={17} />}
        </View>
        <img src={icon} height={44} width={44} />
        <Text
          style={[
            styles.sectionTitle,
            { fontSize: '14px', lineHeight: '17px' },
          ]}
        >
          {name}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <Modal
      animationType="fade"
      transparent
      visible={showReminderMethod}
      onDismiss={() => {
        setShowReminderMethod(false);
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
                  setShowReminderMethod(false);
                }}
              />
            </View>
          </View>
          <View style={{ alignItems: 'center', marginTop: 10 }}>
            <Text style={styles.subtextStyle}>
              Step 01 : Select Contacts & Reminder Method
            </Text>
          </View>
          <View style={{ alignItems: 'center', marginTop: 30, width: '100%' }}>
            <View
              style={{ display: 'flex', flexDirection: 'column', width: '70%' }}
            >
              <Text style={styles.sectionTitle}>1. Selected Contacts</Text>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  width: '100%',
                  justifyContent: 'space-between',
                  paddingTop: 19,
                }}
              >
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  {subList.map((item, index) => (
                    <CustomAvatar
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 20,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderWidth: '2px',
                        borderColor: '#FFFFFF',
                        left: -15 * index,
                      }}
                      userName={item.companyName}
                      source={item.profilePic}
                      title={imageChar(item.companyName)}
                    />
                  ))}
                  {list.length > 3 && (
                    <CustomAvatar
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 20,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderWidth: '2px',
                        borderColor: '#FFFFFF',
                        left: -45,
                      }}
                      title={`+${list.length - 3}`}
                    />
                  )}
                  <Text
                    style={[
                      styles.sectionTitle,
                      { fontSize: '14px', lineHeight: '20px' },
                    ]}
                  >
                    {list?.length} Contacts selected
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.editStyle}
                  onPress={() => {
                    setShowReminderMethod(false);
                  }}
                >
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View style={{ alignItems: 'center', marginTop: 30, width: '100%' }}>
            <View
              style={{ display: 'flex', flexDirection: 'column', width: '70%' }}
            >
              <Text style={styles.sectionTitle}>
                2. Selected Reminders Method
              </Text>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  width: '100%',
                  //justifyContent: 'space-between',
                  paddingTop: 19,
                }}
              >
                {/* {reminderMethod(SVGS.Whatsapp, 'Whatsapp', method?.isWhatsapp)} */}
                {reminderMethod(SVGS.MailIcon, 'Mail', method?.isEmail)}
                {reminderMethod(SVGS.SMS, 'SMS', method?.isSMS)}
              </View>
            </View>
          </View>
          <View style={styles.modalButtonContainer}>
            <LinearGradient
              colors={
                enableButton ? ['#50C9FF', '#007AB2'] : ['#34353E', '#34353E']
              }
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonContainer}
            >
              <TouchableOpacity
                onPress={() => {
                  setShowReminderFrequency(true);
                  setShowReminderMethod(false);
                }}
                style={styles.modalButton}
                disabled={!enableButton}
              >
                <Text
                  style={[
                    styles.recordPaymentButtonLabel,
                    { color: !enableButton ? '#909195' : '#FFFFFF' },
                  ]}
                >
                  Next
                </Text>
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
    marginRight: 10,
  },
});

export default ReminderMethodModal;
