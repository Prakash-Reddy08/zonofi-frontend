import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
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
import { colors, fonts, globalStyles } from '../styles';
import { Strings } from '../constants';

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

export const MoreOptionsPopup: React.FC<Props> = (props) => {
  return (
    <>
      {<OrderDetailsMoreOptions {...props} />}
      <Pressable
        style={[styles.backdrop, props.backDropStyles]}
        onPress={props.handleClickBackdrop}
      />
    </>
  );
};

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
          <Text style={[styles.text, fonts.ttHovesMedium]}>
            {Strings.ORDER_STATUS}
          </Text>
        </Pressable>
        <Divider
          style={{
            backgroundColor: colors['lightTheme'].background,
            opacity: 0.7,
          }}
        ></Divider>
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
      <Text style={[styles.text, fonts.ttHovesMedium]}>{Strings.DOWNLOAD}</Text>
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
    color: colors['lightTheme'].primaryTextBlack,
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
