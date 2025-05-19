import {
  DataFlushEnum,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useFlushChannelDataMutation,
  useLazyDataFlushQuery,
} from '@zonofi/seller-rtk-store';
import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';

export const useManageAccount = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceData = useAppSelector(getWorkspace);
  const [dateRange, setDateRange] = useState<{
    startDate: string | null;
    endDate: string | null;
  }>({
    startDate: null,
    endDate: null,
  });
  const [threadsDateRange, setThreadsDateRange] = useState<{
    startDate: string | null;
    endDate: string | null;
  }>({
    startDate: null,
    endDate: null,
  });
  const [selectedSection, setSelectedSection] = useState<DataFlushEnum>(null);
  const [selectedSubType, setSelectedSubType] = useState<DataFlushEnum>(null);
  const [openDeleteModal, setDeleteModal] = useState<boolean>(false);
  const [toastObj, setToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
  }>({ displayToast: false, toastMessage: '' });
  const [dataFlushApiReq, dataFlushApiRes] = useLazyDataFlushQuery();
  const [flushChannelDataReq, flushChannelDataRes] =
    useFlushChannelDataMutation();

  const companyDetails = useMemo(() => {
    return {
      companyName: workspaceData?.businessDetails?.companyName,
      gstIn: workspaceData?.businessDetails?.gstin,
    };
  }, [workspaceData]);

  const onSectionClick = (type: DataFlushEnum) => {
    if (type === selectedSection) {
      setSelectedSection(null);
    } else {
      setSelectedSection(type);
    }
  };

  const closeDeleteModal = () => {
    setDeleteModal(false);
  };

  const onOpenDeleteModal = () => {
    setToastObj({
      toastMessage: '',
      displayToast: false,
    });
    setDeleteModal(true);
  };

  const onSubTypeClick = (type: DataFlushEnum) => {
    setSelectedSubType(type);
  };

  const onDeleteClick = () => {
    if (selectedSection !== DataFlushEnum.CHANNELDATA) {
      const paramsPayload = {
        type: selectedSubType ? selectedSubType : selectedSection,
        sellerWorkspaceId: workspaceId,
        ...(dateRange.startDate && dateRange.endDate
          ? {
              startDate: dayjs(dateRange.startDate).format(
                'YYYY-MM-DDTHH:mm:ss[Z]'
              ),
              endDate: dayjs(dateRange.endDate).format(
                'YYYY-MM-DDTHH:mm:ss[Z]'
              ),
            }
          : {}),
      };
      console.log('paramsPayload: ', paramsPayload);
      dataFlushApiReq({
        body:
          selectedSection === DataFlushEnum.ALLDATA
            ? { workspaceId: workspaceId, type: selectedSection }
            : undefined,
        params: paramsPayload,
      });
    } else {
      flushChannelDataReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          sellerWorkspaceId: workspaceId,
          workspaceId: workspaceId,
          startDate: dayjs(threadsDateRange.startDate).format(
            'YYYY-MM-DDTHH:mm:ss[Z]'
          ),
          endDate: dayjs(threadsDateRange.endDate).format(
            'YYYY-MM-DDTHH:mm:ss[Z]'
          ),
        },
      });
    }
  };

  useEffect(() => {
    setSelectedSubType(null);
  }, [selectedSection]);

  useEffect(() => {
    console.log('threadsDateRange: ', threadsDateRange);
  }, [threadsDateRange]);

  useEffect(() => {
    if (dataFlushApiRes?.isSuccess) {
      closeDeleteModal();
      setDateRange({
        startDate: null,
        endDate: null,
      });
      const currentSelection = selectedSection;
      const currentSubType = selectedSubType;
      setSelectedSection(null);
      setSelectedSubType(null);
      let toastMsg = '';
      if (currentSelection === DataFlushEnum.TRANSACTIONS) {
        toastMsg = 'Transactions has been Deleted';
      } else if (currentSelection === DataFlushEnum.CUSTOMERS) {
        if (currentSubType === DataFlushEnum.ALLCUSTOMERS) {
          toastMsg = 'All Customers has been Deleted';
        } else if (currentSubType === DataFlushEnum.TRAILCUSTOMERS) {
          toastMsg = 'Trail Customers has been Deleted';
        }
      } else if (currentSelection === DataFlushEnum.PRODUCTS) {
        if (currentSubType === DataFlushEnum.ALLPRODUCTS) {
          toastMsg = 'All Products has been Deleted';
        } else if (currentSubType === DataFlushEnum.TRAILPRODUCTS) {
          toastMsg = 'Trail Products has been Deleted';
        }
      } else if (currentSelection === DataFlushEnum.ALLDATA) {
        toastMsg = 'All Data has been Deleted';
      }
      setToastObj({
        toastMessage: toastMsg,
        displayToast: true,
      });
    } else if (flushChannelDataRes?.isSuccess) {
      closeDeleteModal();
      setThreadsDateRange({
        startDate: null,
        endDate: null,
      });
      setSelectedSection(null);
      setToastObj({
        toastMessage: 'Channel Data has been Deleted',
        displayToast: true,
      });
    }
  }, [dataFlushApiRes, flushChannelDataRes]);

  return {
    selectedSection,
    selectedSubType,
    setSelectedSubType,
    companyDetails,
    onSectionClick,
    onDeleteClick,
    openDeleteModal,
    closeDeleteModal,
    onOpenDeleteModal,
    onSubTypeClick,
    dateRange,
    setDateRange,
    threadsDateRange,
    setThreadsDateRange,
    toastObj,
    isDataBeingFlushed: dataFlushApiRes?.isLoading,
  };
};
