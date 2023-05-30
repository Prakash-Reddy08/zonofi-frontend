import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
//todo
import { useAppSelector, getCustomerState } from '@zonofi/seller-rtk-store';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../colors';
import { ArrowBack } from '../../Icons';
import { SVGS } from '../../Assets';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext } from '@zonofi/shared';

const ReminderHeader = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { setIsManageReminders, setShowReminderMethod, deleteReminder } = props;
  const customerState = useAppSelector(getCustomerState);
  const reminderPayload = customerState?.reminderPayload;
  const isEnable = reminderPayload?.inviteIds?.length > 0;

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        backgroundColor: theme.linearGradient.primary,
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between',
        height: '8vh',
      }}
    >
      <View style={styles.titleContainer}>
        <TouchableOpacity
          onPress={() => {
            setIsManageReminders(false);
          }}
        >
          <ArrowBack color={theme.text.primary} />
        </TouchableOpacity>
        <Text
          style={[
            styles.headerText,
            {
              color: theme.text.primary,
            },
          ]}
        >
          Manage Reminders
        </Text>
      </View>
      <View style={styles.rightContainer}>
        <LinearGradient
          colors={isEnable ? ['#50C9FF', '#007AB2'] : ['#34353E', '#34353E']}
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}
          style={styles.editStyle}
        >
          <TouchableOpacity
            disabled={!isEnable}
            style={styles.edit}
            onPress={() => {
              setShowReminderMethod(true);
            }}
          >
            <Text
              style={[
                styles.editText,
                { color: !isEnable ? '#909195' : '#FFFFFF' },
              ]}
            >
              Edit
            </Text>
          </TouchableOpacity>
        </LinearGradient>
        <TouchableOpacity
          disabled={!isEnable}
          style={[styles.deleteStyle, { backgroundColor: '#34353E' }]}
          onPress={() => {
            deleteReminder();
          }}
        >
          <img src={isEnable ? SVGS.DeleteEnabled : SVGS.Delete} alt="" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  titleContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 20,
    width: '30%',
  },
  headerText: {
    letterSpacing: 0,
    textAlign: 'left',
    opacity: 1,
    fontSize: '20rem',
    lineHeight: '24rem',
    fontWeight: 'bold',
    marginLeft: '10rem',
  },
  rightContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    justifyContent: 'flex-end',
  },
  deleteStyle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '36rem',
    width: '40rem',
    borderRadius: 6,
    marginRight: '10rem',
    marginLeft: '5rem',
  },
  editStyle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '36rem',
    width: '80rem',
    borderRadius: 6,
    marginRight: '10rem',
    marginLeft: '5rem',
  },
  edit: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    borderRadius: 6,
  },
  editText: {
    fontSize: '12rem',
    lineHeight: '14rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
  },
});

export default ReminderHeader;
