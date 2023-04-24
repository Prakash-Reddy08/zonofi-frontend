import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';

// removed seller store

// import { dispatch } from '@zonofi/seller-store';

export default ({
  isGSTCredentialProvided,
  deleteAllProgressInvoices,
  handleUpload,
}) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
      <Icon
        type="feather"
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
          { color: '#9295a5', lineHeight: 25 },
        ]}
      >
        You do not have any invoices.
      </Text>
      <Text
        style={[
          fonts.regular,
          fontSize.h4,
          { color: '#9295a5', lineHeight: 25 },
        ]}
      >
        To get started, upload new invoice.
      </Text>
      <TouchableOpacity
        onPress={() => {
          // dispatch(deleteAllProgressInvoices());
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
        }}
      >
        <Icon type="antdesign" name="upload" size={16} color="#fff" />
        <Text
          style={[
            fonts.semiBold,
            fontSize.p0,
            { color: colors.white, paddingLeft: 8 },
          ]}
        >
          Upload Invoice
        </Text>
      </TouchableOpacity>
    </View>
  );
};
