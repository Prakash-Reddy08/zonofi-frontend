import React, { useContext } from 'react';
import { Colors } from '../colors';
import CustomAvatar from '../../CustomAvatar';
import Popup from 'reactjs-popup';
import { SVGS } from '../../Assets';
import { Pressable, View, Text } from 'react-native';
import ReactTable from '../../ReactTable';
import { CustomerData } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

interface CustomerListProps {
  customersList?: CustomerData[];
}

export const CustomersData: React.FC<CustomerListProps> = ({
  customersList,
}) => {
  const imageChar = (name) => {
    return name.replace(/[^a-zA-Z]/g, '').substring(0, 1);
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(theme, 'theme');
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

  const renderPopOver = (item) => {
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
              <Pressable
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  height: '32px',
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
              </Pressable>
            </div>

            {item?.customerGroups?.length > 0 && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 8,
                }}
              >
                <Pressable>
                  <Text
                    style={{
                      color: '#fff',
                      fontWeight: '600',
                    }}
                  >
                    Edit Assigned Groups
                  </Text>
                </Pressable>
              </View>
            )}
          </div>
        </Popup>
      </div>
    );
  };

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
        profilePic: string;
        status: string;
        companyName: string;
        id: string;
        distributorCode: string;
        senderWorkspaceId: string;
      }) => {
        const profilePic = data.profilePic ?? '';
        const companyName = data.companyName ?? 'Unknown';
        const status = getStatus(data.status);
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
                  textDecoration: 'none',
                  fontFamily: 'Fira Sans',
                  fontWeight: 600,
                  fontSize: 16,
                  color: theme.text.primary,
                  width: '15rem',
                  maxWidth: '85%',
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
                  {/* <img src={SVGS.UserAddIcon} alt="user+" /> */}
                  <Icon
                    type={'feather'}
                    name={'user-plus'}
                    size={12}
                    color={theme.text.primary}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      fontFamily: 'Fira Sans',
                      color: theme.text.primary,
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
      accessor: (data: { distributorCode: string }) => {
        const customerCode = data.distributorCode ?? '-';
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
                      fontFamily: 'Fira Sans',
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
                      fontFamily: 'Fira Sans',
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
      accessor: (data: { phone: string }) => {
        const mobileNumber = data?.phone?.slice(1, 13) ?? '-';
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
      id: 'routeGroups',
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
              Route Group
            </span>
          </div>
        );
      },
      accessor: (data: { routeGroups }) => {
        const routeGroups = data?.routeGroups ?? [];
        return (
          <div style={{ width: '13rem' }}>
            {renderGroups(routeGroups) ?? '-'}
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
              Other Groups
            </span>
          </div>
        );
      },
      accessor: (data: { customerGroups }) => {
        const customerGroups = data?.customerGroups ?? [];
        return (
          <div style={{ width: '13rem' }}>{renderGroups(customerGroups)}</div>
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
      accessor: (data: { id: string }) => {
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
            <Pressable style={{ marginRight: '15%' }}>
              <img src={SVGS.UploadInvoice} alt="upload!" />
            </Pressable>
            <Pressable style={{ marginRight: '15%' }}>
              <img src={SVGS.CreateIcon} alt="create!" />
            </Pressable>
            <Pressable style={{ marginRight: '15%' }}>
              <img src={SVGS.User} alt="user" />
            </Pressable>
            {renderPopOver(data)}
          </div>
        );
      },
    },
  ];

  return (
    <ReactTable
      columns={columns}
      data={customersList ?? []}
      isCustomer={true}
      navigation={() => {}}
      padding={6}
    />
  );
};
