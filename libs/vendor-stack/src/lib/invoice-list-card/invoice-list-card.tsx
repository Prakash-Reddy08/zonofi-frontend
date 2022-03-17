import React, { useEffect, useState } from 'react';
import {
  getCustomerInvite,
  store,
  useLazyGetInvoiceDetailsBySellerQuery,
  Invoice,
  SellerInvoice,
  useLazyGetInvoiceBySellerQuery,
} from '@zonofi/store';
import _ from 'lodash';
import { InvoiceList } from '../invoice-list/invoice-list';

export enum InvoiceListVariants {
  invoice_details = 'invoice_details',
  by_seller = 'by_seller',
}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface InvoiceListCardProps {
  variant: 'invoice_details' | 'by_seller';
  navigateToListItem: (id: string) => void;
}

export interface HeadingTabsProps {
  tabName: string;
  selected: boolean;
  badge: boolean;
}

export const InvoiceListCard: React.FC<InvoiceListCardProps> = ({
  variant,
  navigateToListItem,
}) => {
  const custInviteData = getCustomerInvite(store.getState());
  const [headings, setHeadings] = useState<HeadingTabsProps[]>(
    variant === 'invoice_details'
      ? [
          {
            tabName: 'unpaid',
            selected: true,
            badge: false,
          },
          {
            tabName: 'paid',
            selected: false,
            badge: false,
          },
          {
            tabName: 'new',
            selected: false,
            badge: true,
          },
        ]
      : variant === 'by_seller'
      ? [
          {
            tabName: 'all',
            selected: true,
            badge: false,
          },
          {
            tabName: 'overdue',
            selected: false,
            badge: false,
          },
          {
            tabName: 'due',
            selected: false,
            badge: false,
          },
          {
            tabName: 'new',
            selected: false,
            badge: true,
          },
        ]
      : [
          {
            tabName: '',
            selected: false,
            badge: false,
          },
        ]
  );
  const [type, setType] = useState(
    variant === 'invoice_details'
      ? 'unpaid'
      : variant === 'by_seller'
      ? 'all'
      : ''
  );

  const [invoiceData, setInvoiceData] = useState<Invoice[]>();
  const [sellerData, setSellerData] = useState<SellerInvoice[]>();

  const getData = (variant: string) => {
    switch (variant) {
      case InvoiceListVariants.by_seller: {
        const getStatusByType = (Type: string) => {
          let status = '';
          switch (Type) {
            case 'overdue': {
              status = 'OD';
              break;
            }
            case 'due': {
              status = 'D';
              break;
            }
            case 'new': {
              status = 'N';
              break;
            }
            default: {
              break;
            }
          }
          return status;
        };
        const [getSellerRequest, getSellerResponse] =
          useLazyGetInvoiceBySellerQuery();

        useEffect(() => {
          if (
            !getSellerResponse.isUninitialized &&
            getSellerResponse.isSuccess
          ) {
            setSellerData(getSellerResponse?.data?.invoices);
          }
        }, [getSellerResponse]);

        useEffect(() => {
          if (
            type &&
            custInviteData.buyer?.workspaceId &&
            custInviteData.seller?.workspaceId
          ) {
            getSellerRequest({
              pageNo: 1,
              pageSize: 20,
              invoiceStatus: getStatusByType(type),
              buyerWorkspaceId: custInviteData.buyer?.workspaceId,
            });
          }
        }, [type]);
        return {
          variant: variant,
          data: sellerData,
        };
      }
      case InvoiceListVariants.invoice_details: {
        const getStatusByType = (Type: string) => {
          let status = '';
          switch (Type) {
            case 'unpaid': {
              status = 'UD';
              break;
            }
            case 'paid': {
              status = 'PD';
              break;
            }
            default: {
              status = 'N';
              break;
            }
          }
          return status;
        };
        const [getInvoiceRequest, getInvoiceResponse] =
          useLazyGetInvoiceDetailsBySellerQuery();

        useEffect(() => {
          if (getInvoiceResponse?.isSuccess && getInvoiceResponse?.data) {
            setInvoiceData(getInvoiceResponse?.data?.invoices);
          }
        }, [getInvoiceResponse]);

        useEffect(() => {
          if (
            type &&
            custInviteData.buyer?.workspaceId &&
            custInviteData.seller?.workspaceId
          ) {
            getInvoiceRequest({
              pageNo: 1,
              pageSize: 20,
              invoiceStatus: getStatusByType(type),
              buyerWorkspaceId: custInviteData.buyer?.workspaceId,
              sellerWorkspaceId: custInviteData.seller?.workspaceId,
            });
          }
        }, [type]);
        return {
          variant: variant,
          data: invoiceData,
        };
      }
      default:
        return {
          variant: '',
          data: [],
        };
    }
  };

  const tabs = [...headings];
  const changeTabs = (selectedValue: string) => {
    setType(selectedValue);
    tabs?.map((value) => {
      value.tabName === selectedValue
        ? (value.selected = true)
        : (value.selected = false);
    });
    setHeadings(tabs);
  };

  return (
    <InvoiceList
      headings={headings}
      changeTabs={changeTabs}
      navigateToListItem={(id) => navigateToListItem(id)}
      info={getData(variant)}
    />
  );
};
