// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Colors } from '../colors';
import CustomAvatar from '../../CustomAvatar';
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
import ReactTable from '../../ReactTable';
import { currencyFormat } from '@zonofi/seller-helpers';
import { xor } from 'lodash';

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
  const customerState = useAppSelector(getCustomerState);
  const selectedCustomerIds = customerState?.selectedCustomerIds;
  const isAllSelected = customerState?.isSelectAllCustomers;
  const [data, setData] = useState<any[]>([]);
  console.log(data, 'OutstandingCustomersList');
  useEffect(() => {
    setData(
      customersList.map((x) => {
        return { ...x, id: x.inviteId };
      })
    );
  }, [customersList]);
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
    console.log('handleCustomer27', event, selectedId, isSelected)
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
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
                textAlign: 'left',
                paddingLeft: '15px',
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
        console.log('handleCustomer27', data)
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '20rem',
              alignItems: 'center',
              paddingBottom: 5,
              paddingTop: 5,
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
                  color: Colors.zonoWhite,
                  width: '15rem',
                  maxWidth: '85%',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                }}
              >
                {companyName}
              </span>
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
      id: 'amount',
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
              Amount
            </span>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              width: '10rem',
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
              height: 30,
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              display: 'flex',
              width: '11rem',
            }}
          >
            <span
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 12,
                fontWeight: 500,
                color: '#9295a5',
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
              height: 30,
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              display: 'flex',
              width: '11rem',
            }}
          >
            <span
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 12,
                fontWeight: 500,
                color: '#9295a5',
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
                color: Colors.zonoWhite,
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
              <img src={SVGS.User} alt="" />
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
        navigation={()=> {}}
      />
      {inviteSuccessModal && renderModal()}
      {renderAddTeamModal()}
    </>
  );
};

export default OutstandingCustomersList;
