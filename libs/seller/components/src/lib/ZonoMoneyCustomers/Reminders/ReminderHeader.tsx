import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../colors';
import { ArrowBack } from '../../Icons';
import { SVGS } from '../../Assets';
import LinearGradient from 'react-native-linear-gradient';

const ReminderHeader = (props) => {
  let { setIsManageReminders, setShowReminderMethod, deleteReminder } = props;
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        backgroundColor: Colors.zonoPrimaryDark,
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between',
      }}
    >
      <View style={styles.titleContainer}>
        <TouchableOpacity
          onPress={() => {
            setIsManageReminders(false);
          }}
        >
          <ArrowBack color={Colors.zonoWhite} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Manage Reminders</Text>
      </View>
      <View style={styles.rightContainer}>
        <LinearGradient
          colors={['#50C9FF', '#007AB2']}
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}
          style={styles.editStyle}
        >
          <TouchableOpacity
            style={styles.edit}
            onPress={() => {
              setShowReminderMethod(true);
            }}
          >
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </LinearGradient>
        <TouchableOpacity
          style={styles.deleteStyle}
          onPress={() => {
            deleteReminder();
          }}
        >
          <img src={SVGS.Delete} color="#FFFFFF" />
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
    color: Colors.zonoWhite,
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
    backgroundColor: '#34353E',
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
    color: Colors.zonoWhite,
  },
});

export default ReminderHeader;
