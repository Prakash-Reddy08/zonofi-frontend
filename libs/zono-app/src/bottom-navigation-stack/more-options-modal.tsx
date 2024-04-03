import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Modal, Pressable } from 'react-native';
import { SVGS } from '../assets';
import { fonts, globalStyles } from '../styles';
import Divider from '../common/divider';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { ZONOAPPROUTES } from '../constants';
import { getUserData, store } from '@zonofi/seller-rtk-store';
import { InviteUserType } from '../types';

interface Props {
  isModalVisible?: boolean;
  handleClickBackdrop?: () => any;
  navigation?: any;
}

const NavigateToPrincipalSelection = (props) => {
  props.navigation.navigate(
    ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
    {
      screen: ZONOAPPROUTES.ZONO_DISTRIBUTOR_PRINCIPAL_SELECTION_SCREEN,
    }
  );
};

const NavigateToPromotions = (props) => {
  props.navigation.navigate(
    ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
    {
      screen: ZONOAPPROUTES.OFFERS_SCREEN,
    }
  );
};

const MoreOptionsPopup: React.FC<Props> = (props) => {
  const isSalesRoleEnabled =
    getUserData(store.getState())?.inviteUserType === InviteUserType.SALES;

  const ViewComponent = isSalesRoleEnabled
    ? MoreOptionsSalesView
    : MoreOptionView;
    
  return (
    <>
      {<ViewComponent {...props} />}
      {!isSalesRoleEnabled && (
        <Pressable
          style={[styles.backdrop]}
          onPress={props.handleClickBackdrop}
        />
      )}
    </>
  );
};

const MoreOptionView: React.FC<Props> = (props) => (
  <View style={[styles.container]}>
    <Pressable
      style={[styles.eachView, globalStyles.flexRowAlCenter]}
      onPress={() => {
        props.handleClickBackdrop();
        NavigateToPromotions(props);
      }}
    >
      <View>
        <SVGS.OfferLight />
      </View>
      <Text style={[styles.text, fonts.ttHovesMedium]}>
        View Offers / Promotions
      </Text>
    </Pressable>
    <Divider style={{ backgroundColor: '#F1F2F4', opacity: 0.7 }}></Divider>

    <Pressable
      style={[styles.eachView, globalStyles.flexRowAlCenter]}
      onPress={() => {
        props.handleClickBackdrop();
        NavigateToPrincipalSelection(props);
      }}
    >
      <View>
        <SVGS.PlaceOrderLight />
      </View>
      <Text style={[styles.text, fonts.ttHovesMedium]}>Place Order</Text>
    </Pressable>
  </View>
);

const MoreOptionsSalesView: React.FC<Props> = (props) => (
  <View style={[styles.container]}>
    {/* <Pressable
      style={[styles.eachView, globalStyles.flexRowAlCenter]}
      onPress={() => {
        props.handleClickBackdrop();
      }}
    >
      <Text style={[styles.text, fonts.ttHovesMedium]}>In Progress</Text>
    </Pressable> */}
  </View>
);

const styles = StyleSheet.create({
  mainContainer: {
    zIndex: 2,
    position: 'absolute',
    bottom: 95,
    width: '100%',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    zIndex: 2,
    position: 'absolute',
    bottom: 95,
    alignItems: 'center',
    justifyContent: 'center',
    width: SCREEN_WIDTH * 0.7,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 0,
  },
  eachView: {
    width: '100%',
    padding: 18,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#091E42',
    marginLeft: 10,
    fontSize: 16,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent black background
  },
  button: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 16,
    color: '#000',
  },
  modalButton: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 10,
  },
});

export default MoreOptionsPopup;
