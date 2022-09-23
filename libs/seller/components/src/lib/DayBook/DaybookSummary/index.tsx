import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../colors';
import CircularProgress from './CircularProgress';

interface DaybookSummaryProps {}

export const DaybookSummary: React.FC<DaybookSummaryProps> = () => {
  const display = (title: string, value: number, highlight = false) => {
    return (
      <View>
        <Text
          style={{
            fontFamily: 'Fira Sans',
            fontSize: 32,
            fontWeight: '400',
            color: Colors.zonoWhite,
          }}
        >
          {value}
        </Text>
        <Text
          style={{
            fontFamily: 'Fira Sans',
            fontSize: 12,
            fontWeight: '400',
            color: Colors.zonoWhite,
          }}
        >
          {title}
        </Text>
        {highlight && (
          <View
            style={{
              backgroundColor: Colors.iguanaGreen,
              height: 2,
              marginVertical: 5,
            }}
          />
        )}
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <View
        style={{
          width: '70%',
          height: '70%',
          flexDirection: 'row',
          justifyContent: 'space-around',
        }}
      >
        <View style={{ justifyContent: 'space-between' }}>
          {display('Collected Amount', 18500, true)}
          {display('No Of Customer', 23)}
        </View>
        <View style={styles.verticalDivider} />
        <View style={{ justifyContent: 'space-between' }}>
          {display('Due Amount', 5000)}
          {display('Invoice Cleared', 25)}
        </View>
        <View style={styles.verticalDivider} />
        <View style={{ justifyContent: 'space-between' }}>
          {display('Today’s Target', 23500)}
          {display('Check In', 22)}
        </View>
      </View>
      <View
        style={{
          width: '20%',
          height: '90%',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress percent={40} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    height: '25%',
    width: '100%',
    backgroundColor: Colors.zonoPrimaryDark,
    marginBottom: 10,
    flexDirection: 'row',
    paddingHorizontal: 30,
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 160,
  },
  verticalDivider: {
    backgroundColor: Colors.whiteOpacity10,
    width: 2,
    height: '75%',
    alignSelf: 'center',
  },
});
