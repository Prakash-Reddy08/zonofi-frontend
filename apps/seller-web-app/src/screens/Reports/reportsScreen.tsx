import moment from 'moment';
import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import {
  GaugeChart,
  OTIFChart,
  ReceiveOrderChart,
} from 'libs/seller/components/src/lib/Dashboards';

const NewReports = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const renderButton = (text: string, onPress: () => void, posMid = false) => {
    return (
      <TouchableOpacity
        style={[
          styles.button,
          posMid && { marginHorizontal: '2%' },
          {
            backgroundColor: theme.button.primary,
          },
        ]}
        onPress={onPress}
      >
        <Text style={[styles.buttonText, { color: theme.text.primary }]}>
          {text}
        </Text>
        <Icon name="chevron-right" type={'entypo'} color="#9395A4" size={20} />
      </TouchableOpacity>
    );
  };
  return (
    <>
      <View style={{ width: '100%', padding: 15 }}>
        <Text
          style={[
            {
              paddingVertical: 20,
              textAlign: 'center',
              color: '#FF0000',
              backgroundColor: '#FFD9D9',
              borderRadius: 4,
            },
            { ...theme.fontConfig.segoeUISemiBold, fontSize: 16 },
          ]}
        >
          Please note that the following reports are based on sample data and do
          not reflect actual working results. We are working on it and will be
          live soon.
        </Text>
      </View>
      <View
        style={{
          width: '100%',
          padding: 15,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <View>
          <Text style={[{ ...theme.fontConfig.segoeUISemiBold, fontSize: 24 }]}>
            OTIF Report
          </Text>
        </View>
        <div
          style={{
            display: 'grid',
            gap: 20,
            gridTemplateColumns: '49% 49%',
            justifyContent: 'space-between',
            overflowY: 'auto',
            marginTop: 15,
          }}
        >
          {/* <GaugeChart /> */}
          <OTIFChart />
          <GaugeChart />
          <ReceiveOrderChart />
        </div>
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  gradientContainer: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
  },
  headerContainer: {
    height: '8.75%',
    zIndex: 9999,
  },
  container: { paddingVertical: '1%', paddingHorizontal: '2%' },
  section: { paddingTop: '1%', paddingBottom: '1%' },
  heading: {
    fontFamily: 'Fira Sans',
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: '1%',
  },
  button: {
    width: '32%',
    borderRadius: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '1%',
    flexDirection: 'row',
    paddingVertical: '1.5%',
  },
  buttonText: { fontFamily: 'Fira Sans', fontSize: 14, color: '#FFFFFF' },
});

export default NewReports;
