import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  Modal,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import axios from 'axios';
import EStyleSheet from 'react-native-extended-stylesheet';
// import {BlurView} from 'expo-blur';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import { AlertMessage } from '../AlertMessage';
import { envConfig, bugsnagService } from '@zonofi/seller-helpers';

const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT');

const RenderUploadLogModal = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const { isModalVisible, oncloseModal, item, id, token } = props;
  const [data, setData] = useState();

  useEffect(() => {
    buildData();
  }, []);

  const buildData = async () => {
    try {
      let url = `${API_ENDPOINT}invoiceservice/invoices/viewLog/${id}/${item.id}`;
      const response = await axios({
        method: 'get',
        url: url,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // const response = await Api.get(`invoices/viewLog/${id}/${item.id}`);
      if (response?.status === 200) {
        if (response?.data) {
          setData(response.data);
        }
      } else {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in getting upload log api' });
      }
    } catch (error) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting upload logs' });
      console.log('error');
    }
  };
  //@ts-ignore
  let logs = data?.log.sort((a, b) => {
    return b?.uploadedDate.toString().localeCompare(a?.uploadedDate.toString());
  });

  const convertToErrorFormatText = (a) => {
    let b = [];
    for (let i = 0; i < a.length - 1; i++) {
      if (!i) {
        if (a.length === 2) {
          b.push(`${a[i]}: ${a[i + 1]}`);
        } else {
          let c = a[i + 1].split(',');
          b.push(`${a[i]}: ${c.slice(0, c.length - 1)}`);
        }
      } else {
        let c = a[i].split(',');
        b.push(`${c[c.length - 1]}: ${a[i + 1]}`);
      }
    }
    return b;
  };

  return (
    <View>
      <Modal
        animationType="fade"
        transparent
        visible={isModalVisible}
        onRequestClose={oncloseModal}
      >
        {/* <BlurView intensity={60} style={styles.modalBackground}> */}
        <View style={styles.modal}>
          <TouchableOpacity style={styles.iconView} onPress={oncloseModal}>
            <Icon
              type="ionicon"
              name="close-outline"
              style={styles.iconStyles}
            />
          </TouchableOpacity>
          <View style={{ alignSelf: 'center', marginTop: 25 }}>
            <Text
              //@ts-ignore
              style={[fonts.regular, fontSize.h1, { color: colors.white }]}
            >
              Upload log
            </Text>
          </View>
          {
            //@ts-ignore
            data?.image ? (
              <View style={styles.innerView}>
                {
                  //@ts-ignore
                  data?.image && (
                    <Image
                      style={{
                        width: 250,
                        height: 250,
                        marginRight: 25,
                        marginTop: 8,
                      }}
                      source={{
                        //@ts-ignore
                        uri: data?.image,
                      }}
                    />
                  )
                }
                <View>
                  <View style={{ marginTop: 8 }}>
                    <Text
                      style={[
                        fonts.regular,
                        fontSize.p3,
                        //@ts-ignore
                        { color: colors.white, lineHeight: 21 },
                      ]}
                    >
                      {item?.customerName}
                    </Text>
                    <Text
                      style={[
                        fonts.regular,
                        fontSize.p1,
                        { color: '#9295a5', lineHeight: 16, marginTop: 6 },
                      ]}
                    >
                      Invoice Number •{' '}
                      <Text
                        //@ts-ignore
                        style={[{ fontStyle: 'italic', color: colors.white }]}
                      >
                        {item?.docNumber}
                      </Text>
                    </Text>
                    {item?.irn && (
                      <Text
                        style={[
                          fonts.regular,
                          fontSize.p1,
                          {
                            color: '#9295a5',
                            lineHeight: 16,
                            flexWrap: 'wrap',
                            width: 280,
                          },
                        ]}
                      >
                        IRN •{' '}
                        <Text
                          //@ts-ignore
                          style={[{ fontStyle: 'italic', color: colors.white }]}
                        >
                          {item?.irn}
                        </Text>
                      </Text>
                    )}
                  </View>
                  <View style={{ marginVertical: 20 }}>
                    <Text
                      style={[
                        //@ts-ignore
                        fonts.semiBold,
                        fontSize.p10,
                        { color: '#9295a5', lineHeight: 21, letterSpacing: 1 },
                      ]}
                    >
                      TIME OF UPLOAD
                    </Text>
                    <Text
                      style={[
                        fonts.regular,
                        fontSize.p1,
                        //@ts-ignore
                        { color: colors.white, lineHeight: 16 },
                      ]}
                    >
                      {moment(logs[0]?.uploadedDate).format('h:mm A')} •{' '}
                      {moment(logs[0]?.uploadedDate).format('DD/MM/YYYY')}
                    </Text>
                  </View>
                  <View style={{ marginBottom: 20 }}>
                    <Text
                      style={[
                        fonts.regular,
                        fontSize.p1,
                        { color: '#9295a5', lineHeight: 16 },
                      ]}
                    >
                      Acknowledgement No:{' '}
                      <Text
                        //@ts-ignore
                        style={[{ fontStyle: 'italic', color: colors.white }]}
                      >
                        {
                          //@ts-ignore
                          data?.ackNo
                        }
                      </Text>
                    </Text>
                    <Text
                      style={[
                        fonts.regular,
                        fontSize.p1,
                        { color: '#9295a5', lineHeight: 16, paddingTop: 10 },
                      ]}
                    >
                      Acknowledgement Date •{' '}
                      <Text
                        //@ts-ignore
                        style={[{ fontStyle: 'italic', color: colors.white }]}
                      >
                        {
                          //@ts-ignore
                          moment(data?.ackDt).format('DD/MM/YYYY')
                        }
                      </Text>
                    </Text>
                  </View>
                  <View>
                    <Text
                      style={[fonts.regular, fontSize.p0, { color: '#9295a5' }]}
                    >
                      To know more details scan the QR code
                    </Text>
                  </View>
                </View>
              </View>
            ) : (
              <View style={{ alignItems: 'center', marginVertical: 30 }}>
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p3,
                    //@ts-ignore
                    { color: colors.white, lineHeight: 21 },
                  ]}
                >
                  {item?.customerName}
                </Text>
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    { color: '#9295a5', lineHeight: 16 },
                  ]}
                >
                  Invoice Number • {item?.docNumber}
                </Text>
              </View>
            )
          }
          <ScrollView
            style={{
              //@ts-ignore
              maxHeight: data?.image ? '45%' : 400,
              marginBottom: 20,
            }}
            showsVerticalScrollIndicator={false}
          >
            {logs?.map((item, index) => {
              let text = item.message;
              console.log('09374037240', text);
              let status;
              switch (item.status) {
                case 'U':
                  status = 'Upload Successful';
                  break;
                case 'P':
                  status = 'In Progress';
                  break;
                case 'F':
                  status = 'Failed';
                  break;
                case 'C':
                  status = 'Cancelled';
                  break;
                case 'CI':
                  status = 'Cancel Initiated';
                  break;
              }
              return (
                <View key={index}>
                  {index != 0 && <View style={styles.divider} />}
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View
                      style={[
                        styles.circleView,
                        {
                          backgroundColor:
                            item.status === 'U'
                              ? '#1ec17f'
                              : item.status === 'P'
                              ? 'yellow'
                              : '#e85b49',
                        },
                      ]}
                    >
                      {item.status === 'U' ? (
                        <Icon
                          type="ionicon"
                          name="checkmark"
                          size={18}
                          //@ts-ignore
                          color={colors.white}
                          style={{
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        />
                      ) : (
                        <Icon
                          type="ionicon"
                          name="alert"
                          size={18}
                          //@ts-ignore
                          color={colors.white}
                          style={{
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        />
                      )}
                    </View>
                    <View style={{ width: '95%' }}>
                      <Text
                        style={[
                          fonts.regular,
                          fontSize.p1,
                          //@ts-ignore
                          { color: colors.white, lineHeight: 25 },
                        ]}
                      >
                        {moment(item?.uploadedDate).format('DD/MM/YYYY')} {''} •{' '}
                        {''} {moment(item?.uploadedDate).format('h:mm A')} {''}
                        <Text
                          style={{
                            color:
                              item.status === 'U'
                                ? '#00c17f'
                                : item.status === 'P'
                                ? 'yellow'
                                : '#e85b49',
                          }}
                        >
                          • {status}
                        </Text>
                      </Text>
                      <View style={{ flexWrap: 'wrap' }}>
                        {/* <Text
                            style={[
                              fonts.regular,
                              fontSize.p0,
                              {
                                color: '#9295a5',
                                lineHeight: 15,
                                flexWrap: 'wrap',
                                marginBottom: 10,
                              },
                            ]}>
                            {text}
                          </Text> */}
                        {convertToErrorFormatText(
                          //@ts-ignore
                          ` ${text}`.replaceAll(':', ' :').split(' : ')
                        ).map((t, i) => {
                          return (
                            <Text
                              key={i}
                              style={[
                                fonts.regular,
                                fontSize.p0,
                                {
                                  color: '#9295a5',
                                  lineHeight: 15,
                                  flexWrap: 'wrap',
                                  marginBottom: 10,
                                },
                              ]}
                            >
                              • {t}
                            </Text>
                          );
                        })}
                      </View>
                    </View>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
        {/* </BlurView> */}
      </Modal>
    </View>
  );
};

const styles = EStyleSheet.create({
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#21222b',
    paddingBottom: 20,
  },
  modal: {
    width: 647,
    height: '88%',
    //height: '60%',
    margin: 'auto',
    borderRadius: 22,
    paddingHorizontal: 25,
    backgroundColor: '#21222b',
    // shadowColor: '#000',
  },
  iconView: {
    position: 'absolute',
    top: '25rem',
    right: '25rem',
    backgroundColor: '#34353e',
    width: '32rem',
    height: '32rem',
    borderRadius: '16rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyles: {
    color: '#4a4c57',
    fontSize: '25rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerView: {
    marginVertical: 20,
    backgroundColor: '#2d2e38',
    borderRadius: 6,
    height: 290,
    paddingVertical: 15,
    paddingHorizontal: 25,
    flexDirection: 'row',
  },
  circleView: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  divider: {
    borderColor: '#9395a4',
    height: 35,
    borderLeftWidth: 2,
    borderStyle: 'dotted',
    marginLeft: 10,
    marginVertical: 10,
  },
});

export default RenderUploadLogModal;
