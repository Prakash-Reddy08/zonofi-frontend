import React, { useContext, useState } from 'react';
import CustomAvatar from '../custom-avatar';
import Popup from 'reactjs-popup';
import { TouchableOpacity, View, Text, Modal } from 'react-native';
import { ThemeContext, ReactTable } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import {
  CustomerData,
  CustomerGroups,
  useInviteViaEmailMutation,
  useInActiveCustomerMutation,
} from '@zonofi/seller-rtk-store';
interface CustomerListProps {
  customersList?: CustomerData[];
  buildData: () => void;
}

export const CustomersData: React.FC<CustomerListProps> = ({
  customersList,
  buildData,
}) => {
  const [inviteViaEmail, inviteResponse] = useInviteViaEmailMutation();
  const [inviteSuccessModal, setInviteSuccessModal] = useState(false);
  const [fetchCustomerStatus, customerStatusRes] =
    useInActiveCustomerMutation();
  React.useEffect(() => {
    if (inviteResponse?.data?.success) {
      setInviteSuccessModal(true);
      setTimeout(() => {
        buildData();
      }, 2500);
    }
  }, [inviteResponse?.data]);

  React.useEffect(() => {
    if (customerStatusRes?.data?.success) {
      buildData();
    }
  }, [customerStatusRes]);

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
            backgroundColor: theme.primary,
          }}
        >
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '90px',
            }}
          >
            <View
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10,
                backgroundColor: '',
              }}
            >
              <Icon
                type="feather"
                name="check"
                size={80}
                style={{
                  color: theme.text.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            </View>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '500',
                color: theme.text.primary,
                lineHeight: 30,
              }}
            >
              {'Invite sent successfully!'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setInviteSuccessModal(false);
            }}
          >
            <LinearGradient
              colors={['#4481B4', '#22415A']}
              style={{
                width: 350,
                height: 56,
                borderRadius: 6,
                marginHorizontal: 15,
                marginVertical: 25,
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  color: '#fff',
                  textAlign: 'center',
                }}
              >
                Dismiss
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  };

  const imageChar = (name: string) => {
    return name.replace(/[^a-zA-Z]/g, '').substring(0, 2);
  };

  const currentTheme = useContext(ThemeContext);
  //@ts-ignore
  const { theme } = currentTheme;

  const inviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <div
        style={{
          backgroundColor: theme.graphs.header,
          paddingLeft: 15,
          paddingRight: 15,
          paddingBottom: 15,
          borderRadius: 4,
          width: 188,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <TouchableOpacity
          onPress={() =>
            inviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'Email',
            })
          }
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px 0px',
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
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            inviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'SMS',
            })
          }
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px 0px',
          }}
        >
          <Icon
            type="antdesign"
            name="message1"
            color={'#fff'}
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
        </TouchableOpacity>
        {/* <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: '8px, 0px',
          }}
        >
          <Icon
            type="entypo"
            name="link"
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
            Share Link
          </span>
        </TouchableOpacity> */}
      </div>
    );
  };

  const renderReInviteOptions = (
    inviteId: string,
    senderWorkspaceId: string
  ) => {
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
            <Icon
              type="feather"
              name="user-plus"
              color={theme.text.primary}
              style={{ fontSize: 15, marginRight: 7 }}
            />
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

  const renderInviteOptions = (inviteId: string, senderWorkspaceId: string) => {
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
            <Icon
              type="feather"
              name="user-plus"
              color={theme.text.primary}
              style={{ fontSize: 15, marginRight: 7 }}
            />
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

  const renderGroups = (customerGroups: CustomerGroups[]) => {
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
          {customerGroups?.map((group: CustomerGroups, index: number) => {
            const colors = ['#6C46A8', '#86D1FA', '#64E6BA', '#FD6159'];
            return (
              <div
                key={index}
                style={{
                  height: 20,
                  borderRadius: 4,
                  border: `1px solid ${colors[index]}`,
                  padding: 4,
                  backgroundColor: theme.table.tag,
                  paddingTop: 4,
                  marginRight: 6,
                  marginTop: 4,
                }}
              >
                <span
                  style={{
                    color: theme.text.primary,
                    fontSize: 10,
                    fontFamily: theme.fontConfig.regular.fontFamily,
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

  const getStatusTag = (isActive: boolean) => {
    const color = isActive ? '#00C17F' : '#C93532';
    const iconName = isActive ? 'unlock' : 'lock';
    const text = isActive ? 'UNLOCKED' : 'LOCKED';
    return (
      <View
        style={{
          width: 75,
          height: 18,
          backgroundColor: isActive ? '#64E6BA1A' : '#E85B491A',
          borderRadius: 2,
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}
      >
        <Icon type={'evilicon'} name={iconName} size={14} color={color} />
        <Text style={{ fontSize: 10, opacity: 10, color }}>{text}</Text>
      </View>
    );
  };

  const renderPopOver = (item: CustomerData) => {
    const { senderWorkspaceId } = item;
    const inviteId = item?.id;
    const isActive = item?.isActive === 1 ? true : false;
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
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: '#9295a5',
                letterSpacing: 1,
              }}
            >
              MORE OPTIONS
            </p>
            {item.status === 'N' &&
              renderInviteOptions(inviteId, senderWorkspaceId)}
            {item.status === 'P' &&
              renderReInviteOptions(inviteId, senderWorkspaceId)}

            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                height: '32px',
              }}
              onPress={() =>
                fetchCustomerStatus({
                  workspaceId: item?.id,
                  isActive: !isActive,
                })
              }
            >
              <p
                style={{
                  fontSize: 14,
                  color: theme.text.primary,
                  fontFamily: 'Fira Sans',
                  fontWeight: 'bolder',
                }}
              >
                {item?.isActive === 1 ? `De-active User` : `Active User`}
              </p>
            </TouchableOpacity>
          </div>
        </Popup>
      </div>
    );
  };

  const getStatus = (status: string) => {
    switch (status) {
      case 'P':
        return 'Invited';
      case 'N':
        return 'Not Invited';
      case 'A':
        return 'Accepted';
      default:
        return '';
    }
  };

  const renderContext = (color: string, status: string, icon: any[]) => (
    <div style={{ flexDirection: 'row', alignItems: 'center' }}>
      <span
        style={{
          fontSize: 12,
          fontFamily: theme.fontConfig.regular.fontFamily,
          color: color,
          marginRight: 5,
        }}
      >
        {status}
      </span>
      {icon?.length > 0 && (
        <Icon type={icon[0]} name={icon[1]} size={10} color={color} />
      )}
    </div>
  );
  const renderStatus = (value: string) => {
    const status = getStatus(value);
    switch (value) {
      case 'P':
        return renderContext('#F39C26', status, ['entypo', 'back-in-time']);
      case 'N':
        return renderContext(theme.text.primary, status, []);
      case 'A':
        return renderContext('#4F9E52', status, ['antdesign', 'checkcircle']);
      default:
        return '';
    }
  };

  const columns = [
    {
      id: 'companyName',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              width: '20rem',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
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
        profilePic: string;
        status: string;
        companyName: string;
        id: string;
        distributorCode: string;
        senderWorkspaceId: string;
      }) => {
        const profilePic = data.profilePic ?? '';
        const companyName = data.companyName ?? 'Unknown';

        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '20rem',
              alignItems: 'center',
              paddingBottom: 5,
              paddingTop: 5,
              marginLeft: 15,
            }}
          >
            <span style={{ textDecoration: 'none' }}>
              <CustomAvatar
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 24,
                  marginLeft: 10,
                  marginRight: 15,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                userName={companyName}
                source={profilePic}
                title={imageChar(companyName)}
              />
            </span>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: '15rem',
                maxWidth: '85%',
              }}
            >
              <span
                style={{
                  textDecoration: 'underline',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                  color: theme.text.secondary,
                  width: '15rem',
                  maxWidth: '85%',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                }}
              >
                {companyName}
              </span>
              {['P', 'N', 'A'].includes(data?.status) && (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 4,
                  }}
                >
                  {renderStatus(data.status)}
                </div>
              )}
            </div>
          </div>
        );
      },
    },
    {
      id: 'status',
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
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
              }}
            >
              Status
            </span>
          </div>
        );
      },
      accessor: (data: CustomerData) => {
        const isActive = data?.isActive === 1 ? true : false;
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
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {getStatusTag(isActive)}
            </span>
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
                fontFamily: theme.fontConfig.regular.fontFamily,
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
      accessor: (data: { distributorCode: string }) => {
        const customerCode = data.distributorCode ?? '-';
        return (
          <div
            style={{
              width: '10rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: -30,
            }}
          >
            {customerCode.length < 13 ? (
              <span
                style={{
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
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
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      fontSize: 14,
                      fontWeight: 500,
                      color: theme.text.primary,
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
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      color: theme.text.primary,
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
                fontFamily: theme.fontConfig.regular.fontFamily,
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
      accessor: (data: { phone: string }) => {
        const mobileNumber = data?.phone?.slice(1, 13) ?? '-';
        return (
          <div
            style={{
              width: '6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: -7,
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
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
      id: 'noOfDivisions',
      Header: () => {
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
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 12,
                fontWeight: 500,
                color: '#9295a5',
              }}
            >
              No. of Divisions
            </span>
          </div>
        );
      },
      accessor: (data: CustomerData) => {
        return (
          <div
            style={{
              width: '6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: -2,
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data?.divisionCount ?? 0}
            </span>
          </div>
        );
      },
    },
    {
      id: 'dlNumber',
      Header: () => {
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
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 12,
                fontWeight: 500,
                color: '#9295a5',
                paddingLeft: '10px',
              }}
            >
              DL Number
            </span>
          </div>
        );
      },
      accessor: (data: CustomerData) => {
        return (
          <div
            style={{
              width: '6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 10,
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data?.dlNumber ?? '-'}
            </span>
          </div>
        );
      },
    },
    {
      id: 'gstNumber',
      Header: () => {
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
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 12,
                fontWeight: 500,
                color: '#9295a5',
                paddingLeft: '10px',
              }}
            >
              GST Number
            </span>
          </div>
        );
      },
      accessor: (data: CustomerData) => {
        return (
          <div
            style={{
              width: '6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 48,
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data?.wgstin ?? '-'}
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
              width: '8rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 12,
                fontWeight: 500,
                color: '#9295a5',
              }}
            >
              Groups
            </span>
          </div>
        );
      },
      accessor: (data: CustomerData) => {
        return (
          <div
            style={{
              width: '6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 28,
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data?.customerGroups ? renderGroups(data?.customerGroups) : ''}
            </span>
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
      accessor: (data: CustomerData) => {
        return (
          <div
            style={{
              alignItems: 'center',
              padding: '5px 16px',
              textAlign: 'center',
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              marginLeft: 30,
            }}
          >
            {renderPopOver(data)}
          </div>
        );
      },
    },
  ];

  return (
    <>
      <ReactTable
        columns={columns}
        data={customersList ?? []}
        navigation={() => {}}
        padding={6}
      />
      {inviteSuccessModal && renderModal()}
    </>
  );
};
