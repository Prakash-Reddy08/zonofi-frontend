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
export interface AddBankModalProps {
  showModal: boolean;
  setShowModal: (state: boolean) => void;
}

export const AddBankModal: React.FC<AddBankModalProps> = ({
  showModal,
  setShowModal,
}) => {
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
              <Text style={styles.heading}>Add Bank Account Details</Text>
            </View>
            <Pressable onPress={() => setShowModal(false)}>
              <img src={SVGS.CloseIconSVG} />
            </Pressable>
          </View>

          <View
            style={{
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center',
              height: '60%',
            }}
          >
            <View style={[styles.inputBox, { width: '65%' }]}>
              <TextInput
                placeholder="Enter Account Holder Name"
                placeholderTextColor={'#9295A5'}
                onChangeText={() => {}}
                style={styles.inputText}
              />
            </View>
            <View style={[styles.inputBox, { width: '65%' }]}>
              <TextInput
                placeholder="Enter Bank Name"
                placeholderTextColor={'#9295A5'}
                onChangeText={() => {}}
                style={styles.inputText}
              />
            </View>
            <View style={[styles.inputBox, { width: '65%' }]}>
              <TextInput
                placeholder="Enter Account Number"
                placeholderTextColor={'#9295A5'}
                onChangeText={() => {}}
                style={styles.inputText}
              />
            </View>
            <View style={[styles.inputBox, { width: '65%' }]}>
              <TextInput
                placeholder="Enter IFSC"
                placeholderTextColor={'#9295A5'}
                onChangeText={() => {}}
                style={styles.inputText}
              />
            </View>
            <View style={[styles.inputBox, { width: '65%' }]}>
              <TextInput
                placeholder="Enter Alias"
                placeholderTextColor={'#9295A5'}
                onChangeText={() => {}}
                style={styles.inputText}
              />
            </View>
          </View>
          <TouchableOpacity style={styles.buttonContainer} onPress={() => {}}>
            <LinearGradient
              colors={['#50C9FF', '#007AB2']}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Add Bank</Text>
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
    width: '30%',
    height: 707,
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
    backgroundColor: 'transparent',
    borderColor: '#34353E',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: '3%',
    paddingVertical: '4%',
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
    width: '65%',
    height: 55,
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

export default AddBankModal;
