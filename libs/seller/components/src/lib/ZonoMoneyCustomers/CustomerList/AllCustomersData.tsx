// @ts-nocheck
import React, { useMemo, useState } from 'react';
import { Colors } from '../colors';
import CustomAvatar from '../../CustomAvatar';
import Popup from 'reactjs-popup';
import { SVGS } from '../../Assets';
import {
  invoiceInformation,
  ledgerInformation,
  paymentInformation,
  updateInviteId,
  dispatch,
} from '@zonofi/seller-store';
//todo
import moment from 'moment-timezone';
import ReactTable from '../../ReactTable';

const AllCustomersList = (props: any) => {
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
  } = props;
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
        profilePic: any;
        status: any;
        companyName: any;
        id: string;
        distributorCode: any;
        senderWorkspaceId: any;
      }) => {
        let profilePic = data.profilePic ?? '';
        let companyName = data.companyName ?? 'Unknown';
        let status = getStatus(data.status);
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
      accessor: (data: { routeGroups: any }) => {
        let routeGroups = data?.routeGroups ?? [];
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
      accessor: (data: { customerGroups: any }) => {
        let customerGroups = data?.customerGroups ?? [];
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
              onClick={(event) => viewLedger(event, id)}
              style={{ marginRight: '15%' }}
            >
              <img src={SVGS.UploadInvoice} />
            </a>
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
  ];

  return (
    <>
      <ReactTable
        columns={columns}
        data={customersList}
        isCustomer={true}
        navigation={navigateDetailPage}
      />
      {inviteSuccessModal && renderModal()}
      {renderAddTeamModal()}
    </>
  );
};

export default AllCustomersList;
