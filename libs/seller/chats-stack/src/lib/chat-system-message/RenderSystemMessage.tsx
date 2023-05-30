import React, { useContext } from 'react';
import { View, Text, Platform, StyleSheet } from 'react-native';
import { SystemMessage, OrderCard, ClaimCard } from '../../lib';
import _ from 'lodash';
import { ThemeContext } from '@zonofi/shared';
import moment from 'moment';
import { isWeb } from '@zonofi/shared';

export const RenderSystemMessage = (props) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  console.log(props, 'propspropsprops');
  // const { user, modeType } = props;
  // console.log('in render system message', props);
  const { currentMessage } = props;
  // if (currentMessage.type === 'image') {
  //   currentMessage = { ...currentMessage };
  //   // if (currentMessage.localPath) {
  //   //   currentMessage.image = currentMessage.localPath;
  //   // } else {
  //   currentMessage.image = 'image';
  //   // }
  // }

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
  // const renderTime = () => {
  //   if (currentMessage.user._id !== user._id) {
  //     return (
  //       <Text style={styles.time}>
  //         {'  '}
  //         {moment(new Date(currentMessage.createdAt)).format('hh:mm A')}
  //         {'  '}
  //       </Text>
  //     );
  //   }
  // };

  const renderCard = () => {
    console.log('currentMessage90709707', currentMessage);
    if (currentMessage.type === 'CLMC' || currentMessage.sType === 'CLMA') {
      return (
        <View
          style={{
            backgroundColor: theme.enableEdit ? '#34353e' : '#DFE0E0',
            marginHorizontal: 25,
            alignSelf: 'center',
            minHeight: 22,
            borderRadius: 4,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: isWeb() ? '1%' : '2%',
          }}
        >
          <Text style={[  styles.textStyle, { color: ( theme.enableEdit? '#fff' : '#808285' )}]}>{currentMessage.text}</Text>
        </View>
      );
    } else if (
      currentMessage.type === 'ORDR' ||
      currentMessage.sType === 'ORDR'
    ) {
      return (
        <OrderCard currentMessage={currentMessage} modeType={'modeType'} />
      );
    } else if (
      currentMessage.type === 'CLM' ||
      currentMessage.type === 'CLMS' ||
      currentMessage.sType === 'CLMS' ||
      currentMessage.sType === 'CLM'
    ) {
      return (
        <ClaimCard currentMessage={currentMessage} modeType={'modeType'} />
      );
    }

    return <SystemMessage currentMessage={currentMessage} />;
  };

  return (
    <View style={styles.container}>
      {/* {renderTimeView()} */}
      <View style={{ marginTop: isWeb() ? 8 : 1 }}>{renderCard()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    width: '100%',
    paddingVertical: 12,
    //margin: '5rem',
    alignSelf: 'center',
  },
  time: {
    fontSize: 12,
    color: '#fff',
    fontFamily: 'FiraSans-Regular',
  },
  textStyle: {
    fontSize: 12,
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    alignItems: 'center',
    padding: 4,
    justifyContent: 'center',
  },
});
