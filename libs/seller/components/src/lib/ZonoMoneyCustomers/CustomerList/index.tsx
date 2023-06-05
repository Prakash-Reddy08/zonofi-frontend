import React, { useContext, useState } from 'react';
import { Colors } from '../colors';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { useNavigation, useLinkTo } from '@react-navigation/native';
import { Text, TouchableOpacity, View, Modal, Pressable } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  invoiceInformation,
  ledgerInformation,
  paymentInformation,
  updateInviteId,
  dispatch,
} from '@zonofi/seller-rtk-store';

//todo
import moment from 'moment-timezone';
import { GroupOperations } from '../../GroupOperations';
import { BlurView } from '../../BlurView';
import AllCustomersList from './AllCustomersData';
import OutstandingCustomersList from './OutstandingCustomersData';
import ManageReminders from './ManageReminders';
import {
  useInviteViaEmailMutation,
  getOutStandingCustomers,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

const CustomerList = (props: any) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const themeDefault = useTheme() as any;
  const { fonts, fontSize, colors } = themeDefault;
  const linkTo = useLinkTo();
  const navigation = useNavigation();
  const [inviteViaEmail, inviteResponse] = useInviteViaEmailMutation();
  const outStandingCustomers = useAppSelector(getOutStandingCustomers);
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
    const obj = {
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
    await inviteViaEmail(payload);
  };

  React.useEffect(() => {
    if (inviteResponse?.data?.success) {
      setInviteSuccessModal(true);
    }
  }, [inviteResponse?.data]);

  const inviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <div
        style={{
          backgroundColor: theme.highlight.secondary,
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
            color={theme.text.primary}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: theme.text.primary,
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
            color={theme.text.primary}
            style={{ fontSize: 18, marginRight: 10 }}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: 'bolder',
              color: theme.text.primary,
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
                color: theme.text.primary,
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
                color: theme.text.primary,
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
          position={['bottom right', 'bottom left', 'bottom center']}
          on={['hover', 'focus']}
          closeOnDocumentClick
          nested
        >
          <div
            style={{
              backgroundColor: theme.graphs.header,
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
                    color: theme.text.primary,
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
                      color: theme.text.primary,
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
                    color: theme.text.primary,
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

  const imageChar = (name) => {
    return name.replace(/[^a-zA-Z]/g, '').substring(0, 1);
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
                  style={[
                    styles.nameStyle,
                    { marginLeft: 1, fontSize: 14, color: theme.text.primary },
                  ]}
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
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
          }}
        />
        <View
          style={{
            width: 586,
            height: 669,
            margin: 'auto',
            borderRadius: 22,
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: theme.enableEdit
              ? theme.drawer.background
              : theme.primary,
          }}
        >
          <TouchableOpacity
            onPress={() => setShowModal(false)}
            style={{ alignSelf: 'flex-end', marginTop: 12, marginRight: 12 }}
          >
            <Icon
              type="antdesign"
              name="close"
              color={theme.text.primary}
              size={20}
            />
          </TouchableOpacity>

          <View style={{ flex: 1, width: '100%', paddingHorizontal: 25 }}>
            <GroupOperations
              data={data}
              showPopupUser={showPopupUser}
              customerPage={true}
              setShowModal={setShowModal}
              pageNo={props.pageNo}
              build={props.buildData}
            />
          </View>
        </View>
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
                  backgroundColor: 'transparent',
                  paddingTop: 4,
                  marginRight: 6,
                  marginTop: 4,
                }}
              >
                <span
                  style={{
                    color: theme.text.primary,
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
              color: theme.text.primary,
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

  return !props?.isManageReminders ? (
    props?.isAllCustomersTab ? (
      <AllCustomersList
        viewLedger={viewLedger}
        editCustomer={editCustomer}
        viewProfile={viewProfile}
        imageChar={imageChar}
        renderGroups={renderGroups}
        renderPopOver={renderPopOver}
        navigateDetailPage={navigateDetailPage}
        inviteSuccessModal={inviteSuccessModal}
        renderModal={renderModal}
        renderAddTeamModal={renderAddTeamModal}
        customersList={props.customersList ?? []}
      />
    ) : (
      <OutstandingCustomersList
        viewLedger={viewLedger}
        editCustomer={editCustomer}
        viewProfile={viewProfile}
        imageChar={imageChar}
        renderGroups={renderGroups}
        renderPopOver={renderPopOver}
        navigateDetailPage={navigateDetailPage}
        inviteSuccessModal={inviteSuccessModal}
        renderModal={renderModal}
        renderAddTeamModal={renderAddTeamModal}
        customersList={outStandingCustomers ?? []}
        isSendReminder={props?.isSendReminder}
      />
    )
  ) : (
    <ManageReminders
      imageChar={imageChar}
      // isSendReminder={props?.isSendReminder}
      setShowReminderMethod={props?.setShowReminderMethod}
    />
  );
};

const styles = EStyleSheet.create({
  nameStyle: {
    marginLeft: 12,
    fontSize: 18,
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
