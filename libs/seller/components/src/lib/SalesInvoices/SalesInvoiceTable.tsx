import React from 'react';
import { Colors } from '../Invoices/colors';
import { STRINGS } from '../Invoices/strings';
import {
  getFitlerSelectionOptionQueryParamCode,
  getInvoicePaymentStatusAsset,
  MoreOptionArray2,
} from '../Invoices/helpers';
import Popup from 'reactjs-popup';
import moment from 'moment-timezone';
import {
  PaymentInvoicesStatusParamCode,
  InvoiceSortDirection,
} from '../Invoices/types/enum';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../Assets';
import { Invoice } from '@zonofi/seller-rtk-store';
import { View } from 'react-native';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const SalesInvoiceTableColumns = (
  moreOptionsEventHandler,
  setSortValue,
  sortInvoiceDateTableHeader,
  setSortInvoiceDateTableHeader,
  sortInvoiceAmountTableHeader,
  setSortInvoiceAmountTableHeader,
  sortCreatedDateTableHeader,
  setSortCreatedDateTableHeader
) => {
  const navigation = useNavigation();

  const getSvgComponent = (flip: boolean) => {
    return flip ? (
      <img
        src={SVGS.SortByIcon}
        style={{ transform: 'rotate(180deg)', marginLeft: '5px' }}
        alt=""
      />
    ) : (
      <img src={SVGS.SortByIcon} style={{ marginLeft: '5px' }} alt="" />
    );
  };

  const getSortDirectionValue = (flip: boolean) => {
    if (flip) {
      return InvoiceSortDirection.ascending;
    } else {
      return InvoiceSortDirection.descending;
    }
  };

  const sortDate = () => {
    setSortCreatedDateTableHeader(!sortCreatedDateTableHeader);
    setSortValue({
      sortDirection: getSortDirectionValue(sortCreatedDateTableHeader),
      sortBy: 'invoiceDate',
    });
  };

  const sortDueDate = () => {
    setSortInvoiceDateTableHeader(!sortInvoiceDateTableHeader);
    setSortValue({
      sortDirection: getSortDirectionValue(sortInvoiceDateTableHeader),
      sortBy: 'dueDate',
    });
  };

  const sortAmount = () => {
    setSortInvoiceAmountTableHeader(!sortInvoiceAmountTableHeader);
    setSortValue({
      sortDirection: getSortDirectionValue(sortInvoiceAmountTableHeader),
      sortBy: 'invoiceAmount',
    });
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
              onClick={sortDate}
            >
              {getSvgComponent(sortCreatedDateTableHeader)}
            </div>
          </div>
        );
      },
      accessor: (data: Invoice) => {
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
            {moment(data.invoiceDate).format('Do MMM, YYYY')}
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'customerName',
      Header: () => {
        return (
          <div
            style={{
              textAlign: 'left',
              width: 100,
              marginLeft: 1,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.CUSTOMER_NAME}
          </div>
        );
      },
      accessor: (data: Invoice) => {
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
            {data.customerName}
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
              marginLeft: 1,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.INVOICE_NUMBER}
          </div>
        );
      },
      accessor: (data: Invoice) => {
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
              onClick={sortDueDate}
            >
              {getSvgComponent(sortInvoiceDateTableHeader)}
            </div>
          </div>
        );
      },
      accessor: (data: Invoice) => {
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
            {data.dueDate ? moment(data.dueDate).format('Do MMM, YYYY') : ''}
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
              onClick={sortAmount}
            >
              {getSvgComponent(sortInvoiceAmountTableHeader)}
            </div>
          </div>
        );
      },
      accessor: (data: Invoice) => {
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
      accessor: (data: Invoice) => {
        const isOverDue =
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
              {data?.invoiceStatus === 'PP' && isOverDue
                ? 'Partially Paid'
                : getFitlerSelectionOptionQueryParamCode(
                    isOverDue
                      ? PaymentInvoicesStatusParamCode.OverDue
                      : data?.invoiceStatus,
                    false
                  )}
            </div>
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
      accessor: (data: Invoice) => {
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
              const check = ['PD', 'C'].includes(
                //@ts-ignore
                data?.invoiceStatus
              );
              return (
                <Popup
                  position={'bottom right'}
                  trigger={
                    // eslint-disable-next-line jsx-a11y/anchor-is-valid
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
                      {!check ? value.icon : <View />}
                    </a>
                  }
                  disabled={check}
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
