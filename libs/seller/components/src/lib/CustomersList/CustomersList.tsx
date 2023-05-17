import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import CustomAvatar from '../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';

export default (props) => {
  const theme = useTheme() as any;

  const renderName = (name) => <Text style={styles.customerName}>{name}</Text>;
  const renderAddress = (address) => (
    <Text style={styles.customerAddress}>{address}</Text>
  );
  const renderInfoBox = ({ id, members }) => (
    <Text style={styles.infoBox}> {`${id}     |     ${members} members`} </Text>
  );

  const date = new Date()

  const renderSingleCustomer = (customer, index) => {
    const companyName = customer?.inviteDetails?.companyName ?? '';
    const isStatusPending = customer?.status === 'P';
    const avatarTitle = companyName?.match(/\b(\w)/g)?.join('') ?? '';

    return (
      <View key={index} style={styles.singleCustomer}>
        <CustomAvatar
          style={[styles.imageStyle]}
          userName={avatarTitle}
          source={''}
          title={imageTitle(avatarTitle, 2)}
        />
        <View>
          {renderName(companyName)}
          {renderAddress('South Mumbai, Mumbai Metro, West Zone')}
          {renderInfoBox({ id: '#123678222', members: 20 })}
        </View>
        <View style={styles.statusContainer}>
          {isStatusPending && (
            <Text style={styles.pendingInvite}>Invite Pending</Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={{ backgroundColor: theme.colors.bgColor1 }}>
      {props.list?.map(renderSingleCustomer)}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  imageStyle: {
    width: 62,
    height: 62,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginLeft: 7,
    marginTop: 14,
    marginBottom: 14,
    marginRight: 12,
  },
  singleCustomer: {
    backgroundColor: '#272d31',
    margin: 10,
    borderRadius: 4,
    flexDirection: 'row',
  },
  customerName: {
    marginTop: 14,
    color: 'white',
    fontSize: 18,
  },
  customerAddress: {
    color: '#cbcbcb',
    fontSize: 12,
  },
  infoBox: {
    backgroundColor: '#3e454a',
    marginTop: 7,
    fontSize: 10,
    lineHeight: 13,
    paddingTop: 1,
    paddingBottom: 2,
    color: '#98a5ac',
    borderRadius: 4,
    paddingLeft: 4,
  },
  statusContainer: {},
  pendingInvite: {
    marginTop: 35,
    color: '#ff7069',
    marginLeft: 20,
    width: 80,
    textAlign: 'justify',
  },
});
