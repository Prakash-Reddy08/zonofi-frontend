import React, { useState } from 'react';
import { Colors } from '../../colors';
import { STRINGS } from '../../../Invoices/strings';
import { getInvoicePaymentStatusAsset } from '../../../Invoices/helpers';
//todo
import Popup from 'reactjs-popup';
import { MoreOptionArray2 } from '../../../Invoices/helpers';
import { InvoicesEntity } from '@zonofi/seller-store';
//todo
import moment from 'moment-timezone';
import { getFitlerSelectionOptionQueryParamCode } from '../../../Invoices/helpers/helpers';
import {
  PaymentInvoicesStatusParamCode,
  InvoiceSortDirection,
} from '../../../Invoices/types/enum';
import { useNavigation } from '@react-navigation/native';
import sortbyIcon from '../../../../Assets/sortbyIcon.svg';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = (
  moreOptionsEventHandler,
  setSortValue,
  sortInvoiceDateTableHeader,
  setSortInvoiceDateTableHeader,
  sortInvoiceAmountTableHeader,
  setSortInvoiceAmountTableHeader,
  sortCreatedDateTableHeader,
  setSortCreatedDateTableHeader
) => {
  let navigation = useNavigation();

  const getSvgComponent = (flip: boolean) => {
    return flip ? (
      <img
        src={sortbyIcon}
        style={{ transform: 'rotate(180deg)', marginLeft: '5px' }}
      />
    ) : (
      <img src={sortbyIcon} style={{ marginLeft: '5px' }} />
    );
  };

  const getSortDirectionValue = (flip: boolean) => {
    if (flip) {
      return InvoiceSortDirection.ascending;
    } else {
      return InvoiceSortDirection.descending;
    }
  };

  return [
    {
      id: 'createdDate',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'left',
              marginLeft: 10,
              width: 100,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.INVOICE_DATE}
            <div
              style={{
                cursor: 'pointer',
              }}
              onClick={() => {
                setSortCreatedDateTableHeader(!sortCreatedDateTableHeader);
                setSortValue({
                  sortDirection: getSortDirectionValue(
                    sortCreatedDateTableHeader
                  ),
                  sortBy: 'createdDate',
                });
              }}
            >
              {getSvgComponent(sortCreatedDateTableHeader)}
            </div>
          </div>
        );
      },
      accessor: (data: InvoicesEntity) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              marginLeft: 10,
              fontSize: 14,
              fontFamily: 'Fira Sans',
            }}
          >
            {moment(data.invoiceDate).format('Do MMMM, YYYY')}
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'docNumber',
      Header: () => {
        return (
          <div
            style={{
              textAlign: 'left',
              width: 100,
              marginLeft: 10,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.INVOICE_NUMBER}
          </div>
        );
      },
      accessor: (data: InvoicesEntity) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '100%',
              marginLeft: 10,
              display: 'flex',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
            }}
          >
            {data.docNumber}
          </div>
        );
      },
      alignment: 'flex-start',
      filter: 'fuzzyText',
      disableSortBy: true,
    },
    {
      id: 'dueDate',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'left',
              marginLeft: 10,
              width: 100,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.DUE_ON}
            <div
              style={{
                cursor: 'pointer',
              }}
              onClick={() => {
                setSortInvoiceDateTableHeader(!sortInvoiceDateTableHeader);
                setSortValue({
                  sortDirection: getSortDirectionValue(
                    sortInvoiceDateTableHeader
                  ),
                  sortBy: 'dueDate',
                });
              }}
            >
              {getSvgComponent(sortInvoiceDateTableHeader)}
            </div>
          </div>
        );
      },
      accessor: (data: InvoicesEntity) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '100%',
              marginLeft: 10,
              display: 'flex',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
            }}
          >
            {data.dueDate ? moment(data.dueDate).format('Do MMMM, YYYY') : ''}
          </div>
        );
      },
      disableFilters: true,
      alignment: 'flex-start',
    },
    {
      id: 'invoiceAmount',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              textAlign: 'left',
              marginLeft: 10,
              width: 100,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.AMOUNT}
            <div
              style={{
                cursor: 'pointer',
              }}
              onClick={() => {
                setSortInvoiceAmountTableHeader(!sortInvoiceAmountTableHeader);
                setSortValue({
                  sortDirection: getSortDirectionValue(
                    sortInvoiceAmountTableHeader
                  ),
                  sortBy: 'invoiceAmount',
                });
              }}
            >
              {getSvgComponent(sortInvoiceAmountTableHeader)}
            </div>
          </div>
        );
      },
      accessor: (data: InvoicesEntity) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '100px',
              display: 'flex',
              justifyContent: 'flex-end',
              marginLeft: 10,
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
            }}
          >
            ₹{data.invoiceAmount}
          </div>
        );
      },
      disableFilters: true,
      alignment: 'flex-end',
    },
    {
      id: 'Payment Id',
      Header: () => {
        return (
          <div
            style={{
              textAlign: 'left',
              marginLeft: 10,
              width: 80,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.PAYMENT_ID}
          </div>
        );
      },
      accessor: (data: InvoicesEntity) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {data.payments?.length > 0 ? (
              data.payments.slice(0, 1).map((p) => {
                return (
                  <a
                    onClick={(event) => {
                      event.stopPropagation();
                      //@ts-ignore
                      navigation.navigate('payments', {
                        screen: 'details',
                        params: { id: p.id, inviteId: data.inviteId },
                      });
                    }}
                  >
                    <div
                      style={{
                        alignItems: 'center',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'row',
                        marginLeft: 10,
                        fontSize: 14,
                        fontFamily: 'Fira Sans',
                        textDecorationLine: 'underline',
                      }}
                    >
                      {p.paymentRefCode?.length > 12
                        ? `${p.paymentRefCode.substring(0, 12)}...`
                        : p.paymentRefCode}
                    </div>
                  </a>
                );
              })
            ) : (
              <div
                style={{
                  alignItems: 'center',
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'row',
                  marginLeft: 10,
                  fontSize: 14,
                  fontFamily: 'Fira Sans',
                }}
              >
                -
              </div>
            )}
          </div>
        );
      },
      disableFilters: true,
      alignment: 'flex-start',
    },
    {
      id: 'status',
      Header: () => {
        return (
          <div
            style={{
              textAlign: 'left',
              marginLeft: 10,
              width: 70,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.STATUS}
          </div>
        );
      },
      accessor: (data: InvoicesEntity) => {
        let isOverDue =
          (data.invoiceStatus === PaymentInvoicesStatusParamCode.Pending ||
            data.invoiceStatus ===
              PaymentInvoicesStatusParamCode.PartiallyPaid) &&
          moment().diff(data.dueDate, 'days') > 0;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              width: '100%',
            }}
          >
            {getInvoicePaymentStatusAsset(
              getFitlerSelectionOptionQueryParamCode(
                isOverDue
                  ? PaymentInvoicesStatusParamCode.OverDue
                  : data.invoiceStatus,
                false
              )
            )}
            <div
              style={{
                alignItems: 'center',
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                marginLeft: 10,
                fontSize: 14,
                fontFamily: 'Fira Sans',
              }}
            >
              {`${
                data.invoiceStatus === 'PP' && isOverDue
                  ? 'Partially Paid - '
                  : ''
              } ${getFitlerSelectionOptionQueryParamCode(
                isOverDue
                  ? PaymentInvoicesStatusParamCode.OverDue
                  : data.invoiceStatus,
                false
              )}`}
            </div>{' '}
          </div>
        );
      },
      disableFilters: true,
      disableSortBy: true,
      alignment: 'flex-start',
    },
    {
      id: 'shareReminder',
      Header: () => {
        return (
          <div
            style={{
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
              marginLeft: 10,
            }}
          />
        );
      },
      accessor: (data: InvoicesEntity) => {
        return (
          <div
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 10,
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
            }}
          >
            {MoreOptionArray2.map((value) => {
              return (
                <Popup
                  position={'bottom right'}
                  trigger={
                    <a
                      style={{
                        marginRight: '22px',
                        padding: '3px',
                      }}
                      onClick={(event) => {
                        event.stopPropagation();
                        moreOptionsEventHandler(value.text, data);
                      }}
                    >
                      {value.icon}
                    </a>
                  }
                  on={'hover'}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      flex: 1,
                      height: 25,
                      width: 130,
                      backgroundColor: Colors.zonoMidnightSkyBackground,
                      padding: 5,
                      borderRadius: 5,
                      justifyContent: 'flex-start',
                    }}
                  >
                    {value.icon}
                    <div
                      style={{
                        fontFamily: 'Fira Sans',
                        fontSize: 14,
                        color: Colors.zonoWhite,
                      }}
                    >
                      {value.text}
                    </div>
                  </div>
                </Popup>
              );
            })}
          </div>
        );
      },
      alignment: 'flex-start',
    },
  ];
};
