import React, { useState, useMemo, useEffect } from 'react';
import { Text, TouchableOpacity, View, Modal } from 'react-native';
import { TouchableRipple, useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Snackbar } from 'react-native-paper';
import CustomAvatar from '../CustomAvatar';
import CustomerListTable from './CustomerListTable.web';
import { useLinkTo } from '@react-navigation/native';
import { GroupOperations } from '../GroupOperations';
import { BlurView } from '../BlurView';
import { imageTitle } from '@zonofi/seller-utilities';
import { useInviteViaEmailMutation } from '@zonofi/seller-rtk-store';

const CustomerListGrid = (props: any) => {
  console.log(props, 'props');
  const { setInviteSuccessModal, inviteSuccessModal, onNavigationToGroup } =
    props;
  const [inviteViaEmail, response] = useInviteViaEmailMutation();
  const linkTo = useLinkTo();
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const [snackBarMessage, setSnackBarMessage] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [data, setData] = useState();
  const getStatus = (status) => {
    switch (status) {
      case 'N':
        return 'Not Invited';
      case 'P':
        return 'Not Invited';
      default:
        return '';
    }
  };

  const renderSuccess = () => (
    <Snackbar
      visible={snackBarMessage as any}
      onDismiss={() => setSnackBarMessage('')}
    >
      {snackBarMessage}
    </Snackbar>
  );

  const onInviteViaEmail = async (payload) => {
    console.log('onInviteViaEmail', 12345);
    await inviteViaEmail(payload);
    console.log('onInviteViaEmail response', response);
    // if (response?.status === 200) {
    //   setInviteSuccessModal(true);
    //   // setSnackBarMessage('Customer was re-invited via Email');
    // }
  };

  useEffect(() => {
    if (response?.isSuccess) {
      setInviteSuccessModal(true);
    }
  }, [response]);

  const inviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <View
        style={{
          backgroundColor: '#34353e',
          paddingLeft: 15,
          paddingRight: 15,
          paddingBottom: 15,
          borderRadius: 4,
          width: 188,
        }}
      >
        <TouchableOpacity>
          <TouchableRipple
            rippleColor="rgba(0, 0, 0, .32)"
            onPress={() => {
              console.log('TouchableRipple', 12345);
              onInviteViaEmail({
                inviteId,
                senderWorkspaceId,
                reInviteType: 'Email',
              });
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 8,
              }}
            >
              <Icon
                type="antdesign"
                name="mail"
                // size={22}
                style={[styles.editIcon]}
                color={'white'}
              />
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p1,
                  {
                    color: '#fff',
                  },
                ]}
              >
                Invite with email
              </Text>
            </View>
          </TouchableRipple>
          <TouchableRipple
            rippleColor="rgba(0, 0, 0, .32)"
            onPress={() => {
              console.log('TouchableRipple', 12345);
              onInviteViaEmail({
                inviteId,
                senderWorkspaceId,
                reInviteType: 'SMS',
              });
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 8,
              }}
            >
              <Icon
                type="antdesign"
                name="message1"
                color={'white'}
                style={[styles.editIcon]}
              />
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p1,
                  {
                    color: 'white',
                  },
                ]}
              >
                Invite with SMS
              </Text>
            </View>
          </TouchableRipple>
        </TouchableOpacity>

        <TouchableRipple rippleColor="rgba(0, 0, 0, .32)">
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 8,
            }}
          >
            <Icon
              type="entypo"
              name="link"
              color={'grey'}
              style={[styles.editIcon]}
            />
            <Text
              style={[
                fonts.semiBold,
                fontSize.p1,
                {
                  color: 'grey',
                },
              ]}
            >
              Share Link
            </Text>
          </View>
        </TouchableRipple>
      </View>
    );
  };

  const renderReInviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <Popup
        trigger={
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 8,
              zIndex: 2,
            }}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p1,
                ,
                {
                  color: '#fff',
                },
              ]}
            >
              Re-Invite
            </Text>
          </View>
        }
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        {inviteOptions(inviteId, senderWorkspaceId)}
      </Popup>
    );
  };

  const renderInviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <Popup
        trigger={
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 8,
              zIndex: 2,
            }}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p1,
                {
                  color: '#fff',
                },
              ]}
            >
              Invite
            </Text>
          </View>
        }
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        {inviteOptions(inviteId, senderWorkspaceId)}
      </Popup>
    );
  };

  const renderPopOver = (item) => {
    const { senderWorkspaceId } = item;
    const inviteId = item?.id;
    return (
      <View>
        <Popup
          trigger={
            <Text
              style={{
                marginLeft: 'auto',
                color: '#9295a5',
                fontSize: 24,
              }}
            >
              {' '}
              &#8942;{' '}
            </Text>
          }
          position={['top center', 'bottom right', 'bottom left']}
          on={['hover', 'focus']}
          closeOnDocumentClick
          nested
        >
          <View
            style={{
              backgroundColor: '#34353e',
              paddingLeft: 15,
              paddingRight: 15,
              paddingBottom: 15,
              borderRadius: 4,
              width: 188,
            }}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p10,
                {
                  color: '#9295a5',
                  marginTop: 15,
                  marginBottom: 10,
                  letterSpacing: 1,
                },
              ]}
            >
              MORE OPTIONS
            </Text>
            <TouchableOpacity>
              <TouchableRipple
                rippleColor="rgba(0, 0, 0, .32)"
                onPress={() => props.onEdit(item)}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 8,
                  }}
                >
                  <Text
                    style={[
                      fonts.semiBold,
                      fontSize.p1,
                      ,
                      {
                        color: '#fff',
                      },
                    ]}
                  >
                    Edit
                  </Text>
                </View>
              </TouchableRipple>
              {item.status === 'N' &&
                renderInviteOptions(inviteId, senderWorkspaceId)}
              {item.status === 'P' &&
                renderReInviteOptions(inviteId, senderWorkspaceId)}
              <TouchableRipple
                rippleColor="rgba(0, 0, 0, .32)"
                onPress={() => onNavigationToGroup(item)}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 8,
                  }}
                >
                  <Text
                    style={[
                      fonts.semiBold,
                      fontSize.p1,
                      ,
                      {
                        color: '#fff',
                      },
                    ]}
                  >
                    Assign to a Group
                  </Text>
                </View>
              </TouchableRipple>

              {item?.customerGroups?.length > 0 && (
                <TouchableRipple
                  rippleColor="rgba(0, 0, 0, .32)"
                  onPress={() => {
                    setShowModal(true);
                    setData(item);
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 8,
                    }}
                  >
                    <Text
                      style={[
                        fonts.semiBold,
                        fontSize.p1,
                        {
                          color: '#fff',
                        },
                      ]}
                    >
                      Edit Assigned Groups
                    </Text>
                  </View>
                </TouchableRipple>
              )}
            </TouchableOpacity>
          </View>
        </Popup>
      </View>
    );
  };

  const renderAddTeamModal = () => {
    return (
      <Modal
        visible={showModal}
        onDismiss={() => setShowModal(false)}
        animationType="fade"
        transparent={true}
      >
        <BlurView />
        <View style={styles.Modal}>
          <TouchableOpacity
            style={styles.iconViewStyle}
            onPress={() => setShowModal(false)}
          >
            <Icon type="ionicon" name="close-sharp" style={styles.iconStyles} />
          </TouchableOpacity>
          <View style={{ flex: 1, width: '100%', paddingHorizontal: 25 }}>
            <GroupOperations
              data={data}
              showPopupUser={showPopupUser}
              customerPage={true}
              setShowModal={setShowModal}
              pageNo={props.pageNo}
              getCustomersList={props.getCustomersList}
            />
          </View>
        </View>
      </Modal>
    );
  };

  const showPopupUser = (item) => {
    const id = item?.id;
    const invitedUser = item?.id;
    if (!id || !invitedUser) {
      return null;
    }

    const profilePic = item.profilePic || '';
    const mobile = item.mobile
      ? `+91 ${item.mobile.slice(3)}`
      : `+91 ${item.phone.slice(3)}`;
    const name = `${item.companyName || ''}`;
    const userType = item.userType || '';

    return (
      <View
        key={id}
        style={[styles.singleRowWrapper, { marginTop: 10, marginLeft: '27%' }]}
      >
        <View
          style={[styles.imageStyle, { height: 42, width: 42, marginRight: 9 }]}
        >
          <CustomAvatar
            style={[
              styles.imageStyle,
              { height: 42, width: 42, marginRight: 9 },
            ]}
            userName={name}
            source={profilePic}
            title={imageTitle(name, 1)}
          />
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'column',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              marginTop: 1,
            }}
          >
            <View
              style={{
                alignItems: 'flex-start',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                }}
              >
                <Text style={[styles.name, { marginLeft: 1, fontSize: 14 }]}>
                  {name}
                </Text>

                {!!userType && (
                  <Text style={styles.userType}> {userType} </Text>
                )}
              </View>

              <Text
                style={[
                  styles.pendingPhonePending,
                  { marginLeft: 1, fontSize: 14, marginTop: 1 },
                ]}
              >
                {mobile}{' '}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const renderGroups = (customerGroups) => {
    if (customerGroups.length) {
      return (
        <View
          style={[
            styles.rowStyle,
            {
              paddingVertical: 15,
              marginRight: 'auto',
              width: '260px',
              flexDirection: 'row',
              flexWrap: 'wrap',
              marginLeft: '9%',
            },
          ]}
        >
          {customerGroups?.map((group, index) => {
            return (
              <View
                key={index}
                style={{
                  height: 20,
                  borderRadius: 4,
                  borderColor: '#86d1fa',
                  borderWidth: 1,
                  padding: 4,
                  backgroundColor: '#252d38',
                  paddingTop: 4,
                  marginRight: 4,
                  marginTop: 4,
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    {
                      color: colors.white,
                      fontSize: 10,
                      textAlign: 'center',
                    },
                  ]}
                >
                  {group?.name}
                </Text>
              </View>
            );
          })}
        </View>
      );
    } else {
      return (
        <View
          style={[
            styles.rowStyle,
            {
              paddingVertical: 15,
              flexDirection: 'row',
              flexWrap: 'wrap',
              width: '260px',
              marginLeft: '9%',
            },
          ]}
        >
          <Text
            style={[
              fonts.regular,
              {
                color: colors.white,
                fontSize: 10,
                textAlign: 'center',
              },
            ]}
          >
            -
          </Text>
        </View>
      );
    }
  };

  const columns = useMemo(
    () => [
      {
        id: 'companyName',
        Header: () => {
          return (
            <View
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '15rem',
                justifyContent: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    textAlign: 'left',
                    paddingStart: '25px',

                    // paddingLeft: ['Date', 'Nominal'].includes(headerText) && '10px',
                  },
                ]}
              >
                Company Name
              </Text>
            </View>
          );
        },
        accessor: (data: {
          profilePic: any;
          status: any;
          companyName: any;
          id: string;
        }) => {
          let profilePic = data.profilePic ?? '';
          let companyName = data.companyName ?? 'Unknown';
          console.log(companyName, 'axxesor');
          const status = getStatus(data?.status);
          return (
            <View
              style={{
                flexDirection: 'row',
                width: '15rem',
                // height: 70,
                alignItems: 'center',
                paddingBottom: 5,
                paddingTop: 5,
                paddingRight: '10px',
              }}
            >
              <Text
                onPress={() =>
                  linkTo(`/admin/invites/addcustomers?id=${data?.id}`)
                }
              >
                <CustomAvatar
                  style={[styles.imageStyle]}
                  userName={companyName}
                  source={profilePic}
                  title={imageTitle(companyName, 1)}
                />
              </Text>
              <View>
                <Text
                  onPress={() =>
                    linkTo(`/admin/invites/addcustomers?id=${data?.id}`)
                  }
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    {
                      color: colors.white,
                      flexWrap: 'wrap',
                      width: '12rem',
                      maxWidth: '70%',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      textOverflow: 'ellipsis',
                    },
                  ]}
                >
                  {companyName}
                </Text>
                <Text style={[fonts.regular, { color: '#aaa' }]}>{status}</Text>
              </View>
            </View>
          );
        },
      },
      {
        id: 'location',
        Header: () => {
          return (
            <View
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',

                    // paddingLeft: ['Date', 'Nominal'].includes(headerText) && '10px',
                  },
                ]}
              >
                City Name
              </Text>
            </View>
          );
        },
        accessor: (data: { cityName: string }) => {
          return (
            <View
              style={[
                styles.rowStyle,
                {
                  paddingVertical: 5,
                  textAlign: 'center',
                  width: '10rem',
                },
              ]}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.white,
                    alignItems: 'center',
                    paddingVertical: '10px',
                    textAlign: 'center',
                    width: '10rem',
                    flexWrap: 'wrap',
                  },
                ]}
              >
                {data?.cityName ?? '-'}
              </Text>
            </View>
          );
        },
      },
      {
        id: 'number',
        Header: () => {
          return (
            <View
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                justifyContent: 'center',
                width: '10rem',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    textAlign: 'center',

                    // paddingLeft: ['Date', 'Nominal'].includes(headerText) && '10px',
                  },
                ]}
              >
                Customer Code
              </Text>
            </View>
          );
        },
        accessor: (data: { distributorCode: any }) => {
          let customerCode = data.distributorCode ?? '-';
          return (
            <View
              style={[
                styles.rowStyle,
                {
                  paddingVertical: 5,
                  textAlign: 'center',
                  width: '10rem',
                },
              ]}
            >
              {customerCode.length < 13 ? (
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    {
                      color: colors.white,
                    },
                  ]}
                >
                  {customerCode && customerCode.length > 0 ? customerCode : '-'}
                </Text>
              ) : (
                <Popup
                  contentStyle={{ marginTop: '-0.7%' }}
                  trigger={
                    <Text
                      style={[
                        fonts.regular,
                        fontSize.p1,
                        {
                          color: colors.white,
                          alignItems: 'center',
                          paddingVertical: '10px',
                          textAlign: 'center',
                          width: '10rem',
                          flexWrap: 'wrap',
                          maxWidth: '70%',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          textOverflow: 'ellipsis',
                        },
                      ]}
                    >
                      {customerCode}
                    </Text>
                  }
                  on={'hover'}
                  closeOnDocumentClick
                >
                  <View
                    style={{
                      backgroundColor: '#21222b',
                      borderRadius: 5,
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '110%',
                    }}
                  >
                    <Text
                      style={[
                        fonts.regular,
                        fontSize.p1,
                        {
                          color: colors.white,
                          margin: '3%',
                        },
                      ]}
                    >
                      {customerCode}
                    </Text>
                  </View>
                </Popup>
              )}
            </View>
          );
        },
      },

      {
        id: 'mobile',
        Header: () => {
          return (
            <View
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    // paddingLeft: ['Date', 'Nominal'].includes(headerText) && '10px',
                  },
                ]}
              >
                Mobile Number
              </Text>
            </View>
          );
        },
        accessor: (data: { phone: any }) => {
          let mobileNumber = data?.phone?.slice(1, 13) ?? '-';
          return (
            <View
              style={[
                styles.rowStyle,
                {
                  width: '10rem',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              ]}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,

                  {
                    color: colors.white,
                    textAlign: 'center',
                    // borderWidth: 1,
                    // borderColor: 'red',
                  },
                ]}
              >
                {mobileNumber}
              </Text>
            </View>
          );
        },
      },
      {
        id: 'groups',
        Header: () => {
          return (
            <View
              style={{
                height: 30,
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    paddingLeft: '10px',
                    // paddingLeft: ['Date', 'Nominal'].includes(headerText) && '10px',
                  },
                ]}
              >
                Groups
              </Text>
            </View>
          );
        },
        accessor: (data: { customerGroups: any }) => {
          let customerGroups = data?.customerGroups ?? [];
          return (
            <View>
              {renderGroups(customerGroups)}
              <View
                style={{
                  position: 'absolute',
                  right: 5,
                  top: 10,
                }}
              >
                {renderPopOver(data)}
              </View>
            </View>
          );
        },
      },
    ],
    []
  );

  const renderModal = () => {
    console.log('renderModal', 12345);
    return (
      <Modal
        animationType="fade"
        transparent
        visible={inviteSuccessModal}
        onRequestClose={() => {
          setInviteSuccessModal(false);
        }}
      >
        <BlurView />
        <View style={styles.modal}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '90px',
            }}
          >
            <View
              style={[
                styles.circleView,
                {
                  backgroundColor: colors.buttonColor,
                  justifyContent: 'center',
                  alignItems: 'center',
                },
              ]}
            >
              <Icon
                type="feather"
                name="check"
                size={80}
                style={{
                  color: colors.white,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            </View>

            <Text
              style={[
                fontSize.h4,
                fonts.bold,
                { color: colors.white, lineHeight: 30 },
              ]}
            >
              {'Invite sent successfully!'}
            </Text>
          </View>
          <View>
            <TouchableOpacity
              onPress={() => {
                setInviteSuccessModal(false);
              }}
              style={[styles.actionButton]}
            >
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p2,
                  {
                    color: 'white',
                    textAlign: 'center',
                  },
                ]}
              >
                Dismiss
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <div>
      <View
        style={{
          position: 'relative',
        }}
      >
        <CustomerListTable
          columns={columns}
          data={props.customersList}
          initialState={{
            pageIndex: 0,
            pageSize: 20,
            //   sortBy: defaultSorted,
          }}
        />
      </View>
      {inviteSuccessModal && renderModal()}
      {renderSuccess()}
      {renderAddTeamModal()}
    </div>
  );
};

const styles = EStyleSheet.create({
  pendingPhonePending: {
    color: '#9295a5',
    flex: 1,
    marginLeft: 6,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16,
    marginTop: 6,
  },
  iconViewStyle: {
    position: 'absolute',
    top: '25rem',
    right: '4%',
    backgroundColor: '#34353e',
    width: '32rem',
    height: '32rem',
    borderRadius: '16rem',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99,
  },
  iconStyles: {
    color: '#4a4c57',
    fontSize: '25rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    marginLeft: 12,
    fontSize: 18,
    color: '#ffffff',
  },
  singleRowWrapper: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Modal: {
    width: 586,
    height: 669,
    margin: 'auto',
    borderRadius: 22,
    backgroundColor: '#21222b',
  },
  ModalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#585a6e',
    paddingBottom: 20,
  },
  imageStyle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 10,
    marginRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRows: {
    height: 50,
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderColor: '#292933',
    paddingBottom: 16,
    paddingTop: 16,
    marginRight: -4,
  },
  rowStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    paddingBottom: 20,
  },
  modal: {
    width: '412px',
    height: '423px',
    margin: 'auto',
    borderRadius: 12,
    backgroundColor: '#21222b',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circleView: {
    width: '120rem',
    height: '120rem',
    borderRadius: '60rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '10rem',
  },
  actionButton: {
    backgroundColor: '#34353e',
    width: '350rem',
    height: '56rem',
    borderRadius: '6rem',
    marginHorizontal: '15rem',
    marginVertical: '25rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  editIcon: {
    fontSize: '18rem',
    marginRight: '10rem',
  },
});

export default CustomerListGrid;
