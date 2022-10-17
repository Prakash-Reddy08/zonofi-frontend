import React from 'react';
import { Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { useLinkTo } from '@react-navigation/native';

const ChequeBookPartyList = (props) => {
  const linkTo = useLinkTo();

  const gotoDetails = () => {
    linkTo(`/admin/chequebook/chequebookdetails`);
  };

  const gotoSearch = () => {
    linkTo(`/admin/chequebook/chequebooksearch`);
  };

  const gotoList = () => {
    linkTo(`/admin/chequebook/chequebookpartylist`);
  };

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ color: 'white' }}> ChequeBook search </Text>
      <Button onPress={gotoList}> ChequeBook List Screen </Button>
      <Button onPress={gotoDetails}> ChequeBook Details Screen </Button>
      <Button onPress={gotoSearch}> ChequeBook Search Screen </Button>
    </View>
  );
};

export default ChequeBookPartyList;
