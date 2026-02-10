import { useReactTableCell } from '@zonofi/seller-utilities';
import { customersList } from '../configs/customers';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  getAppliedFilters,
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  InputItem,
  ListInputItemOptions,
  StringInputItemOptions,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetCustomerFilterQuery,
  TreeInputItemOptions,
  useLazyGetCustomerListQuery,
  useCreateCampaignMutation,
  getActionToastData,
  updateSearchActive,
  updateSearchKey,
  dispatch,
  CampaignDataProps,
  TreeInput,
  getActiveCustomerContactDetails,
  clearAppliedFiltersByScreen,
  SiftScreenEnum,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';

import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import { useSearchParams } from 'react-router-dom';
import { getSelectedPaths } from '../../get-selected-paths/get-selected-paths';

interface CustomersListHookProps {
  onChange: (key: string, val: any) => void;
  drawerOpen: boolean;
  onClose: () => void;
  setSuccessModal: React.Dispatch<React.SetStateAction<boolean>>;
  showTrialCustomers: boolean;
}

export const useSearchSelectCustomers = (props: CustomersListHookProps) => {
  const { onChange, drawerOpen, onClose, setSuccessModal, showTrialCustomers } =
    props;
  const [FetchCustomerList, customersListResponse] =
    useLazyGetCustomerListQuery();

  const actionToastData = useAppSelector(getActionToastData);

  const [customerFilter] = useLazyGetCustomerFilterQuery();
  const cfaView =
    useGetLoggedInUserType() === 'cfa' || useGetLoggedInUserType() === 'sales';
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

  const appliedFilters = useAppSelector(getAppliedFilters);

  const [customersAdded, setCustomersAdded] = useState<boolean>(false);

  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [params] = useSearchParams();
  const campaignId = params?.get('id') || '';

  const [selectedCustomer, setSelectedCustomer] = useState({
    id: '',
    name: '',
    companyName: '',
    mobile: '',
  });

  const [customerContactDrawer, setCustomerContactDrawer] = useState({
    isOpen: false,
    status: 'new',
  });

  const flattenSelectedTreeData = (treeData, parentId = null) => {
    const selectedItems = [];

    for (const item of treeData) {
      if (item.selected) {
        selectedItems.push({
          ...item,
          parentId,
        });
      }

      // If the item has nested TreeData, recurse into it
      if (item.TreeData) {
        selectedItems.push(...flattenSelectedTreeData(item.TreeData, item.id));
      }
    }

    return selectedItems;
  };

  useEffect(() => {
    dispatch(
      clearAppliedFiltersByScreen({
        screen: SiftScreenEnum.CUSTOEMER_CONTACT_SELECTION,
      })
    );
    dispatch(clearAppliedFilter());
  }, []);

  useEffect(() => {
    buildData();
  }, [
    pageNo,
    pageSize,
    drawerOpen,
    searchKey,
    drawerOpen ? Object.keys(appliedFilters)?.length && appliedFilters : null,
  ]);

  useEffect(() => {
    if (drawerOpen) {
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    }
  }, [drawerOpen]);

  const searchAddCustomers = () => {
    if (showTrialCustomers) {
      setSuccessModal(true);
      onClose();
    } else {
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    }
  };

  const statusCode: InputItem[] =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.customerStatus]?.filter(
      (x) => x.selected
    );
  let isActive;
  let statusArray: boolean[] = [];
  statusCode?.forEach((x) => {
    if (x.value === 'Unlocked') {
      statusArray = [...statusArray, true];
    } else if (x.value === 'Locked') {
      statusArray = [...statusArray, false];
    }
  });
  const selectedRoutes: InputItem[] =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
      (x) => x.selected
    );
  const selectedDivisions: InputItem[] =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
      (x) => x.selected
    );

  const selectRoutes =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[TreeInputItemOptions.threadRoutes] || []
      )) ||
    [];
  const selectDynamicSegments =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[
          TreeInputItemOptions.threadDynamicSegments
        ] || []
      )) ||
    [];

  const selectedSegment =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[TreeInputItemOptions.threadSegments] || []
      )) ||
    [];
  const customerLifecycle =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[
          TreeInputItemOptions.threadCustomerLifeCycleGroups
        ] || []
      )) ||
    [];

  if (statusArray?.length > 0) {
    const regexPattern = new RegExp('true');
    isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
  }

  const customerCode =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];

  const mobileNumber =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];

  const buildData = async (searchText?: string) => {
    let payloadObj: any = {
      workspaceId: workspace?.id,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: pageNo,
      pageSize: pageSize,
      ...(!_.isUndefined(searchText)
        ? {}
        : !_.isEmpty(searchKey)
          ? { searchKey }
          : {}),
    };

    const selectedCustomers: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
        (x) => x.selected
      );
    const selectedRoutes: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
        (x) => x.selected
      );
    const selectedDivisions: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
        (x) => x.selected
      );

    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectedCustomers?.length > 0) {
      payloadObj = {
        ...payloadObj,
        inviteIds: selectedCustomers.map((x) => x.id),
      };
    }
    if (customerLifecycle?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerLifeCycleGroups: customerLifecycle,
      };
    }
    if (selectRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        routes: selectRoutes,
      };
    }
    if (selectDynamicSegments?.length > 0) {
      payloadObj = {
        ...payloadObj,
        dynamicSegments: selectDynamicSegments,
      };
    }
    if (selectedSegment?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customer_segment: selectedSegment,
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }

    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }

    if (statusArray?.length > 0) {
      payloadObj = { ...payloadObj, isActive };
    }

    const getOnBoardingStatus = () => {
      const onBoardingStatus: InputItem[] =
        appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[
          ListInputItemOptions.onboardingStatus
        ]?.filter((x) => x.selected);

      const status = onBoardingStatus?.map((x) => {
        if (x.value === 'Not Invited') {
          return 'N';
        } else if (x.value === 'Invited') {
          return 'P';
        } else if (x.value === 'Accepted') {
          return 'A';
        }
        return '';
      });

      return status;
    };

    const onboardingStatus = getOnBoardingStatus();
    if (onboardingStatus) {
      payloadObj = { ...payloadObj, onboardingStatus };
    }

    customerFilter({
      sellerWorkspaceId: workspace?.id,
    });
    if (cfaView) {
      payloadObj = {
        ...payloadObj,
        includeOrderCount: 1,
      };
    }
    await FetchCustomerList(payloadObj);
  };

  const getStatus = (status: number | undefined) => {
    switch (status) {
      case 0:
        return {
          text: 'Locked',
          bgColor: '#fdf3ec',
          fontColor: '#F08943',
        };
      default:
        return {
          text: 'Unlocked',
          bgColor: '#4F9E521A',
          fontColor: '#4F9E52',
        };
    }
  };
  const columns = useReactTableCell(
    customersList,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const onSearchSelectEnter = () => {
    buildData();
  };

  const handleSearchSelectCancelSearch = () => {
    buildData('');
  };

  useEffect(() => {
    if (createCampaignResponse?.isSuccess) {
      onClose();
      setSuccessModal(true);
    } else if (createCampaignResponse?.isError) {
      onClose();
    }
  }, [createCampaignResponse]);

  return {
    columns,
    customersAdded,
    setCustomersAdded,
    customersListResponse,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    getStatus,
    searchAddCustomers,
    actionToastData,
    onSearchSelectEnter,
    handleSearchSelectCancelSearch,
    isSearchAddCustomersLoading:
      customersListResponse?.isLoading || customersListResponse?.isFetching,
    isMappingLoading: createCampaignResponse?.isLoading,
    setSelectedCustomer,
    selectedCustomer,
    customerContactDrawer,
    setCustomerContactDrawer,
  };
};
