import React, { useContext } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import { GaugeChart, OTIFChart, ReceiveOrderChart } from '../Dashboards';

const SalesReport = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <ScrollView>
      <View style={{ width: '100%', padding: 15 }}>
        <Text
          style={[
            {
              paddingVertical: 20,
              paddingHorizontal: 10,
              textAlign: 'center',
              color: '#FF0000',
              backgroundColor: '#FFD9D9',
              borderRadius: 4,
            },
            { ...theme.fontConfig.semiBold, fontSize: 16 },
          ]}
        >
          The reports presented here are generated using sample data and do not
          reflect real results. Our team is actively working on this to make
          them available in live mode shortly.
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
          <Text
            style={[
              {
                ...theme.fontConfig.bold,
                fontSize: 24,
                color: theme.text.primary,
              },
            ]}
          >
            Dashboard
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
    </ScrollView>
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

export default SalesReport;
