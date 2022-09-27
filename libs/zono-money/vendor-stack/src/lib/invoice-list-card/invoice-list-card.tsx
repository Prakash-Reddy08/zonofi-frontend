import React, { forwardRef, useEffect, useState } from 'react';
import {
  getCustomerInvite,
  store,
  Invoice,
  SellerInvoice,
  useGetInvoiceBySellerMutation,
  InvoiceStatus,
  InvoiceStatusCode,
  updatelastViewedNewInvoiceDate,
  getLastViewedNewInvoiceDate,
  useGetInvoiceDetailsBySellerMutation,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import { InvoiceList } from '../invoice-list/invoice-list';
import { useDispatch } from 'react-redux';
import { getDaysDifference } from '@zonofi/zono-money-helpers';

export enum InvoiceListVariants {
  invoice_details = 'invoice_details',
  by_seller = 'by_seller',
}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface InvoiceListCardProps {
  variant: 'invoice_details' | 'by_seller';
  triggerNavigation: (id: string) => void;
  isScrolled?: boolean;
  getSelectedTabValue?: (tab: string) => void;
  ref?: React.ForwardedRef<unknown>;
}

interface HeadingTabsProps {
  tabName: string;
  selected: boolean;
  badge: boolean;
}

interface InvoiceDataState {
  type: InvoiceStatus;
  invoiceData: Invoice[];
  page: number;
}

const InvoiceInitialState: InvoiceDataState[] = [
  {
    type: InvoiceStatus.paid,
    invoiceData: [],
    page: 1,
  },
  {
    type: InvoiceStatus.unpaid,
    invoiceData: [],
    page: 1,
  },
  {
    type: InvoiceStatus.new,
    invoiceData: [],
    page: 1,
  },
];

export const InvoiceListCard: React.FC<InvoiceListCardProps> = forwardRef(
  ({ variant, triggerNavigation, isScrolled, getSelectedTabValue }, ref) => {
    const custInviteData = getCustomerInvite(store.getState());
    const [getNewInvoiceRequest, getNewInvoiceResponse] =
      useGetInvoiceDetailsBySellerMutation();
    const [latestInvoiceDate, setLatestInvoiceDate] = useState<string>('');
    const lastViewdNewInvoiceDate = getLastViewedNewInvoiceDate(
      store.getState()
    );
    const [canViewNewNotifyTag, setCanViewNewNotifyTag] = useState(true);

    const dispatch = useDispatch();
    const [canViewData, setCanViewData] = useState(false);
    const [sellerData, setSellerData] = useState<SellerInvoice[]>();
    const [getInvoiceRequest, getInvoiceResponse] =
      useGetInvoiceDetailsBySellerMutation();
    const [invoiceData, setInvoiceData] =
      useState<InvoiceDataState[]>(InvoiceInitialState);

    const [unpaidPageNumber, setUnpaidPageNumber] = useState(1);
    const [paidPageNumber, setPaidPageNumber] = useState(1);
    const [newPageNumber, setNewPageNumber] = useState(1);
    const [extraLoading, setExtraLoading] = useState(false);
    const [viewHeadingTabs, setViewHeadingTabs] = useState(false);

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

    const getSelectedTab = () => {
      return type;
    };

    React.useImperativeHandle(ref, () => ({ type, getSelectedTab }));

    const tabs = [...headings];
    const changeTabs = (selectedValue: string) => {
      if (!_.isUndefined(getSelectedTabValue)) {
        getSelectedTabValue(selectedValue);
      }
      setType(selectedValue);
      setCanViewData(false);
      tabs?.map((value) => {
        value.tabName === selectedValue
          ? (value.selected = true)
          : (value.selected = false);
      });
      setHeadings(tabs);
    };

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

    const getInvoiceData = (type: string) => {
      const invoiceGroup = invoiceData.find((value) => value.type === type);
      return _.filter(invoiceGroup?.invoiceData, [
        'inviteId',
        custInviteData.inviteId,
      ]);
    };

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
            useGetInvoiceBySellerMutation();

          useEffect(() => {
            if (
              !getSellerResponse.isUninitialized &&
              getSellerResponse.isSuccess
            ) {
              setSellerData(getSellerResponse?.data?.invoices);
            }
          }, [getSellerResponse]);

          useEffect(() => {
            if (type && custInviteData.buyer?.workspaceId) {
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
          return {
            variant: variant,
            data: getInvoiceData(type),
          };
        }

        default:
          return {
            variant: '',
            data: [],
          };
      }
    };

    const checkIfArraysAreEqual = (a: Invoice[], b: Invoice[]) => {
      const aSorted = a
        .slice()
        .sort((t, h) => t.invoiceAmount - h.invoiceAmount);
      const bSorted = b
        .slice()
        .sort((t, h) => t.invoiceAmount - h.invoiceAmount);
      const aIDs = aSorted.map((val) => val.id);
      const bIDs = bSorted.map((val) => val.id);
      return _.isEqual(aIDs, bIDs);
    };

    const appendNewDataInvoiceArray = (
      newData: Invoice[],
      oldData: Invoice[]
    ) => {
      if (!checkIfArraysAreEqual(oldData, newData)) {
        //TODO : Need to give valid fix
        return _.uniqBy([...oldData, ...newData], 'id');
      } else {
        return oldData;
      }
    };

    const updateInvoiceData = (type: string) => {
      const invoiceGroup = [...invoiceData];
      if (
        getInvoiceResponse.isSuccess &&
        !_.isEmpty(getInvoiceResponse?.data?.invoices)
      ) {
        invoiceGroup.find(
          (p) =>
            p.type === type &&
            (_.isEmpty(p.invoiceData)
              ? (p.invoiceData = getInvoiceResponse.data.invoices)
              : (p.invoiceData = appendNewDataInvoiceArray(
                  getInvoiceResponse.data.invoices,
                  p.invoiceData
                )),
            true)
        );
        setInvoiceData(invoiceGroup);
      }
    };

    useEffect(() => {
      setTimeout(() => {
        setViewHeadingTabs(true);
      }, 1000);
    }, []);

    const getPageNo = (type: string) => {
      let pageNo;
      switch (type) {
        case InvoiceStatus.unpaid:
          pageNo = unpaidPageNumber;
          break;
        case InvoiceStatus.paid:
          pageNo = paidPageNumber;
          break;
        case InvoiceStatus.new:
          pageNo = newPageNumber;
          break;
        default:
          pageNo = 1;
          break;
      }
      return pageNo;
    };

    useEffect(() => {
      if (
        custInviteData.buyer?.workspaceId &&
        custInviteData.seller?.workspaceId
      ) {
        getNewInvoiceRequest({
          pageNo: 1,
          pageSize: 1,
          invoiceStatus: 'N',
          buyerWorkspaceId: custInviteData.buyer?.workspaceId,
          sellerWorkspaceId: custInviteData.seller?.workspaceId,
        });
      }
    }, []);

    useEffect(() => {
      if (getNewInvoiceResponse?.isSuccess && getNewInvoiceResponse?.data) {
        if (!_.isEmpty(getNewInvoiceResponse?.data?.invoices.length)) {
          const latestInvoiceData =
            getNewInvoiceResponse?.data?.invoices[0].invoiceDate;
          setLatestInvoiceDate(latestInvoiceData);
          if (lastViewdNewInvoiceDate) {
            const dateDiff = getDaysDifference(
              latestInvoiceData,
              lastViewdNewInvoiceDate
            );
            if (dateDiff && dateDiff > 1) setCanViewNewNotifyTag(true);
            else setCanViewNewNotifyTag(false);
          } else setCanViewNewNotifyTag(true);
        } else setCanViewNewNotifyTag(false);
      }
    }, [getNewInvoiceResponse]);

    useEffect(() => {
      if (!_.isEmpty(getInvoiceData(type)) || getPageNo(type) > 1) {
        setTimeout(() => {
          setCanViewData(true);
        }, 2000);
      }
    }, [invoiceData, paidPageNumber, unpaidPageNumber, newPageNumber, type]);

    useEffect(() => {
      if (type === InvoiceStatus.new) {
        setCanViewNewNotifyTag(false);
        if (latestInvoiceDate) {
          const dateDiff = getDaysDifference(
            latestInvoiceDate,
            lastViewdNewInvoiceDate
          );
          if (!lastViewdNewInvoiceDate || (dateDiff && dateDiff > 0)) {
            dispatch(updatelastViewedNewInvoiceDate(latestInvoiceDate));
          }
        }
      }
    }, [type]);

    useEffect(() => {
      updateInvoiceData(type);
    }, [getInvoiceResponse.data?.invoices]);

    useEffect(() => {
      if (isScrolled && !_.isEmpty(getInvoiceResponse.data?.invoices)) {
        switch (type) {
          case InvoiceStatus.unpaid:
            setUnpaidPageNumber(unpaidPageNumber + 1);
            break;
          case InvoiceStatus.paid:
            setPaidPageNumber(paidPageNumber + 1);
            break;
          case InvoiceStatus.new:
            setNewPageNumber(newPageNumber + 1);
            break;
          default:
            break;
        }
      }
    }, [isScrolled]);

    useEffect(() => {
      if (getPageNo(type) > 1) {
        if (getInvoiceResponse.isLoading) {
          setExtraLoading(true);
        } else {
          setExtraLoading(false);
        }
      }
    }, [paidPageNumber, unpaidPageNumber, newPageNumber, getInvoiceResponse]);

    useEffect(() => {
      if (getPageNo(type) === 1) {
        getInvoiceRequest({
          pageNo: getPageNo(type),
          pageSize: 20,
          invoiceStatus: getStatusByType(type),
          buyerWorkspaceId: custInviteData.buyer?.workspaceId,
          sellerWorkspaceId: custInviteData.seller?.workspaceId,
        });
      } else {
        if (!_.isEmpty(getInvoiceResponse.data?.invoices)) {
          getInvoiceRequest({
            pageNo: getPageNo(type),
            pageSize: 20,
            invoiceStatus: getStatusByType(type),
            buyerWorkspaceId: custInviteData.buyer?.workspaceId,
            sellerWorkspaceId: custInviteData.seller?.workspaceId,
          });
        }
      }
    }, [type, paidPageNumber, unpaidPageNumber, newPageNumber]);

    return (
      <InvoiceList
        canView={canViewData}
        viewHeadingTabs={viewHeadingTabs}
        headings={headings}
        changeTabs={changeTabs}
        navigateToListItem={(id) => triggerNavigation(id)}
        info={getData(variant)}
        type={type}
        extraLoading={extraLoading}
        canViewNewNotifyTag={canViewNewNotifyTag}
      />
    );
  }
);
