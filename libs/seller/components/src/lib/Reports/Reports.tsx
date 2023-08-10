import moment from 'moment';
import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Header } from './Header';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

const Reports = () => {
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
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.gradientContainer}
    >
      <View style={styles.headerContainer}>
        <Header />
      </View>
      <View style={styles.container}>
        <View style={styles.section}>
          <Text
            style={[
              styles.heading,
              {
                color: theme.text.primary,
              },
            ]}
          >
            Collection Reports
          </Text>
          <View style={styles.buttonContainer}>
            {renderButton('Collection by team members', () => {
              navigate(
                '/admin/payments/daybook/teamCollection?isDaybook=false'
              );
            })}
            {renderButton(
              'Collection summary',
              () =>
                navigate(
                  `/admin/payments/daybook/collection?endDate=${moment().format(
                    'DD-MM-YYYY'
                  )}&selectedId=Today&startDate=${moment().format(
                    'DD-MM-YYYY'
                  )}`
                ),
              true
            )}
            {renderButton('Cheques to be deposited', () =>
              navigate(
                `/admin/payments/daybook/deposited?endDate=${moment().format(
                  'DD-MM-YYYY'
                )}&selectedId=Today&startDate=${moment().format('DD-MM-YYYY')}`
              )
            )}
          </View>
        </View>
        <View style={styles.section}>
          <Text
            style={[
              styles.heading,
              {
                color: theme.text.primary,
              },
            ]}
          >
            Outstanding Reports
          </Text>
          <View style={styles.buttonContainer}>
            {renderButton('Due by routes', () =>
              navigate('/admin/payments/daybook/dueByRoute?isDaybook=false')
            )}
            {renderButton(
              'Due by customers',
              () =>
                navigate(
                  `/admin/payments/daybook/dueByCustomerReport?isDaybook=false`
                ),
              true
            )}
            {renderButton('Outstanding summary', () =>
              navigate(
                `/admin/payments/daybook/due?endDate=${moment().format(
                  'DD-MM-YYYY'
                )}&selectedId=Today&startDate=${moment().format('DD-MM-YYYY')}`
              )
            )}
          </View>
          <View style={styles.buttonContainer}>
            {renderButton('Customer ledger summary', () => {
              navigate(
                `/admin/payments/daybook/customerLedgerSummary?isDaybook=false`
              );
            })}
            {renderButton(
              'Outstanding summary of team members',
              () => {
                navigate(
                  `/admin/payments/daybook/teamMemberOutstandingSummary?isDaybook=false`
                );
              },
              true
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

export default Reports;
