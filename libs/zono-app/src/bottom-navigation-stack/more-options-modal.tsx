import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { getUserData, store } from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { SVGS } from '../assets';
import Divider from '../common/divider';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, fonts, globalStyles } from '../styles';
import { InviteUserType } from '../types';

interface Props {
  isModalVisible?: boolean;
  handleClickBackdrop?: () => any;
  navigation?: any;
  screen?: string;
  onOrderStatusClick?: () => any;
  onDownloadClick?: () => any;
  backDropStyles?: StyleProp<ViewStyle>;
  containerStyles?: StyleProp<ViewStyle>;
}

const navigateToPrincipalSelection = (props) => {
  props.navigation.navigate(
    ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
    {
      screen: ZONOAPPROUTES.ZONO_DISTRIBUTOR_PRINCIPAL_SELECTION_SCREEN,
    }
  );
};

const navigateToPromotions = (props) => {
  props.navigation.navigate(
    ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
    {
      screen: ZONOAPPROUTES.OFFERS_SCREEN,
    }
  );
};

const navigateToPendingInvoices = (props) => {
  props.navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
    screen: ZONOAPPROUTES.INVOICE_SCREEN,
    params: {
      isPending: true,
    },
  });
};

export const MoreOptionsPopup: React.FC<Props> = (props) => {
  const isSalesRoleEnabled =
    getUserData(store.getState())?.inviteUserType === InviteUserType.SALES;

  const ViewComponent = isSalesRoleEnabled
    ? MoreOptionsSalesView
    : props?.screen
    ? OrderDetailsMoreOptions
    : MoreOptionView;

  return (
    <>
      {<ViewComponent {...props} />}
      <Pressable
        style={[styles.backdrop, props.backDropStyles]}
        onPress={props.handleClickBackdrop}
      />
    </>
  );
};

const MoreOptionView: React.FC<Props> = (props) => (
  <View style={[styles.container, props?.containerStyles]}>
    <Pressable
      style={[styles.eachView, globalStyles.flexRowAlCenter]}
      onPress={() => {
        props.handleClickBackdrop();
        navigateToPromotions(props);
      }}
    >
      <View>
        <SVGS.OfferLight />
      </View>
      <Text style={[styles.text, fonts.ttHovesMedium]}>
        {Strings.VIEW_OFFERS_PROMOTIONS}
      </Text>
    </Pressable>
    <Divider style={{ backgroundColor: '#F1F2F4', opacity: 0.7 }}></Divider>

    <Pressable
      style={[styles.eachView, globalStyles.flexRowAlCenter]}
      onPress={() => {
        props.handleClickBackdrop();
        navigateToPrincipalSelection(props);
      }}
    >
      <View>
        <SVGS.PlaceOrderLight />
      </View>
      <Text style={[styles.text, fonts.ttHovesMedium]}>
        {Strings.PLACE_ORDER}
      </Text>
    </Pressable>
  </View>
);

const MoreOptionsSalesView: React.FC<Props> = (props) => (
  <View style={[styles.container, props?.containerStyles]}>
    <Pressable
      style={[styles.eachView, globalStyles.flexRowAlCenter]}
      onPress={() => {
        props.handleClickBackdrop();
        navigateToPendingInvoices(props);
      }}
    >
      <View>
        <SVGS.PlaceOrderLight />
      </View>
      <Text style={[styles.text, fonts.ttHovesMedium]}>
        {Strings.VIEW_PENDING_INVOICES}
      </Text>
    </Pressable>
  </View>
);

const OrderDetailsMoreOptions: React.FC<Props> = (props) => (
  <View style={[styles.container, props?.containerStyles]}>
    {props?.screen === 'orderDetails' && (
      <>
        <Pressable
          style={[styles.eachView, globalStyles.flexRowAlCenter]}
          onPress={() => {
            props.handleClickBackdrop();
            props?.onOrderStatusClick?.();
          }}
        >
          <View>
            <SVGS.OrderStatus />
          </View>
          <Text style={[styles.text, fonts.ttHovesMedium]}>Order Status</Text>
        </Pressable>
        <Divider style={{ backgroundColor: '#F1F2F4', opacity: 0.7 }}></Divider>
      </>
    )}

    <Pressable
      style={[styles.eachView, globalStyles.flexRowAlCenter]}
      onPress={() => {
        props.handleClickBackdrop();
        props?.onDownloadClick?.();
      }}
    >
      <View>
        <SVGS.DownloadArrow />
      </View>
      <Text style={[styles.text, fonts.ttHovesMedium]}>Download</Text>
    </Pressable>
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
