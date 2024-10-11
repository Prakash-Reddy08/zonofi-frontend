import {
  ChannelTypeEnum,
  getThreadTabNavigationValue,
  getWorkspaceId,
  useAppSelector,
  useGetThreadFiltersMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React, {
  MouseEvent,
  SyntheticEvent,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import Tab from '@mui/material/Tab';
import { ThreadFilterAccordian } from '../components/accordian';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

const keyToTitleMap: Record<string, string> = {
  campaign: 'Campaign',
  dispatch: 'Dispatchs',
  invoice: 'Invoices',
  orderStatus: 'Order',
  payment: 'Payments',
  priceList: 'Price List',
};

export const useThreadsFilter = () => {
  const { theme } = useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  const [selectedFilterTab, setSelectedFilterTab] = useState(0);
  const [appliedFilters, setAppliedFilters] = useState<{
    transactionStatus: string[];
    teamMember: string[];
  }>({
    transactionStatus: [],
    teamMember: [],
  });

  const handleChange = (event: SyntheticEvent, newValue: number) => {
    setSelectedFilterTab(newValue);
  };

  const [listThreadFilters, listThreadFiltersResponse] =
    useGetThreadFiltersMutation();

  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const tabs = useMemo(() => {
    if (listThreadFiltersResponse?.isSuccess) {
      switch (threadTabNavigationValue) {
        case ChannelTypeEnum.CUSTOMERTHREAD:
          return [
            <Tab
              label="Transaction Status"
              className="threads-filter-tab comms-font-size-regular"
              style={{ ...theme.fontConfig.semiBold }}
            />,
            <Tab
              label="Team Members"
              className="threads-filter-tab comms-font-size-regular"
              style={{ ...theme.fontConfig.semiBold }}
            />,
          ];
        case ChannelTypeEnum.ISSUETHREAD:
          return [
            <Tab
              label="Transaction Status"
              className="threads-filter-tab comms-font-size-regular"
              style={{ ...theme.fontConfig.semiBold }}
            />,
            <Tab
              label="Customers"
              className="threads-filter-tab comms-font-size-regular"
              style={{ ...theme.fontConfig.semiBold }}
            />,
          ];
        case ChannelTypeEnum.GROUPTHREAD:
          return [];
        default:
          return [];
      }
    }
    return [];
  }, [listThreadFiltersResponse, threadTabNavigationValue]);

  const onClickCheckboxTransaction = (item: string, key: string) => {
    setAppliedFilters((prevState) => {
      let transactionStatus: string[] = [...prevState?.transactionStatus];
      if (transactionStatus?.find((i) => i === `${key}-${item}`)) {
        transactionStatus = transactionStatus?.filter(
          (i) => i !== `${key}-${item}`
        );
      } else {
        transactionStatus?.push(`${key}-${item}`);
      }
      return {
        ...prevState,
        transactionStatus,
      };
    });
  };

  const getTransactionFilters = useMemo(() => {
    let result: any[] = [];
    if (
      listThreadFiltersResponse?.isSuccess &&
      listThreadFiltersResponse?.data?.status
    ) {
      let statusesObj = listThreadFiltersResponse?.data?.status;
      Object.keys(statusesObj)?.forEach((key: any) => {
        let items: string[] = statusesObj[key];
        if (items?.length !== 0) {
          const body = items?.map((item) => {
            const isSelected = appliedFilters?.transactionStatus?.find(
              (i) => i === `${key}-${item}`
            );
            return (
              <div
                className="thread-filter-item"
                onClick={() => onClickCheckboxTransaction(item, key)}
              >
                <img
                  alt="checkbox"
                  className="erp-sync-checkbox"
                  src={
                    isSelected
                      ? COMMS_SVGS.CheckboxCheckedSVG
                      : COMMS_SVGS.CheckboxUncheckedSVG
                  }
                />
                <span
                  style={theme.fontConfig.regular}
                  className="comms-font-size-regular"
                >
                  {item}
                </span>
              </div>
            );
          });
          result?.push(
            <ThreadFilterAccordian title={keyToTitleMap[key]} body={body} />
          );
        }
      });
    }
    return result;
  }, [listThreadFiltersResponse, appliedFilters?.transactionStatus]);

  const renderFilters = () => {
    if (threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD) {
      switch (selectedFilterTab) {
        case 0:
          if (listThreadFiltersResponse?.data?.status) {
            return getTransactionFilters;
          }
          return <></>;
        default:
          return (
            <div className="threads-filter-empty-popup">
              <span
                style={{ ...theme.fontConfig.regular }}
                className="comms-font-size-regular"
              >
                No Filters found
              </span>
            </div>
          );
      }
    }
    return (
      <div className="threads-filter-empty-popup">
        <span
          style={{ ...theme.fontConfig.regular }}
          className="comms-font-size-regular"
        >
          No Filters found
        </span>
      </div>
    );
  };

  useEffect(() => {
    if (open) {
      let channelType =
        threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD
          ? 'C'
          : threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD
          ? 'THT'
          : 'THG';
      listThreadFilters({
        workspaceId,
        body: {
          channelType,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [open, threadTabNavigationValue]);

  useEffect(() => {
    setSelectedFilterTab(0);
  }, [threadTabNavigationValue]);

  return {
    id,
    open,
    anchorEl,
    handleClick,
    renderFilters,
    handleClose,
    tabs,
    listThreadFiltersResponse,
    selectedFilterTab,
    handleChange,
  };
};
