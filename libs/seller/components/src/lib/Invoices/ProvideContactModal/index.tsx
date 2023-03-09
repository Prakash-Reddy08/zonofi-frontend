import { useUpdateCustomerMobileMutation } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Pressable,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SVGS } from '../../Assets';
import { BlurView } from '../../BlurView';

export interface CustomerData {
  name: string;
  inviteId: string;
  workspaceId: string;
}
export interface ProvideContactModalProps {
  showModal: boolean;
  setShowModal: (state: boolean) => void;
  handleShareClick: (canSend: boolean) => void;
  customerData: CustomerData;
  // updatePhone: any;
}

const MOBILE_DIGITS = 10;

export const ProvideContactModal: React.FC<ProvideContactModalProps> = ({
  showModal,
  setShowModal,
  handleShareClick,
  customerData,
  // updatePhone,
}) => {
  const [phone, setPhone] = useState('');
  const [updatePhone] = useUpdateCustomerMobileMutation();
  const formatPhone = (rawPhone) => {
    let phone = rawPhone.match(/\d+/g) || [];
    phone = phone[0] || '';
    if (phone.length >= MOBILE_DIGITS) {
      phone = phone.substring(0, MOBILE_DIGITS);
    }
    setPhone(phone);
  };

  const handleUpdateAndShareClick = async (phoneNumber: string) => {
    try {
      const response = await updatePhone({
        inviteId: customerData.inviteId,
        senderWorkspaceId: customerData.workspaceId,
        phone: phoneNumber,
      }).unwrap();
      handleShareClick(!_.isUndefined(response));
    } catch (error) {
      console.error(error);
    }
    setShowModal(false);
  };

  return (
    <Modal visible={showModal} transparent>
      <BlurView />
      <View style={styles.modal}>
        <View style={styles.container}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: '90%',
            }}
          >
            <View style={{ width: '73%', alignItems: 'flex-end' }}>
              <Text style={styles.heading}>Provide Contact Number</Text>
            </View>
            <Pressable onPress={() => setShowModal(false)}>
              <img src={SVGS.CloseIconSVG} />
            </Pressable>
          </View>
          <Text style={styles.message}>
            The phone number of the customer has not been provided. In order to
            send the payment link through SMS, we need the customer's phone
            number.
          </Text>
          <View
            style={{
              flexDirection: 'row',
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <View style={styles.inputBox}>
              <Text style={styles.placeholder}>+91</Text>
            </View>
            <View style={[styles.inputBox, { width: '50%' }]}>
              <TextInput
                placeholder="Mobile Number"
                placeholderTextColor={'#767D93'}
                value={phone}
                onChangeText={(phone) => formatPhone(phone)}
                style={styles.inputText}
              />
            </View>
          </View>
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={() => handleUpdateAndShareClick(phone)}
          >
            <LinearGradient
              colors={['#50C9FF', '#007AB2']}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>UPDATE & SHARE</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    backgroundColor: '#21222B',
    width: '40%',
    height: 340,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  heading: {
    fontFamily: 'Fira Sans',
    fontWeight: '500',
    fontSize: 26,
    color: '#FFFFFF',
    textAlign: 'right',
    lineHeight: 31,
  },
  message: {
    fontFamily: 'Fira Sans',
    fontWeight: '500',
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
    marginHorizontal: '20%',
    lineHeight: 19,
  },
  placeholder: {
    fontFamily: 'CircularStd-Medium',
    fontSize: 14,
    color: '#767D93',
  },
  inputText: {
    fontFamily: 'CircularStd-Medium',
    fontSize: 14,
    color: '#FFFFFF',
  },
  inputBox: {
    backgroundColor: '#13151A',
    borderColor: '#23252C',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: '3%',
    paddingVertical: '3%',
    marginHorizontal: '0.5%',
  },
  buttonText: {
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    fontSize: 13,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  buttonContainer: {
    width: '45%',
    height: 40,
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 6,
  },
  buttonGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 6,
  },
});

export default ProvideContactModal;
