import React, { useCallback, useEffect, useState } from 'react';

import {
  closeChatActionDrawer,
  ColumnConfig,
  dispatch,
  DispatchList,
  getAppliedFilters,
  getCurrentChannel,
  getPaginationKey,
  getSearchKey,
  getSelectedCustomerDetails,
  getSelectedFilterIds,
  getSelectedFilterValues,
  getWorkspaceId,
  ListInputItemOptions,
  useAppSelector,
  useLazyGetDispatchNoteListQuery,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { CheckboxNavigate, SHARED_SVGS } from '@zonofi/shared';
import { debounce, isEmpty } from 'lodash';
import { GetStatus, GetString } from '@zonofi/zo-components';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { MessageType } from '@zonofi/common';

interface PropsSendAction {
  id: string;
}

export const useSendActionNoteDrawer = ({ publishMessage }) => {
  const [selectedOptions, setSelectedOptions] = useState<PropsSendAction[]>([]);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const [openCalender, setOpenCalender] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const searchKey = useAppSelector(getSearchKey);
  const [pageNo, setPageNo] = useState(1);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const getSelectedFilterValue = (key) =>
    getSelectedFilterValues(appliedFilters, key);
  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];
  const pagination = useAppSelector(getPaginationKey);
  const [pageSize, setPageSize] = useState(pagination);
  const DispatchNoteConfig: Record<any, ColumnConfig> = {
    awbLrDocketNo: {
      name: 'AWB/LR/Docket No.',
      isCheckboxField: true,
      isComponent: true,
    },
    date: {
      name: 'Date',
      sortField: 'dispatchDate',
    },
    transporter: {
      name: 'Transporter',
    },
    status: {
      name: 'Status',
    },
    phone: {
      name: 'Phone Number',
      field: 'component',
    },
    customer: {
      name: 'Customer',
      field: 'component',
    },
    deliveryDate: {
      name: 'Delivery Date',
      field: 'component',
      sortField: 'deliveryDate',
    },
    boxsWeight: {
      name: 'Boxes/Weight',
    },
  };

  const [fetchDispatchList, fetchDispatchListResponse] =
    useLazyGetDispatchNoteListQuery();
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);
  const [dispatchNoteData, setDispatchNoteData] = useState<DispatchList[]>([]);
  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      fetchDispatchList({
        workspaceId: workspaceId || '',
        body: {
          searchKey: searchKey,
        },
      });
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }
    console.log('search key value ');

    if (searchKey?.length === 0) {
      getDispatchList();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  useEffect(() => {
    fetchDispatchList({
      workspaceId: workspaceId || '',
      body: {
        //   page: pageNo,
        //   pageSize: pageSize,
        //   sortBy: sortBy,
        customerId: selectedCustomerDetails?.id
          ? [selectedCustomerDetails?.id]
          : currentChannel?.customerId
            ? [currentChannel?.customerId]
            : [],
        //   status:
        //     getSelectedFilterValue(ListInputItemOptions.dispatchStatus)[0] ?? '',
        //   sortDirection: sortDirection,
        //   startDate: !isEmpty(selectedDateFilters)
        //     ? moment(dateSelectionRange.startDate).format('YYYY-MM-DD')
        //     : '',
        //   endDate: !isEmpty(selectedDateFilters)
        //     ? moment(dateSelectionRange.endDate).format('YYYY-MM-DD')
        //     : '',
      },
    });
  }, []);

  const getDispatchList = () => {
    fetchDispatchList({
      workspaceId: workspaceId,
      body: {
        page: pageNo,
        pageSize: pageSize,
        sortBy: sortBy,
        customerId: selectedCustomerDetails?.id
          ? [selectedCustomerDetails?.id]
          : currentChannel?.customerId
            ? [currentChannel?.customerId]
            : [],
        status:
          getSelectedFilterValue(ListInputItemOptions.dispatchStatus)[0] ?? '',
        sortDirection: sortDirection,
        startDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.startDate).format('YYYY-MM-DD')
          : '',
        endDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.endDate).format('YYYY-MM-DD')
          : '',
      },
    });
  };

  useEffect(() => {
    getDispatchList();
  }, [pageNo, pageSize, sortBy, sortDirection, appliedFilters]);
  const getColor = (status: string) => {
    if (status === 'DELIVERED') {
      return {
        bgColor: '#64e6ba1a',
        fontColor: '#00c17f',
      };
    }

    return { bgColor: '#4481b41a', fontColor: '#4481b4' };
  };

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const sendInvoiceAction = () => {
    const selectedIdOptions = new Set(selectedOptions.map((each) => each?.id));
    let filteredSelectedData: any = [];

    if (fetchDispatchListResponse?.data?.dispatchList) {
      filteredSelectedData = fetchDispatchListResponse.data.dispatchList
        .filter((eachDispatch) => selectedIdOptions.has(eachDispatch?.id)) // Filter the relevant objects
        .map((eachDispatch) => ({
          // Map to return only specific fields
          id: eachDispatch?.id,
          dispatchDate: eachDispatch?.dispatchDate,
          dispatchDocNumber: eachDispatch?.dispatchDocNumber,
          transporterName: eachDispatch?.transporterName,
          vehicleNumber: eachDispatch?.vehicleNumber,
          termsOfDelivery: eachDispatch?.termsOfDelivery,
          docs: eachDispatch?.docs?.['Delivery Challan'],
          type: eachDispatch?.type,
        }));
    }

    const formData = new FormData();
    formData.append(
      'activity',
      JSON.stringify({
        type: 'send',
        intent: 'dispatch',
        conversation: { id: uuidv4() },
        channelId: currentChannel?.id,
        inviteId: selectedCustomerDetails?.id || currentChannel?.customerId,
        workspaceId: workspaceId,
        text: 'Delivery Challan',
        dispatchIds: selectedIdOptions,
      })
    );
    publishMessage(MessageType.DISPACH_NOTE, filteredSelectedData);
    // !postBotMessageAPIResponse?.isLoading &&
    //   postBotMessage({
    //     body: { formData, sellerWorkspaceId: workspaceId },
    //   });
    onCloseActionDrawer();
  };
  const handlePress = (item) => {
    if (selectedOptions.some((obj) => obj.id === item?.id)) {
      setSelectedOptions(selectedOptions.filter((x) => x.id !== item?.id));
    } else {
      setSelectedOptions([...selectedOptions, { id: item?.id }]);
    }
  };
  const getColumnData = () => {
    return dispatchNoteData.map((item) => ({
      awbLrDocketNo: (
        <CheckboxNavigate
          title={item?.dispatchDocNumber && item?.dispatchDocNumber}
          textOverflowLimit={25}
          image={
            <button
              onClick={() => handlePress(item)}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <img
                src={
                  selectedOptions.some((obj) => obj.id === item.id)
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.CheckBoxDefault
                }
                alt="Check icon"
              />
            </button>
          }
          isHyperLink={false}
          navigate={() => {
            // handleNavigate(item?.id);
          }}
        />
      ),
      // {
      //   title: <GetString text={item.dispatchDocNumber} fontColor="#2C9AD9" />,
      //   isHyperLink: true,
      //   navigate: () => {
      //     // onOpenDrawer(item.id);
      //   },
      // },
      date: (
        <GetString
          text={moment(item.dispatchDate).format('DD/MM/YYYY')}
          fontColor="#414854"
        />
      ),
      transporter: <GetString text={item.transporterName || '-'} />,
      status: (
        <GetStatus
          text={item.status}
          bgColor={getColor(item.status.toLocaleUpperCase()).bgColor}
          fontColor={getColor(item.status.toLocaleUpperCase()).fontColor}
        />
      ),
      phone: <GetString text={item.driverPhone || '-'} />,
      customer: <GetString text={item.customerName || '-'} showAvatar={true} />,
      deliveryDate: (
        <GetString
          text={
            item.deliveryDate
              ? moment(item.deliveryDate).format('DD/MM/YYYY')
              : '-'
          }
        />
      ),
      boxsWeight: (
        <GetString text={`${item.numOfBoxes} & ${item.totalWeightINKg}Kg`} />
      ),
      download: item.docs !== null && (
        <div className="create-dispatch-download-icon">
          <img
            alt="download-icon"
            src={SHARED_SVGS.DownloadBlue}
            style={{ cursor: 'pointer' }}
            onClick={() => {}}
          />
        </div>
      ),
    }));
  };

  const checkboxData = {
    checkboxIcon:
      selectedOptions?.length > 0
        ? selectedOptions?.length === dispatchNoteData?.length
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.NeutralCheckboxNew
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (selectedOptions?.length !== 0) {
        setSelectedOptions([]);
      } else {
        const formattedData = dispatchNoteData.map((note) => ({
          id: note.id,
        }));
        setSelectedOptions(formattedData);
      }
    },
  };

  const columns = useReactTableCell(
    DispatchNoteConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {},
    checkboxData
  );

  useEffect(() => {
    if (fetchDispatchListResponse.isSuccess) {
      setDispatchNoteData(fetchDispatchListResponse.data.dispatchList);
      setSelectedOptions([]);
    }
  }, [fetchDispatchListResponse]);
  return {
    dispatchNoteData,
    columns,
    getColumnData,
    selectedOptions,
    sendInvoiceAction,
    fetchDispatchListResponse,
    dateSelectionRange,
    setDateSelectionRange,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    openCalender,
    setOpenCalender,
    fetchDispatchList,
  };
};
