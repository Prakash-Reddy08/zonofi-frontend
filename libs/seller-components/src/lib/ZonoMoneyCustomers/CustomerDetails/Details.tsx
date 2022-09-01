import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment-timezone';
import { useAppSelector } from '../../../Hooks/useReduxHook';
import { customerOperations } from '../../../State/Ducks/Customers';
import { connect } from 'react-redux';
import { useLinkTo } from '@react-navigation/native';
import { getCustomerState } from '../../../State/Ducks/Customers/customersSlice';
const Details = (props) => {
  const linkTo = useLinkTo();
  const customerState = useAppSelector(getCustomerState);

  const selectedId = customerState?.inviteId;
  const customer = customerState?.data[selectedId];

  const editProfile = () => {
    linkTo(`/admin/invites/addcustomers?id=${selectedId}`);
  };
  const address = JSON.parse(customer?.physicalAddress);

  const details = (title, value) => {
    return (
      <View style={styles.detailsText}>
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.valueText}>{value}</Text>
      </View>
    );
  };
  return (
    <View style={styles.customerDetails}>
      <View style={styles.profileContainer}>
        <View style={styles.titleContainer}>
          <View style={styles.address}>
            <Text style={styles.name}>{customer?.companyName ?? ''}</Text>
            <View style={styles.locationDetails}>
              <Text style={styles.location}>
                {address?.address1 ? `${address?.address1}, ` : ''}
                {address?.address2 ? `${address?.address2}, ` : ''}
                {customer?.cityName ? `${customer?.cityName} ` : ''}
                {customer?.postalCode ? `- ${customer?.postalCode}` : ''}
              </Text>
              {/* <TouchableOpacity
                disabled={true}
                onPress={() => {}}
                style={styles.locationDetails}>
                <Text style={styles.mapViewText}>View On Map</Text>
                <img src={arrowNavigate} style={{ marginLeft: 5 }} />
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
        <TouchableOpacity onPress={() => editProfile()} style={styles.button}>
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.detailsContainer}>
        {details('Customer Code', customer?.distributorCode ?? '-')}
        <View style={styles.detailsText}>
          <Text style={styles.titleText}>Conatct Number</Text>
          <View style={styles.phoneNumber}>
            <Text style={styles.valueText}>
              {customer?.phone?.slice(3) ?? '-'}
            </Text>
            {/* <Info /> */}
          </View>
        </View>
        {details(
          'Total Outstanding',
          `₹ ${customer?.partyAccountBook?.outStandingBalance ?? 0}`,
        )}
        {details(
          'Last Due Invoice',
          `₹ ${
            customer?.partyAccountBook?.dueInvoice?.invoiceAmount ?? 0
          } on ${moment(
            customer?.partyAccountBook?.dueInvoice?.createdDate,
          ).format('Do MMM')}`,
        )}
        {details(
          'Last Payment Amount & Date',
          `₹ ${
            customer?.partyAccountBook?.lastPayment?.amountPaid ?? 0
          } on ${moment(
            customer?.partyAccountBook?.lastPayment?.createdDate,
          ).format('Do MMM')}`,
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  customerDetails: {
    width: '100%',
    height: '18%',
    minHeight: '120rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '1.5%',
    backgroundColor: '#21222B',
    borderRadius: 6,
  },
  profileContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: '15rem',
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  customAvatar: {
    width: '40rem',
    height: '40rem',
    borderRadius: '20rem',
    marginLeft: 10,
    marginRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
  },
  detailsText: {
    display: 'flex',
    flexDirection: 'column',
  },
  titleText: {
    fontSize: '12rem',
    lineHeight: '25rem',
    color: '#909195',
    fontFamily: 'Fira Sans',
  },
  valueText: {
    fontSize: '14rem',
    lineHeight: '17rem',
    fontFamily: 'Fira Sans',
    color: Colors.zonoWhite,
    opacity: 1,
    marginRight: 5,
  },
  titleContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: '70%',
  },
  name: {
    fontSize: '20rem',
    color: Colors.zonoWhite,
    fontFamily: 'Fira Sans',
    fontWeight: 600,
    marginBottom: '4rem',
  },
  address: {
    display: 'flex',
    flexDirection: 'column',
  },
  location: {
    fontSize: '16rem',
    lineHeight: '18rem',
    color: '#909195',
    fontFamily: 'Fira Sans',
    marginRight: 10,
  },
  locationDetails: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  mapViewText: {
    fontSize: '12rem',
    color: '#99CFF6',
    fontFamily: 'Fira Sans',
    letterSpacing: 0,
  },
  phoneNumber: {
    display: 'flex',
    flexDirection: 'row',
  },
  button: {
    width: '88rem',
    height: '28rem',
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(146,149,165,0.2)',
  },
  buttonText: {
    fontSize: '12rem',
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: Colors.zonoWhite,
    textTransform: 'capitalize',
  },
  status: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '28rem',
    backgroundColor: '#2F4445',
    padding: 10,
    borderRadius: 4,
    marginLeft: '20rem',
  },
  statusText: {
    fontSize: '10rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    color: '#00C17F',
    letterSpacing: 1,
  },
});

const mapStateToProps = (state) => {
  return {
    getCustomers: customerOperations.getCustomerState(state),
  };
};

export default connect(mapStateToProps, null)(Details);
