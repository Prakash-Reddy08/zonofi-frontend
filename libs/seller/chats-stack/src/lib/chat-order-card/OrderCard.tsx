import React from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
// import { useNavigation } from '@react-navigation/native';
import {
  COMMUNICATION_WEB_APP_ROUTES,
  imageTitle,
  isWeb,
} from '@zonofi/shared';
import { ProgressiveDocuments, CustomAvatar } from '../../lib';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { useNavigate } from 'react-router-dom';
import { dispatch, updateChannelNavigation } from '@zonofi/seller-rtk-store';

export const OrderCard = (props) => {
  const { currentMessage, modeType } = props;
  console.log(currentMessage, 'currentMessage');
  // const navigation = useNavigation();
  const navigate = useNavigate();
  const navigateToOrderDetailsScreen = () => {
    //TO-DO
    if (!isWeb()) {
      //@ts-ignore
      // navigation.navigate(SELLER_NATIVE_APP_ROUTES.MICROAPP_STACK, {
      //   screen: SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN,
      //   params: {
      //     orderId: currentMessage?.data?.orderId,
      //     channelId: currentMessage.cId,
      //   },
      // });
    } else {
      dispatch(updateChannelNavigation(`order`));
      navigate(
        `${COMMUNICATION_WEB_APP_ROUTES.ORDER_DETAILS_SCREEN}?oid=${currentMessage?.data?.orderId}`
      );
    }
  };
  //@ts-ignore
  const calculateTimeLeft = () => {
    const startTime = moment(new Date()).format('HH:mm:ss');
    const endTime = currentMessage?.data?.orderConfirmationETA;
    if (startTime < endTime) {
      const timeLeft = moment
        .utc(moment(endTime, ' HH:mm:ss').diff(moment(startTime, ' HHm:ss')))
        .format('HH:mm');
      return timeLeft;
    }
  };
  const [counter, setCounter] = React.useState(0);
  const [timeLeft, setTimeLeft] = React.useState(calculateTimeLeft());

  React.useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setTimeout(() => {
      setCounter(counter + 1);
    }, 60000);
    // Clear timeout if the component is unmounted
    return () => clearTimeout(timer);
  }, [counter]);

  // let startTime = moment(new Date()).format('HH:mm:ss');
  // let endTime = currentMessage?.data?.orderConfirmationETA;
  // let timeLeft = moment
  //   .utc(moment(endTime, ' HH:mm:ss').diff(moment(startTime, ' HHm:ss')))
  //   .format('HH:mm');

  const theme = useTheme() as any;
  const { fonts, colors, fontSize } = theme;

  // const statusBilled = currentMessage.data.status;
  const eventStatus = currentMessage?.data?.eventStatus ?? '';

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row' }}>
        {currentMessage?.user?.profilePic ? (
          <Image
            source={{ uri: currentMessage?.user?.profilePic }}
            style={[styles.imageStyle]}
          />
        ) : (
          <CustomAvatar
            style={[styles.imageStyle]}
            userName={currentMessage?.user?.firstName}
            source={''}
            title={imageTitle(currentMessage?.user?.firstName ?? 'o', 1)}
          />
        )}
        <View style={[styles.line, { backgroundColor: '#1ec17f' }]} />
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={[fonts.semiBold, fontSize.p1, { color: colors.white }]}
            >
              {currentMessage?.user?.firstName}
            </Text>
            <Text
              style={[
                fonts.semiBold,
                fontSize.p0,
                { color: '#9295a5', letterSpacing: 1.2, marginTop: 1 },
              ]}
            >
              {' '}
              •{' '}
            </Text>
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                { color: '#9295a5', letterSpacing: 1.2 },
              ]}
            >
              {moment(new Date(currentMessage.cAt)).format('hh:mm A')}
            </Text>
          </View>
          <View style={{ flex: 0.9 }}>
            <Text style={[fonts.regular, fontSize.p2, { color: colors.white }]}>
              {currentMessage?.text}
            </Text>
          </View>
        </View>
      </View>
      {eventStatus == 'ICE' ? (
        <TouchableOpacity
          style={{
            position: 'relative',
            marginLeft: 57,
            top: '6%',
          }}
        >
          <ProgressiveDocuments {...props} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.orderItemView}
          onPress={navigateToOrderDetailsScreen}
        >
          <View style={styles.topView}>
            <View style={{ width: '61%' }}>
              <Text style={[fontSize.p1, fonts.regular, { color: '#a1a3b4' }]}>
                Po No.{' '}
                {currentMessage?.data?.suggestedOrderNumber
                  ? currentMessage?.data?.suggestedOrderNumber
                  : currentMessage?.data?.refOrderNumber}
              </Text>
              {['PaymentAuthorized', 'Modifying'].includes(
                currentMessage?.data?.status
              ) ? (
                <Text
                  style={[fontSize.p1, fonts.regular, { color: '#a1a3b4' }]}
                >
                  Time left • {timeLeft}
                </Text>
              ) : null}
            </View>
            <View
              style={{
                width: '39%',
                alignItems: 'flex-end',
                justifyContent: 'center',
                marginLeft: 3,
              }}
            >
              <View
                style={[
                  styles.statusButton,
                  {
                    backgroundColor: [
                      'PaymentAuthorized',
                      'Modifying',
                    ].includes(currentMessage?.data?.status)
                      ? '#1e3334'
                      : currentMessage?.data?.status === 'Cancelled'
                      ? '#36282e'
                      : '#2d2e38',
                  },
                ]}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p10,
                    {
                      color: ['PaymentAuthorized', 'Modifying'].includes(
                        currentMessage?.data?.status
                      )
                        ? '#00c17f'
                        : currentMessage?.data?.status === 'Cancelled'
                        ? '#e85b49'
                        : '#9295a5',
                      letterSpacing: 1,
                      textTransform: 'uppercase',
                    },
                  ]}
                >
                  {['PaymentAuthorized', 'Modifying'].includes(
                    currentMessage?.data?.status
                  )
                    ? 'Active'
                    : currentMessage?.data?.status === 'WaitingForCNF'
                    ? 'waiting for Confirmation'
                    : ''}
                    {/* currentMessage?.data?.status */}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.bottomView}>
            <Text style={[fonts.regular, fontSize.p2, { color: colors.white }]}>
              ₹{' '}
              {currentMessage?.data?.totalWithTax
                .toString()
                .replace(/(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g, '$1,')}{' '}
              • {currentMessage?.data?.itemCount} Items
            </Text>
            <Icon
              type="evilicon"
              name="arrow-right"
              size={24}
              color="#4a4c57"
            />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    marginHorizontal: '15rem',
    flex: 1,
    // marginVertical: '5rem',
  },
  imageStyle: {
    width: '40rem',
    height: '40rem',
    borderRadius: '20rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '2rem',
    // backgroundColor: '#1ec17f',
  },
  line: {
    height: '40rem',
    width: '2rem',
    marginLeft: '10rem',
    marginRight: '10rem',
    marginTop: '1rem',
  },
  orderItemView: {
    marginRight: '15rem',
    borderWidth: 1,
    borderColor: '#21222b',
    marginLeft: '55rem',
    marginVertical: '15rem',
    borderRadius: '6rem',
  },
  topView: {
    flexDirection: 'row',
    paddingHorizontal: '10rem',
    paddingVertical: '12rem',
    backgroundColor: '#21222b',
    // justifyContent: 'space-between',
  },
  statusButton: {
    // backgroundColor: '#1e3334',
    borderRadius: '4rem',
    paddingVertical: '3rem',
    // height: '26rem',
    // alignSelf: 'center',
    paddingHorizontal: '7rem',
    // maxWidth: '35%',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  bottomView: {
    flexDirection: 'row',
    paddingHorizontal: '11rem',
    paddingVertical: '15rem',
    justifyContent: 'space-between',
  },
});

export default OrderCard;
