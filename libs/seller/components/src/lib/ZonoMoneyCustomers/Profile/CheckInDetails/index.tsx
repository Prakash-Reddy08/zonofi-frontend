import React, { useContext, useEffect } from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  useAppSelector,
  getCustomerState,
  useLazyGetCheckinDetailsQuery,
  getInviteId,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { EmptyStateView } from '../../EmptyStateView';
import { SVGS } from '../../../Assets';
import moment from 'moment-timezone';
import { ThemeContext } from '@zonofi/shared';

const CheckInDetails = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const customerState = useAppSelector(getCustomerState);
  const selectedId = useAppSelector(getInviteId) ?? customerState?.inviteId;
  const customer = customerState?.customers[selectedId];
  const [fetchCheckinDetails] = useLazyGetCheckinDetailsQuery();

  const address = customer?.physicalAddress
    ? JSON.parse(customer?.physicalAddress)
    : {};
  console.log(customer);

  useEffect(() => {
    if (customerState?.inviteId) {
      fetchCheckinDetails({ customerId: customerState?.inviteId });
    }
  }, [customerState?.inviteId]);

  const displayDetails = (title, value, viewText = '') => {
    return (
      <View style={styles.dataContainer}>
        <Text style={styles.titleStyle}>{title}</Text>
        {viewText.length > 0 ? (
          <View style={styles.viewDetails}>
            <Text style={styles.valueStyle}>{value}</Text>
            {/* <TouchableOpacity
              disabled={true}
              onPress={() => {}}
              style={styles.locationDetails}>
              <Text style={styles.mapViewText}>{viewText}</Text>
              <img
                src={arrowNavigate}
                style={{ marginLeft: 5, height: 12, width: 12 }}
              />
            </TouchableOpacity> */}
          </View>
        ) : (
          <Text style={styles.valueStyle}>{value}</Text>
        )}
      </View>
    );
  };

  return (
    <View style={styles.companyDetails}>
      <View style={{ width: '62%' }}>
        <View style={styles.cardTitle}>
          <Text
            style={[
              styles.title,
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            Check-In Details
          </Text>
          <View style={styles.highLight} />
        </View>

        {_.isEmpty(customer?.visits) ? (
          <View
            style={{
              marginLeft: '30%',
              width: '100%',
            }}
          >
            <EmptyStateView
              link={SVGS?.LocationIcon}
              title={
                'A field team member has not yet recorded a visit to a customer'
              }
            />
          </View>
        ) : (
          <View style={styles.detailsContainer}>
            <View style={styles.section}>
              <Text
                style={{
                  justifyContent: 'center',
                  marginTop: '6%',
                }}
              >
                {displayDetails(
                  'No Of Visits',
                  `${
                    (customer?.visits && customer?.visits?.length) ?? '0'
                  } Visits`,
                  'View'
                )}
              </Text>
              <Text
                style={{
                  justifyContent: 'center',
                  marginTop: '8%',
                }}
              >
                {displayDetails(
                  'Last Visit Details',
                  moment(
                    customer?.visits && customer?.visits[0]?.visitedDateTime
                  ).format('Do MMM, YYYY, hh:mm A') ?? ' '
                )}
              </Text>
            </View>
          </View>
        )}
      </View>
      <View
        style={{
          marginTop: '-3%',
          width: '37%',
          height: '0.4%',
        }}
      >
        {!_.isEmpty(customer?.visits) && (
          <img src={SVGS.CheckIn} height="301px" width="201px" alt="" />
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  companyDetails: {
    height: '50%',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  title: {
    fontSize: '16rem',
    lineHeight: '19rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingTop: '10rem',
    paddingBottom: '10rem',
  },
  section: {
    display: 'flex',
  },
  dataContainer: {
    display: 'flex',
    flexDirection: 'column',
  },
  titleStyle: {
    fontSize: '12rem',
    color: '#909195',
    fontFamily: 'Fira Sans',
    marginBottom: '3rem',
  },
  valueStyle: {
    fontSize: '14rem',
    color: Colors.zonoWhite,
    fontFamily: 'Fira Sans',
  },
  highLight: {
    height: 2,
    backgroundColor: '#00C17F',
    width: '118rem',
  },
  cardTitle: {
    display: 'flex',
    flexDirection: 'column',
  },
  viewDetails: {
    display: 'flex',
    flexDirection: 'row',
  },
  locationDetails: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
  },
  mapViewText: {
    fontSize: '12rem',
    color: '#99CFF6',
    fontFamily: 'Fira Sans',
    letterSpacing: 0,
  },
});

export default CheckInDetails;
