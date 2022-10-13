//todo
import { useLinkTo } from '@react-navigation/native';
import moment from 'moment';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';
import { Header } from './Header';
import Icon from 'react-native-easy-icon';
import { getFiscalDates, updateDateFilters } from '../DayBook/helpers/helpers';
import {
  getUserPreferencesState,
  SelectedDateFilterType,
  useAppSelector,
} from '@zonofi/seller-store';

const Reports = (props) => {
  const linkTo = useLinkTo();
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[SelectedDateFilterType.DAYBOOK];

  const updateDaybookFilterInfo = () => {
    updateDateFilters(
      SelectedDateFilterType.TEAM_MEMBER_COLLECTION,
      moment(getFiscalDates().thisFiscalStart, 'YYYY-MM-DD').format(
        'DD/MM/YYYY'
      ),
      date.endDate,
      date.type
    );
  };
  const renderButton = (text: string, onPress: () => void, posMid = false) => {
    return (
      <TouchableOpacity
        style={[styles.button, posMid && { marginHorizontal: '2%' }]}
        onPress={onPress}
      >
        <Text style={styles.buttonText}>{text}</Text>
        <Icon name="chevron-right" type={'entypo'} color="#9395A4" size={20} />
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
            {renderButton('Collection by team members', () => {
              updateDaybookFilterInfo();
              linkTo('/admin/payments/daybook/teamCollection?isDaybook=false');
            })}
            {renderButton(
              'Collection summary',
              () =>
                linkTo(
                  `/admin/payments/daybook/collection?endDate=${moment().format(
                    'DD-MM-YYYY'
                  )}&selectedId=Today&startDate=${moment().format(
                    'DD-MM-YYYY'
                  )}`
                ),
              true
            )}
            {renderButton('Cheques to be deposited', () =>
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
            {renderButton('Due by routes', () =>
              linkTo('/admin/payments/daybook/dueByRoute?isDaybook=false')
            )}
            {renderButton(
              'Due by customers',
              () =>
                linkTo(
                  `/admin/payments/daybook/dueByCustomerReport?isDaybook=false`
                ),
              true
            )}
            {renderButton('Outstanding summary', () =>
              linkTo(
                `/admin/payments/daybook/due?endDate=${moment().format(
                  'DD-MM-YYYY'
                )}&selectedId=Today&startDate=${moment().format('DD-MM-YYYY')}`
              )
            )}
            {renderButton(
              'Customer ledger summary',
              () => {
                linkTo(
                  `/admin/payments/daybook/customerLedgerSummary?isDaybook=false`
                );
              },
              true
            )}
          </View>
          <View style={styles.buttonContainer}>
            {renderButton('Outstanding summary of team members', () => {
              linkTo(
                `/admin/payments/daybook/teamMemberOutstandingSummary?isDaybook=false`
              );
            })}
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
    width: '18.9%',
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
