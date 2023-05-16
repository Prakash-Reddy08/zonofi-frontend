import React, { useContext } from 'react';
import { Colors } from '../colors';
import CustomAvatar from '../../CustomAvatar';
import Popup from 'reactjs-popup';
import { SVGS } from '../../Assets';
import { TouchableOpacity, View, Text } from 'react-native';
import ReactTable from '../../ReactTable';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import {
  CustomerData,
  getCustomerState,
  useAppSelector,
  getWorkspaceId,
  useLazyGetCustomerPartyAccountQuery,
} from '@zonofi/seller-rtk-store';
import { useLinkTo, useNavigation } from '@react-navigation/native';
interface CustomerListProps {
  customersList?: CustomerData[];
}

export const CustomersData: React.FC<CustomerListProps> = ({
  customersList,
}) => {
  const linkTo = useLinkTo();
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerState = useAppSelector(getCustomerState);
  const [fetchCustomerPartyAccount] = useLazyGetCustomerPartyAccountQuery();
  const getCustomer = async (id: string) => {
    const ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      inviteId: id,
      startDate: `${ledgerDate.startDate} 00:00:00`,
      endDate: `${ledgerDate.endDate} 23:59:59`,
      includeLastPayment: true,
      pageSize: 20,
      pageNo: 1,
      includeDueInvoice: true,
      includeOpeningBalance: true,
    };
    fetchCustomerPartyAccount(payloadObj);
  };
  const imageChar = (name) => {
    return name.replace(/[^a-zA-Z]/g, '').substring(0, 2);
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
              // backgroundColor: '#34353e',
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
            <div>
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  height: '32px',
                }}
              >
                <p
                  style={{
                    fontSize: 14,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    fontWeight: 'bolder',
                    color: theme.text.primary,
                  }}
                >
                  Assign to a Group
                </p>
              </TouchableOpacity>
            </div>

            {item?.customerGroups?.length > 0 && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 8,
                }}
              >
                <TouchableOpacity>
                  <Text
                    style={{
                      color: theme.text.primary,
                      fontWeight: '600',
                    }}
                  >
                    Edit Assigned Groups
                  </Text>
                </TouchableOpacity>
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
        return 'Invited';
      case 'N':
        return 'Not Invited';
      case 'A':
        return 'Accepted';
      default:
        return '';
    }
  };

  const renderContext = (color, status, icon) => (
    <div style={{flexDirection: 'row', alignItems: 'center'}}>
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
  const renderStatus = (value) => {
    const status = getStatus(value);
    switch (value) {
      case 'P':
        return renderContext('#F39C26' , status,  ['entypo', 'back-in-time']);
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
      accessor: (data) => {
        return (
          <div
            style={{
              width: '6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: -25,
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
              {data?.statusCode ?? '-'}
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
              marginLeft: 1,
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
      accessor: (data) => {
        return (
          <div
          style={{
            width: '6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: -25,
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
            {data?.noOfDivisions ?? 0}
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
      accessor: (data) => {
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
      accessor: (data) => {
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
      accessor: (data) => {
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
            {data?.groups ?? '-'}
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
    <ReactTable
      columns={columns}
      data={customersList ?? []}
      navigation={() => {}}
      padding={6}
    />
  );
};
