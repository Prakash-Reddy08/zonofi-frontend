/* eslint-disable no-debugger */
import React from 'react';
import { View, Text, Platform } from 'react-native';
import { SystemMessage } from '../SystemMessage';
import _ from 'lodash';
import moment from 'moment';
import { isWeb } from '@zonofi/seller-helpers';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

import OrderCard from '../BusinessCards/OrderCard';
import ClaimCard from '../BusinessCards/ClaimCard';

export const RenderSystemMessage = (props) => {
  const { user, navigation, channelItem, activeToolBar, modeType } = props;
  console.log('in render system message', props);
  let { currentMessage } = props;
  if (currentMessage.contentType === 'image') {
    currentMessage = { ...currentMessage };
    // if (currentMessage.localPath) {
    //   currentMessage.image = currentMessage.localPath;
    // } else {
    currentMessage.image = 'image';
    // }
  }

  //   const renderTicks = () => {
  //     if (currentMessage.user._id !== user._id) {
  //       return null;
  //     }

  //     let tickType;
  //     let status = currentMessage.status;
  //     const recipients = currentMessage.recipients.map((t) => t);

  //     if (recipients) {
  //       let delivered = true;
  //       recipients.forEach((t) => {
  //         if (t.status !== 'D' && t.contact._id !== user._id) {
  //           delivered = false;
  //         }
  //       });
  //       if (delivered) {
  //         status = 'delivered';
  //       }
  //     }

  //     if (currentMessage.user._id === user._id) {
  //       if (status === 'sent') {
  //         tickType = 'sent';
  //       } else if (status === 'delivered') {
  //         tickType = 'received';
  //       } else if (status === 'toBeSent') {
  //         tickType = 'pending';
  //       }
  //     }

  //     if (tickType) {
  //       return (
  //         <View
  //           style={{
  //             position: 'absolute',
  //             right: 10,
  //             top: 0,
  //             flexDirection: 'row',
  //           }}>
  //           <>
  //             {tickType === 'sent' && (
  //               <Icon
  //                 style={{marginRight: 5, color: colors.white, fontSize: 16}}
  //                 type="MaterialCommunityIcons"
  //                 name="check"
  //               />
  //             )}
  //             {tickType === 'received' && (
  //               <Icon
  //                 style={{marginRight: 5, color: '#8ed384', fontSize: 16}}
  //                 type="MaterialCommunityIcons"
  //                 name="check-all"
  //               />
  //             )}
  //             {tickType === 'pending' && (
  //               <Image
  //                 style={{
  //                   width: 12,
  //                   height: 12,
  //                   marginTop: 2,
  //                   marginRight: 3,
  //                 }}
  //                 source={require('../../../Images/toBeSent.png')}
  //               />
  //             )}
  //           </>
  //           <Text style={styles.time}>
  //             {moment(new Date(currentMessage.createdAt)).format('hh:mm A')}
  //             {'  '}
  //           </Text>
  //         </View>
  //       );
  //     }

  //     return null;
  //   };

  //@ts-ignore
  const renderTime = () => {
    if (currentMessage.user._id !== user._id) {
      console.log(currentMessage)
      debugger
      return (
        <Text style={styles.time}>
          {'  '}
          {moment(new Date(currentMessage.createdAt)).format('hh:mm A')}
          {'  '}
        </Text>
      );
    }
  };

  const renderCard = () => {
    console.log('currentMessage90709707', currentMessage);
    if (currentMessage.messageType === 'CLMC') {
      return (
        <View
          style={{
            backgroundColor: '#34353e',
            marginHorizontal: 25,
            alignSelf: 'center',
            minHeight: 22,
            borderRadius: 4,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: isWeb() ? '1%' : '2%',
          }}
        >
          <Text style={styles.textStyle}>{currentMessage.text}</Text>
        </View>
      );
    } else if (currentMessage.messageType === 'ORDR') {
      return <OrderCard currentMessage={currentMessage} modeType={modeType} />;
    } else if (
      currentMessage.messageType === 'CLM' ||
      currentMessage.messageType === 'CLMS'
    ) {
      return <ClaimCard currentMessage={currentMessage} modeType={modeType} />;
    }

    return <SystemMessage currentMessage={currentMessage} />;
  };

  const renderTimeView = () => {
    if (
      //   !["SDAC", "RJCT", "CTLG", "CONF", "PCON", "EXPI"].includes(
      //     currentMessage.messageType
      //   )
      true
    ) {
      return (
        <View>
          {/* {renderTicks()} */}
          {renderTime()}
        </View>
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* {renderTimeView()} */}
      <View style={{ marginTop: isWeb() ? 8 : 1 }}>{renderCard()}</View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    overflow: 'hidden',
    width: '100%',
    paddingVertical: '12rem',
    //margin: '5rem',
    alignSelf: 'center',
  },
  time: {
    fontSize: '12rem',
    color: '#fff',
    fontFamily: 'FiraSans-Regular',
  },
  textStyle: {
    fontSize: '12rem',
    color: '#fff',
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    alignItems: 'center',
    padding: '4rem',
    justifyContent: 'center',
  },
});
