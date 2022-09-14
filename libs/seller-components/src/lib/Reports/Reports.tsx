//todo
import { Entypo } from '@expo/vector-icons';
import { useLinkTo } from '@react-navigation/native';
import moment from 'moment';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';
import { Header } from './Header';

const Reports = (props) => {
  const linkTo = useLinkTo();

  const renderButton = (text: string, onPress: () => void) => {
    return (
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>{text}</Text>
        <Icon type="entypo" name="chevron-right" color="#9395A4" size={20} />
      </TouchableOpacity>
    );
  };
  return (
    <LinearGradient
      colors={['#21222B', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.gradientContainer}
    >
      <View style={styles.headerContainer}>
        <Header />
      </View>
      <View style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.heading}>Collection Reports</Text>
          <View style={styles.buttonContainer}>
            {renderButton('Payment Collected By Team', () => {})}
            {renderButton('Payment Collection Summary', () =>
              linkTo(
                `/admin/payments/daybook/collection?endDate=${moment().format(
                  'DD-MM-YYYY'
                )}&selectedId=Today&startDate=${moment().format('DD-MM-YYYY')}`
              )
            )}
            {renderButton('Cheque Deposited', () =>
              linkTo(
                `/admin/payments/daybook/deposited?endDate=${moment().format(
                  'DD-MM-YYYY'
                )}&selectedId=Today&startDate=${moment().format('DD-MM-YYYY')}`
              )
            )}
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.heading}>Outstanding Reports</Text>
          <View style={styles.buttonContainer}>
            {renderButton('Outstanding Route', () => {})}
            {renderButton('Outstanding Customers', () => {})}
            {renderButton('Outstanding Summary', () =>
              linkTo(
                `/admin/payments/daybook/due?endDate=${moment().format(
                  'DD-MM-YYYY'
                )}&selectedId=Today&startDate=${moment().format('DD-MM-YYYY')}`
              )
            )}
          </View>
        </View>
      </View>
    </LinearGradient>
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
    justifyContent: 'space-between',
    marginTop: '1%',
  },
  button: {
    width: '32%',
    backgroundColor: '#21222B',
    borderRadius: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '1%',
    flexDirection: 'row',
    paddingVertical: '1.5%',
  },
  buttonText: { fontFamily: 'Fira Sans', fontSize: 14, color: '#FFFFFF' },
});

const mapDispatchToProps = {};

const mapStateToProps = () => {};

export default connect(mapStateToProps, mapDispatchToProps)(Reports);
