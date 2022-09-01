import React, {useEffect, useState} from 'react';
import {Text, View, TouchableOpacity, Platform} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import {connect} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment';
import {Ionicons, Feather, AntDesign} from '@expo/vector-icons';
import {Button, useTheme} from 'react-native-paper';

import {dispatch} from '../../App';

export default ({
  isGSTCredentialProvided,
  deleteAllProgressInvoices,
  handleUpload,
}) => {
  const theme = useTheme() as any;
  const {colors, fonts, fontSize} = theme;

  return (
    <View
      style={{alignItems: 'center', justifyContent: 'center', flex: 1}}>
      <Feather
        name="file-text"
        size={60}
        color="#9295a5"
        style={{
          alignSelf: 'center',
          justifyContent: 'center',
          marginBottom: 25,
        }}
      />
      <Text
        style={[
          fonts.regular,
          fontSize.h4,
          {color: '#9295a5', lineHeight: 25},
        ]}>
        You do not have any invoices.
      </Text>
      <Text
        style={[
          fonts.regular,
          fontSize.h4,
          {color: '#9295a5', lineHeight: 25},
        ]}>
        To get started, upload new invoice.
      </Text>
      <TouchableOpacity
        onPress={() => {
          dispatch(deleteAllProgressInvoices());
          handleUpload();
        }}
        disabled={!isGSTCredentialProvided}
        style={{
          backgroundColor: '#34353e',
          width: 184,
          height: 34,
          borderRadius: 4,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 25,
          flexDirection: 'row',
        }}>
        <AntDesign name="upload" size={16} color="#fff" />
        <Text
          style={[
            fonts.semiBold,
            fontSize.p0,
            {color: colors.white, paddingLeft: 8},
          ]}>
          Upload Invoice
        </Text>
      </TouchableOpacity>
    </View>

  )
}