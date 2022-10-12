// @ts-nocheck
import React, { useMemo, useState } from 'react';
import { Colors } from '../colors';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { useNavigation, useLinkTo } from '@react-navigation/native';
import { SVGS } from '../../Assets';
import ReactTable from '../../ReactTable';
import { Text, TouchableOpacity, View, Modal, Pressable } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  invoiceInformation,
  ledgerInformation,
  paymentInformation,
  updateInviteId,
  dispatch,
} from '@zonofi/seller-store';
//todo
import moment from 'moment-timezone';
import { GroupOperations } from '../../GroupOperations';

const CustomerList = (props: any) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const linkTo = useLinkTo();
  const navigation = useNavigation();
  const getStatus = (status) => {
    switch (status) {
      case 'P':
        return 'Request Pending';
      case 'N':
        return 'Request Not Sent';
      default:
        return '';
    }
  };
  const [inviteSuccessModal, setInviteSuccessModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [data, setData] = useState();

  const viewLedger = (event, id) => {
    dispatch(updateInviteId(id));
    event.stopPropagation();
    props.getCustomer(id);
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'zonoCustomers' }],
    });
    //@ts-ignore
    navigation.navigate('ledger');
  };
  const editCustomer = (event, id) => {
    event.stopPropagation();
    linkTo(`/admin/invites/addcustomers?id=${id}&from=zonomoney`);
  };
  const viewProfile = (event, id) => {
    event.stopPropagation();
    props.getCustomer(id);
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'zonoCustomers' }],
    });
    //@ts-ignore
    navigation.navigate('profile');
  };
  const onNavigationToGroup = (item) => {
    linkTo(
      `/admin/invites/selectionhiearachy?id=${item?.id}&senderWorkspaceId=${item.senderWorkspaceId}&clientWorkspaceId=${item?.invitedWorkspaceId}&from=zonomoney`
    );
  };

  const navigateDetailPage = (id) => {
    dispatch(updateInviteId(id));
    props.getCustomer(id);

    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'zonoCustomers' }],
    });
    //@ts-ignore
    navigation.navigate('profile');
    let obj = {
      startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
      endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
      type: 'This Month',
      searchKey: '',
      filter: undefined,
    };
    dispatch(ledgerInformation(obj));
    dispatch(
      invoiceInformation({
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
        type: 'This Month',
      })
    );
    dispatch(
      paymentInformation({
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
        type: 'This Month',
      })
    );
  };

  const onInviteViaEmail = async (payload) => {
    const response = await props.inviteViaEmail(payload);
    if (response?.status === 200) {
      setInviteSuccessModal(true);
    }
  };

  const inviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <div
        style={{
          backgroundColor: '#34353e',
          paddingLeft: 15,
          paddingRight: 15,
          paddingBottom: 15,
          borderRadius: 4,
          width: 188,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <a
          onClick={() =>
            onInviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'Email',
            })
          }
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px 0px',
            cursor: 'pointer',
          }}
        >
          <Icon
            type="antdesign"
            name="mail"
            style={{ fontSize: 18, marginRight: 10 }}
            color={'white'}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: Colors.zonoWhite,
            }}
          >
            Invite with email
          </span>
        </a>
        <a
          onClick={() =>
            onInviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'SMS',
            })
          }
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px 0px',
            cursor: 'pointer',
          }}
        >
          <Icon
            type="antdesign"
            name="message1"
            color={'white'}
            style={{ fontSize: 18, marginRight: 10 }}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: Colors.zonoWhite,
            }}
          >
            Invite with SMS
          </span>
        </a>
        <a
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px, 0px',
            cursor: 'pointer',
          }}
        >
          <Icon
            type="entypo"
            name="link"
            color={'grey'}
            style={{ fontSize: 18, marginRight: 10 }}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: Colors.zonoDarkGrey,
            }}
          >
            Share Link
          </span>
        </a>
      </div>
    );
  };

  const renderReInviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <Popup
        trigger={
          <div
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: '8px, 0px',
              zIndex: 2,
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontFamily: 'Fira Sans',
                fontWeight: 'bolder',
                color: '#fff',
              }}
            >
              Re-Invite
            </span>
          </div>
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
          <div
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: '8px, 0px',
              zIndex: 2,
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontFamily: 'Fira Sans',
                fontWeight: 'bolder',
                color: '#fff',
              }}
            >
              Invite
            </span>
          </div>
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
      <div>
        <Popup
          trigger={
            <span
              style={{
                marginLeft: 'auto',
                color: '#9295a5',
                fontSize: 24,
              }}
            >
              {' '}
              &#8942;{' '}
            </span>
          }
          position={['top center', 'bottom right', 'bottom left']}
          on={['hover', 'focus']}
          closeOnDocumentClick
          nested
        >
          <div
            style={{
              backgroundColor: '#34353e',
              paddingLeft: 15,
              paddingRight: 15,
              paddingBottom: 15,
              paddingTop: 15,
              borderRadius: 4,
              width: 188,
            }}
          >
            <p
              style={{
                fontSize: 12,
                fontFamily: 'Fira Sans',
                color: '#9295a5',
                letterSpacing: 1,
              }}
            >
              MORE OPTIONS
            </p>
            <div>
              {item.status === 'N' &&
                renderInviteOptions(inviteId, senderWorkspaceId)}
              {item.status === 'P' &&
                renderReInviteOptions(inviteId, senderWorkspaceId)}

              <a
                onClick={() => onNavigationToGroup(item)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  height: '32px',
                  cursor: 'pointer',
                }}
              >
                <p
                  style={{
                    fontSize: 14,
                    fontFamily: 'Fira Sans',
                    fontWeight: 'bolder',
                    color: '#fff',
                  }}
                >
                  Assign to a Group
                </p>
              </a>
            </div>

            {item?.customerGroups?.length > 0 && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 8,
                }}
              >
                <Pressable
                  onPress={() => {
                    setShowModal(true);
                    setData(item);
                  }}
                  style={[
                    fonts.semiBold,
                    fontSize.p1,
                    {
                      color: '#fff',
                    },
                  ]}
                >
                  Edit Assigned Groups
                </Pressable>
              </View>
            )}
          </div>
        </Popup>
      </div>
    );
  };

  const renderModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={inviteSuccessModal}
        onRequestClose={() => {
          setInviteSuccessModal(false);
        }}
      >
        {/* <BlurView intensity={100} style={styles.modalBackground}> */}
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
        {/* </BlurView> */}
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
      ? `+91 ${item?.mobile?.slice(3)}`
      : `+91 ${item?.phone?.slice(3)}`;
    const name = `${item.companyName || ''}`;
    const userType = item.userType || '';

    return (
      <View
        key={id}
        style={[styles.singleRowWrapper, { marginTop: 10, marginLeft: '28%' }]}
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
                <Text
                  style={[styles.nameStyle, { marginLeft: 1, fontSize: 14 }]}
                >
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

  const renderAddTeamModal = () => {
    return (
      <Modal
        visible={showModal}
        onDismiss={() => setShowModal(false)}
        animationType="fade"
        transparent={true}
      >
        <View style={styles.blur} />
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
              getCustomerList={props.getCustomerList}
            />
          </View>
        </View>
        {/* </BlurView> */}
      </Modal>
    );
  };

  const renderGroups = (customerGroups) => {
    if (customerGroups.length) {
      return (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '15px 10px',
            flexDirection: 'row',
            width: '100%',
            flex: 'wrap',
          }}
        >
          {customerGroups?.map((group, index) => {
            const colors = ['#6C46A8', '#86D1FA', '#64E6BA', '#FD6159'];
            return (
              <div
                key={index}
                style={{
                  height: 20,
                  borderRadius: 4,
                  border: `1px solid ${colors[index]}`,
                  padding: 4,
                  backgroundColor: '#252d38',
                  paddingTop: 4,
                  marginRight: 6,
                  marginTop: 4,
                }}
              >
                <span
                  style={{
                    color: Colors.zonoWhite,
                    fontSize: 10,
                    fontFamily: 'Fira Sans',
                    textAlign: 'center',
                  }}
                >
                  {group?.name}
                </span>
              </div>
            );
          })}
        </div>
      );
    } else {
      return (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '15px 10px',
            flexDirection: 'row',
            flexWrap: 'wrap',
            width: '100%',
          }}
        >
          <span
            style={{
              color: Colors.zonoWhite,
              fontSize: 10,
              textAlign: 'center',
            }}
          >
            -
          </span>
        </div>
      );
    }
  };

  const columns = useMemo(
    () => [
      {
        id: 'companyName',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '15rem',
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  textAlign: 'left',
                  paddingLeft: '25px',
                }}
              >
                Company Name
              </span>
            </div>
          );
        },
        accessor: (data: {
          profilePic: any;
          status: any;
          companyName: any;
          id: string;
          distributorCode: any;
          senderWorkspaceId: any;
        }) => {
          let profilePic = data.profilePic ?? '';
          let companyName = data.companyName ?? 'Unknown';
          // console.log(companyName, 'axxesor');
          const status = getStatus(data?.status);
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                width: '15rem',
                alignItems: 'center',
                paddingBottom: 5,
                paddingTop: 5,
              }}
            >
              <span style={{ textDecoration: 'none' }}>
                <CustomAvatar
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    marginLeft: 10,
                    marginRight: 15,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  userName={companyName}
                  source={profilePic}
                  title={imageTitle(companyName, 1)}
                />
              </span>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: '10rem',
                  maxWidth: '70%',
                }}
              >
                <span
                  style={{
                    textDecoration: 'none',
                    fontFamily: 'Fira Sans',
                    fontWeight: 600,
                    fontSize: 16,
                    color: Colors.zonoWhite,
                    width: '10rem',
                    maxWidth: '70%',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {companyName}
                </span>
                {['P', 'N'].includes(data?.status) && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: 4,
                    }}
                  >
                    <img src={SVGS.UserAddIcon} />
                    <span
                      style={{
                        fontSize: 12,
                        fontFamily: 'Fira Sans',
                        color: '#aaa',
                        marginLeft: 5,
                      }}
                    >
                      {status}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        },
      },
      {
        id: 'customerCode',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Customer Code
              </span>
            </div>
          );
        },
        accessor: (data: { distributorCode: any }) => {
          let customerCode = data.distributorCode ?? '-';
          return (
            <div
              style={{
                width: '10rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {customerCode.length < 13 ? (
                <span
                  style={{
                    fontFamily: 'Fira Sans',
                    fontSize: 14,
                    fontWeight: 500,
                    color: Colors.zonoWhite,
                    textAlign: 'center',
                  }}
                >
                  {customerCode && customerCode.length > 0 ? customerCode : '-'}
                </span>
              ) : (
                <Popup
                  trigger={
                    <span
                      style={{
                        fontFamily: 'Fira Sans',
                        fontSize: 14,
                        fontWeight: 500,
                        color: Colors.zonoWhite,
                        textAlign: 'center',
                        width: '10rem',
                        flexWrap: 'wrap',
                        maxWidth: '70%',
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {customerCode}
                    </span>
                  }
                  on={'hover'}
                  closeOnDocumentClick
                >
                  <div
                    style={{
                      backgroundColor: '#21222b',
                      borderRadius: 5,
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '100%',
                      padding: 5,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontFamily: 'Fira Sans',
                        color: Colors.zonoWhite,
                      }}
                    >
                      {customerCode}
                    </span>
                  </div>
                </Popup>
              )}
            </div>
          );
        },
      },
      {
        id: 'mobile',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '6rem',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Mobile Number
              </span>
            </div>
          );
        },
        accessor: (data: { phone: any }) => {
          let mobileNumber = data?.phone?.slice(1, 13) ?? '-';
          return (
            <div
              style={{
                width: '6rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                }}
              >
                {mobileNumber}
              </span>
            </div>
          );
        },
      },
      {
        id: 'location',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '8rem',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontWeight: 500,
                  fontSize: 12,
                  fontFamily: 'Fira Sans',
                  color: '#9295a5',
                }}
              >
                City Name
              </span>
            </div>
          );
        },
        accessor: (data: { cityName: string }) => {
          return (
            <div
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                padding: '5px 0px',
                textAlign: 'center',
                width: '8rem',
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  fontFamily: 'Fira Sans',
                  color: Colors.zonoWhite,
                  alignItems: 'center',
                  padding: '10px 0px',
                  textAlign: 'center',
                  width: '8rem',
                  flexWrap: 'wrap',
                }}
              >
                {data?.cityName ?? '-'}
              </span>
            </div>
          );
        },
      },
      {
        id: 'groups',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                display: 'flex',
                width: '13rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 12,
                  fontWeight: 500,
                  color: '#9295a5',
                  paddingLeft: '10px',
                }}
              >
                Groups
              </span>
            </div>
          );
        },
        accessor: (data: { customerGroups: any }) => {
          let customerGroups = data?.customerGroups ?? [];
          return (
            <div style={{ width: '13rem' }}>{renderGroups(customerGroups)}</div>
          );
        },
      },
      {
        id: 'view',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'center',
                width: '5rem',
              }}
            ></div>
          );
        },
        accessor: (data: { id: any }) => {
          let id = data?.id ?? '';
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '5px 16px',
                textAlign: 'center',
                width: '100%',
              }}
            >
              <a
                onClick={(event) => viewLedger(event, id)}
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  fontFamily: 'Fira Sans',
                  color: '#99CFF6',
                  alignItems: 'center',
                  padding: '10px 0px',
                  textAlign: 'center',
                  flexWrap: 'wrap',
                  display: 'flex',
                  flexDirection: 'row',
                }}
              >
                View Ledger
                <img src={SVGS.ArrowNavigate} style={{ marginLeft: 5 }} />
              </a>
            </div>
          );
        },
      },
      {
        id: 'options',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'center',
                width: '5rem',
              }}
            ></div>
          );
        },
        accessor: (data: { id: any }) => {
          let id = data?.id ?? '';
          return (
            <div
              style={{
                alignItems: 'center',
                padding: '5px 16px',
                textAlign: 'center',
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
              }}
            >
              <a
                onClick={(event) => editCustomer(event, id)}
                style={{ marginRight: '15%' }}
              >
                <img src={SVGS.CreateIcon} />
              </a>
              <a
                onClick={(event) => viewProfile(event, id)}
                style={{ marginRight: '15%' }}
              >
                <img src={SVGS.User} />
              </a>
              {renderPopOver(data)}
            </div>
          );
        },
      },
    ],
    []
  );
  return (
    <>
      <ReactTable
        columns={columns}
        data={props.customersList}
        isCustomer={true}
        navigation={navigateDetailPage}
      />
      {inviteSuccessModal && renderModal()}
      {renderAddTeamModal()}
    </>
  );
};

const styles = EStyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(12px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  nameStyle: {
    marginLeft: 12,
    fontSize: 18,
    color: '#ffffff',
  },
  pendingPhonePending: {
    color: '#9295a5',
    flex: 1,
    marginLeft: 6,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16,
    marginTop: 6,
  },
  singleRowWrapper: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyles: {
    color: '#4a4c57',
    fontSize: '25rem',
    alignItems: 'center',
    justifyContent: 'center',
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

export default CustomerList;
