import {
  DataFlushEnum,
  getWorkspace,
  getWorkspaceId,
  updateSelectedTeamMemberForReceivePayments,
  useAppSelector,
  useLazyDataFlushQuery,
} from '@zonofi/seller-rtk-store';
import { string } from 'prop-types';
import { useEffect, useMemo, useState } from 'react';

export const useManageAccount = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceData = useAppSelector(getWorkspace);
  const [dateRange, setDateRange] = useState<{
    startDate: Date | null;
    endDate: Date | null;
  }>({
    startDate: null,
    endDate: null,
  });
  const [selectedSection, setSeletedSection] = useState<DataFlushEnum>(null);
  const [selectedSubType, setSelectedSubType] = useState<DataFlushEnum>(null);
  const [openDeleteModal, setDeleteModal] = useState<boolean>(false);
  const [toastObj, setToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
  }>({ displayToast: false, toastMessage: '' });
  const [dataFlushApiReq, dataFlushApiRes] = useLazyDataFlushQuery();

  const companyDetails = useMemo(() => {
    return {
      companyName: workspaceData?.businessDetails?.companyName,
      gstIn: workspaceData?.businessDetails?.gstin,
    };
  }, [workspaceData]);

  const onSectionClick = (type: DataFlushEnum) => {
    if (type === selectedSection) {
      setSeletedSection(null);
    } else {
      setSeletedSection(type);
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
    const paramsPayload = {
      type: selectedSubType ? selectedSubType : selectedSection,
      sellerWorkspaceId: workspaceId,
      ...(dateRange.startDate && dateRange.endDate
        ? {
            startDate: dateRange.startDate.toLocaleDateString('en-CA'),
            endDate: dateRange.endDate.toLocaleDateString('en-CA'),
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
  };

  useEffect(() => {
    setSelectedSubType(null);
  }, [selectedSection]);

  useEffect(() => {
    if (dataFlushApiRes?.isSuccess) {
      closeDeleteModal();
      setDateRange({
        startDate: null,
        endDate: null,
      });
      const currentSelection = selectedSection;
      const currentSubType = selectedSubType;
      setSeletedSection(null);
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
    }
  }, [dataFlushApiRes]);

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
    toastObj,
    isDataBeingFlushed: dataFlushApiRes?.isLoading,
  };
};
