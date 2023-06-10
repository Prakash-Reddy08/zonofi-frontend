import React, { useState, useEffect, useContext } from 'react';
import Popup from 'reactjs-popup';
import { SVGS } from '../../Assets';
import {
  getCustomerState,
  updateSelectAllCustomers,
  updateCustomerSelectionById,
  updateReminderPayload,
  useAppSelector,
  dispatch,
} from '@zonofi/seller-rtk-store';
import moment from 'moment-timezone';
import { currencyFormat } from '@zonofi/seller-helpers';
import { ThemeContext, ReactTable, Avatar, titleTruncate, colors } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

const OutstandingCustomersList = (props: any) => {
  const {
    viewLedger,
    editCustomer,
    viewProfile,
    imageChar,
    renderGroups,
    renderPopOver,
    navigateDetailPage,
    inviteSuccessModal,
    renderModal,
    renderAddTeamModal,
    customersList,
    isSendReminder,
  } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const customerState = useAppSelector(getCustomerState);
  const selectedCustomerIds = customerState?.selectedCustomerIds;
  const isAllSelected = customerState?.isSelectAllCustomers;
  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    setData(
      customersList.map((x) => {
        return { ...x, id: x.inviteId };
      })
    );
  }, [customersList]);

  useEffect(() => {
    dispatch(updateReminderPayload({ inviteIds: selectedCustomerIds }));
  }, [selectedCustomerIds]);

  const handleAllSelection = (isSelected) => {
    dispatch(updateSelectAllCustomers({ isAllSelected: isSelected }));
    setData(
      data.map((x) => {
        return { ...x, isSelected: isSelected };
      })
    );
  };
  const handleCustomerSelection = (event, selectedId, isSelected) => {
    console.log('handleCustomer27', event, selectedId, isSelected);
    dispatch(
      updateCustomerSelectionById({ id: selectedId, selected: isSelected })
    );
    setData(
      data.map((x) => {
        return x.id === selectedId ? { ...x, isSelected: isSelected } : x;
      })
    );
    event.stopPropagation();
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
              height: 45,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              width: '16rem',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            {isSendReminder && (
              <div
                style={{
                  textAlign: 'center',
                  paddingLeft: 15,
                  cursor: 'pointer',
                }}
                onClick={() => {
                  handleAllSelection(!isAllSelected);
                }}
              >
                {isAllSelected ? (
                  <img src={SVGS.CheckBoxGreenSVG} alt="" />
                ) : (
                  <img src={SVGS.CheckBox} alt="" />
                )}
              </div>
            )}
             <span
              style={{
                fontWeight: 500,
                fontSize: 14,
                color: colors.manatee.color,
                fontFamily: theme.fontConfig.bold.fontFamily,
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
        isSelected: boolean;
      }) => {
        const profilePic = data.profilePic ?? '';
        const companyName = data.companyName ?? 'Unknown';
        console.log('handleCustomer27', data);
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '16rem',
              alignItems: 'center',
              paddingBottom: 5,
              paddingTop: 5,
              marginLeft: 20,
            }}
          >
            {isSendReminder && (
              <div
                style={{
                  textAlign: 'center',
                  paddingLeft: 15,
                  cursor: 'pointer',
                  paddingRight: 5,
                }}
                onClick={(event) => {
                  handleCustomerSelection(event, data?.id, !data?.isSelected);
                }}
              >
                {data?.isSelected ? (
                  <img src={SVGS.CheckBoxGreenSVG} alt="" />
                ) : (
                  <img src={SVGS.CheckBox} alt="" />
                )}
              </div>
            )}
           <span style={{ textDecoration: 'none',marginRight: 12 }}>
              <Avatar
                title={companyName}
                cfa={true}
                profileUrl={profilePic}
                size={32}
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
                  fontWeight: 600,
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  width: '12rem',
                  maxWidth: '85%',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                }}
              >
                {titleTruncate(companyName ?? '-', 18)}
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
                 {renderStatus(data.status)}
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
              height: 45,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              width: '10rem',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontWeight: 500,
                fontSize: 14,
                color: colors.manatee.color,
                fontFamily: theme.fontConfig.bold.fontFamily,
              }}
            >
              Customer Code
            </span>
          </div>
        );
      },
      accessor: (data: { distributorCode: any }) => {
        const customerCode = data.distributorCode ?? '-';
        return (
          <div
            style={{
              width: '10rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: -20,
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
      id: 'amount',
      Header: () => {
        return (
          <div
            style={{
              height: 45,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              width: '6rem',
              minWidth: 109,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'flex-start',
            }}
          >
            <span
              style={{
                fontWeight: 500,
                fontSize: 14,
                color: colors.manatee.color,
                fontFamily: theme.fontConfig.bold.fontFamily,
              }}
            >
              Amount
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
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: 3,
              justifyContent: 'flex-start',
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
              {currencyFormat.format(data?.outStandingBalance) ?? 0}
            </span>
          </div>
        );
      },
    },
    {
      id: 'dueDate',
      Header: () => {
        return (
          <div
            style={{
              height: 45,
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              display: 'flex',
              width: '11rem',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontWeight: 500,
                fontSize: 14,
                color: colors.manatee.color,
                fontFamily: theme.fontConfig.bold.fontFamily,
                paddingLeft: '10px',
              }}
            >
              Due Date
            </span>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              width: '11rem',
              display: 'flex',
              alignItems: 'center',
              marginLeft: 5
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
              {moment(data?.dueDate).format('Do MMMM') ?? '-'}
            </span>
          </div>
        );
      },
    },
    {
      id: 'lastPaymentDate',
      Header: () => {
        return (
          <div
            style={{
              height: 45,
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              display: 'flex',
              width: '11rem',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontWeight: 500,
                fontSize: 14,
                color: colors.manatee.color,
                fontFamily: theme.fontConfig.bold.fontFamily,
                paddingLeft: '10px',
              }}
            >
              Last Paid
            </span>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              width: '11rem',
              display: 'flex',
              alignItems: 'center',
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
              {moment(data?.lastPaymentDate).format('Do MMMM') ?? '-'}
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
              height: 45,
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'center',
              width: '5rem',
              alignItems: 'center',
            }}
          ></div>
        );
      },
      accessor: (data: { id: any }) => {
        const id = data?.id ?? '';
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
              <img src={SVGS.CreateIcon} alt="" />
            </a>
            <a
              onClick={(event) => viewProfile(event, id)}
              style={{ marginRight: '15%' }}
            >
              <img src={theme.enableEdit ? SVGS.User : SVGS.UserDark} alt="" />
            </a>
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
        data={data}
        navigation={() => {}}
        padding={6}
      />
      {inviteSuccessModal && renderModal()}
      {renderAddTeamModal()}
    </>
  );
};

export default OutstandingCustomersList;
