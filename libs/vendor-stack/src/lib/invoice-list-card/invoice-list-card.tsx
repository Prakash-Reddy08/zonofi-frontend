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

enum InvoiceStatus {
  all = 'all',
  overdue = 'overdue',
  due = 'due',
  unpaid = 'unpaid',
  paid = 'paid',
  new = 'new',
}

enum InvoiceStatusCode {
  overdue = 'OD',
  due = 'D',
  unpaid = 'UD',
  paid = 'PD',
  new = 'N',
}

export const InvoiceListCard: React.FC<InvoiceListCardProps> = ({
  variant,
  navigateToListItem,
}) => {
  const custInviteData = getCustomerInvite(store.getState());
  const getTabs = (variant: string) => {
    switch (variant) {
      case InvoiceListVariants.invoice_details:
        return [
          {
            tabName: InvoiceStatus.unpaid,
            selected: true,
            badge: false,
          },
          {
            tabName: InvoiceStatus.paid,
            selected: false,
            badge: false,
          },
          {
            tabName: InvoiceStatus.new,
            selected: false,
            badge: true,
          },
        ];
      case InvoiceListVariants.by_seller:
        return [
          {
            tabName: InvoiceStatus.all,
            selected: true,
            badge: false,
          },
          {
            tabName: InvoiceStatus.overdue,
            selected: false,
            badge: false,
          },
          {
            tabName: InvoiceStatus.due,
            selected: false,
            badge: false,
          },
          {
            tabName: InvoiceStatus.new,
            selected: false,
            badge: true,
          },
        ];
      default:
        return [
          {
            tabName: '',
            selected: false,
            badge: false,
          },
        ];
    }
  };

  const getType = (variant: string) => {
    switch (variant) {
      case InvoiceListVariants.invoice_details:
        return InvoiceStatus.unpaid;
      case InvoiceListVariants.by_seller:
        return InvoiceStatus.all;
      default:
        return '';
    }
  };
  
  const [type, setType] = useState(getType(variant));
  const [headings, setHeadings] = useState<HeadingTabsProps[]>(
    getTabs(variant)
  );
  const [canViewData, setCanViewData] =
  useState(false);
  const [invoiceData, setInvoiceData] = useState<Invoice[]>();
  const [sellerData, setSellerData] = useState<SellerInvoice[]>();

  const getData = (variant: string) => {
    switch (variant) {
      case InvoiceListVariants.by_seller: {
        const getStatusByType = (Type: string) => {
          let status = '';
          switch (Type) {
            case InvoiceStatus.overdue: {
              status = InvoiceStatusCode.overdue;
              break;
            }
            case InvoiceStatus.due: {
              status = InvoiceStatusCode.due;
              break;
            }
            case InvoiceStatus.new: {
              status = InvoiceStatusCode.new;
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
        useEffect(() => {
          if (!_.isEmpty(sellerData)) {
              setCanViewData(true);
          }
        }, [sellerData]);
        return {
          variant: variant,
          data: sellerData,
        };
      }
      case InvoiceListVariants.invoice_details: {
        const getStatusByType = (Type: string) => {
          let status = '';
          switch (Type) {
            case InvoiceStatus.unpaid: {
              status = InvoiceStatusCode.unpaid;
              break;
            }
            case InvoiceStatus.paid: {
              status = InvoiceStatusCode.paid;
              break;
            }
            default: {
              status = InvoiceStatusCode.new;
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

        useEffect(() => {
          if (!_.isEmpty(invoiceData)) {
              setCanViewData(true);
          }
        }, [invoiceData]);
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
      canView={canViewData}
      headings={headings}
      changeTabs={changeTabs}
      navigateToListItem={(id) => navigateToListItem(id)}
      info={getData(variant)}
    />
  );
};
