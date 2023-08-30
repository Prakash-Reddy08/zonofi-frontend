import React, { useEffect, useMemo, useState } from 'react';
import { ManualReturnScreen } from '../manual-return-screen/ManualReturnScreen';
import { OtherReturnDetailsScreen } from '../other-return-details/OtherReturnDetailsScreen';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  CreateReturnData,
  FetchReturnOrderDetailsResponse,
  ReturnOrderLine,
  dispatch,
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  updateHeaderVisible,
  updateSearchActive,
  updateSearchKeyList,
  useAppSelector,
  useGetReturnDetailsMutation,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import {
  getGroupedReturnsData,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import {
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  getSelectedFilterIds,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const ReturnDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  const segments = pathname.split('/');
  const returnId = Number(segments[segments.length - 1]);
  const [searchParams] = useSearchParams();
  const customerId = searchParams.get('customerId');
  const loggedInUserType = useGetLoggedInUserType();

  const [fetch, response] = useGetReturnDetailsMutation();
  const [searchFetch, searchFetchResponse] = useGetReturnDetailsMutation();
  const [enterFetch, enterFetchResponse] = useGetReturnDetailsMutation()
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [returnDetails, setReturnDetails] = useState<
    Partial<FetchReturnOrderDetailsResponse>
  >({
    id: 0,
  });
  const [searchDetails, setSearchDetails] =
    useState<FetchReturnOrderDetailsResponse>();
  const [returnLines, setReturnLines] = useState<CreateReturnData[]>([]);
  const [eventType, setEventType] = useState('');
  const [isEdit, setIsEdit] = useState(_.isNaN(returnId));
  const [sortDirection, setSortDirection] = useState('DESC');
  const [sortBy, setSortBy] = useState('pts');
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);

  const updateDetails = (val: Partial<FetchReturnOrderDetailsResponse>) => {
    setReturnDetails((prevState) => {
      return {
        ...prevState,
        ...val,
      };
    });
  };

  const updateLines = (lines: ReturnOrderLine[]) => {
    const selectedCategories = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.batchCategory
    );
    const selectedType = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.returnType
    );
    const selectedStatus = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.returnLineStatus
    );

    const filtered = lines.filter((line) => {
      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(line.category);
      const typeMatch =
        selectedType.length === 0 ||
        selectedType.includes(line.returnType || '');
      const statusMatch =
        selectedStatus.length === 0 ||
        selectedStatus.includes(line.status || '');

      return categoryMatch && typeMatch && statusMatch;
    });
    updateDetails({ lines: filtered });
    const temp: CreateReturnData[] = filtered.map((x, i) => {
      const existingProduct = returnLines?.find(
        (line) => line.productVariant.id === x.productVariantId
      )?.productVariant;
      const productVariant = existingProduct || {
        id: x?.productVariantId,
        ...x?.productVariant,
      };
      let obj: CreateReturnData = {
        id: i,
        returnOrderLineId: x?.id,
        selectedBatch: {
          id: x?.batchId,
          batchCode: x?.batchNumber,
          expiryDate: x?.expiryDate,
          category: x?.category === 'E' ? 'expired' : 'notExpired',
          listPrice: x?.unitPrice,
        },
        productVariant: productVariant,
        quantity: x?.quantity,
        deleted: false,
        returnType: x?.returnType,
        status: x?.status,
        comments: x?.remarks,
      };
      if (x?.invoiceNumber && !_.isEmpty(x?.invoiceNumber)) {
        obj = {
          ...obj,
          selectedInvoice: { invoiceNumber: x.invoiceNumber },
        };
      }
      return obj;
    });
    setReturnLines(getGroupedReturnsData(temp));
  };

  const updateSearchDetails = (
    val: Partial<FetchReturnOrderDetailsResponse>
  ) => {
    const searchKey = searchTerm?.toLowerCase();
    if (searchKey?.length > 2) {
      const searchResults = val?.lines?.filter((item) => {
        const { batchNumber, productVariant, invoiceNumber } = item;
        let isMatch = false;
        isMatch = isMatch || batchNumber?.toLowerCase()?.includes(searchKey);
        if (productVariant) {
          isMatch =
            isMatch ||
            productVariant?.sku?.toLowerCase()?.includes(searchKey) ||
            productVariant?.name?.toLowerCase()?.includes(searchKey);
        }
        if (invoiceNumber) {
          isMatch =
            isMatch || invoiceNumber?.toLowerCase()?.includes(searchKey);
        }
        return isMatch;
      });
      setSearchDetails((prevState) => {
        return {
          ...prevState,
          ...val,
          lines: searchResults,
        };
      });
    }
  };

  const getReturnDetails = (event?: string) => {
    if (selectedPrincipal && !_.isNaN(returnId)) {
      let body: any = {
        returnOrderId: returnId.toString(),
        includeProduct: true,
        customerId: selectedPrincipal.inviteId || customerId,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeComments: true,
      };
      if (searchTerm && searchTerm.length > 2) {
        body = { ...body, searchKeyword: searchTerm };
      }
      if (event === 'searchTerm') {
        searchFetch({
          workSpaceId: selectedPrincipal?.sellerId,
          body,
          dispatchFilters: Object.keys(appliedFilters).length === 0,
        })
      } else if (event === 'enterKey') {
        enterFetch({
          workSpaceId: selectedPrincipal?.sellerId,
          body,
          dispatchFilters: Object.keys(appliedFilters).length === 0,
        })
      } else {
        console.log("event...", event)
        fetch({
          workSpaceId: selectedPrincipal?.sellerId,
          body,
          dispatchFilters: Object.keys(appliedFilters).length === 0,
        });
      }
    }
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getReturnDetails('keyEnter')
    setIsSearchShow(true);
  };


  useEffect(() => {
    getReturnDetails();
  }, [selectedPrincipal, returnId, sortBy, sortDirection, customerId]);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      if (eventType === 'searchTerm') {
        // setSearchDetails(response?.data);
      } else {
        updateDetails(response?.data);
      }
      if (!_.isEmpty(response?.data?.lines)) {
        updateLines(response?.data?.lines);
      }
    }
  }, [response, eventType, appliedFilters]);

  useEffect(() => {
    if (enterFetchResponse?.isSuccess && enterFetchResponse?.data) {
      if (eventType === 'searchTerm') {
        // setSearchDetails(response?.data);
      } else {
        updateDetails(enterFetchResponse?.data);
      }
      if (!_.isEmpty(enterFetchResponse?.data?.lines)) {
        updateLines(enterFetchResponse?.data?.lines);
      }
    }
  }, [enterFetchResponse, appliedFilters])

  useEffect(() => {
    if (searchTerm.length === 0) {
      setShowSearchCard(false);
      setIsSearchShow(false);
      getReturnDetails()
    }
  }, [appliedFilters, searchTerm]);


  useEffect(() => {
    if (eventType === 'keyEnter') {
      handleKeyEnter()
    }
  }, [eventType])

  useEffect(() => {
    setShowSearchCard(true);
    if (searchTerm) {
      getReturnDetails('searchTerm')
    }
    setIsSearchShow(false);
  }, [searchTerm]);

  const isLoading = useMemo(
    () => (eventType !== 'searchTerm' && response?.isLoading ) || searchFetchResponse?.isLoading || false,
    [response?.isLoading, eventType,searchFetchResponse]
  );

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    dispatch(updateSearchKeyList([]));
    dispatch(updateSearchActive(false));
    if (loggedInUserType === 'principal') {
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST, {
        state: { ...location.state, parentPath: location.pathname },
      });
    } else if (!selectedPrincipal?.isCfa) {
      const selectedPrincipalName = selectedPrincipal?.spaceName;
      selectedPrincipalName &&
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method(
            selectedPrincipalName
          ),
          {
            state: { ...location.state, parentPath: location.pathname },
          }
        );
    } else {
      navigate(CFA_COMMERCE_APP_ROUTES.RETURNS_LIST, {
        state: { ...location.state, parentPath: location.pathname },
      });
    }
  };

  React.useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      if (_.isNaN(returnId)) {
        localStorage.setItem('refreshing', 'true');
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  React.useEffect(() => {
    const refreshing = localStorage.getItem('refreshing');
    if (refreshing) {
      localStorage.removeItem('refreshing');
      goBack();
    }
  }, [location]);

  return _.isNaN(returnId) || isEdit ? (
    <ManualReturnScreen
      isEdit={isEdit}
      setIsEdit={setIsEdit}
      returnLines={returnLines}
      setReturnLines={setReturnLines}
      updateDetails={updateDetails}
      updateLines={updateLines}
      returnDetails={returnDetails}
      goBack={goBack}
    />
  ) : (
    <OtherReturnDetailsScreen
      isEdit={isEdit}
      setIsEdit={setIsEdit}
      setEventType={setEventType}
      returnDetails={returnDetails}
      isLoading={isLoading}
      searchData={searchFetchResponse?.data}
      sortDirection={sortDirection}
      setSortDirection={setSortDirection}
      setSortBy={setSortBy}
      returnLines={returnLines}
      updateLines={updateLines}
      updateDetails={updateDetails}
      goBack={goBack}
    />
  );
};
