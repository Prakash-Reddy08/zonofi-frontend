import React, { useEffect, useMemo, useRef, useState } from 'react';
import { EditReturnScreen } from '../edit-return-screen/EditReturnScreen';
import { ViewReturnDetailsScreen } from '../view-return-details/ViewReturnDetailsScreen';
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
  useNavigateByUserType,
} from '@zonofi/seller-utilities';
import {
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  getSelectedFilterIds,
  useComponentDidUpdate,
} from '@zonofi/shared';

const getDefaultSortedLines = (
  lines: ReturnOrderLine[],
  importSource: string
) => {
  return [...(lines || [])].sort((a, b) =>
    importSource === 'upload'
      ? Number(a.id) - Number(b.id)
      : Number(a.id) - Number(b.id)
  );
};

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
  const isMountRef = useRef<boolean>(true);
  const [lrError, setLRError] = useState(false);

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

    const sortedLines = isMountRef.current
      ? getDefaultSortedLines(lines, response.data?.importSource)
      : lines;

    const filtered = sortedLines.filter((line) => {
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
          category: x?.category === 'E' ? 'Expired' : 'Not Expired',
          listPrice: Number(x?.unitPrice),
        },
        returnOrderCreditNote: {
          ...x?.returnOrderCreditNote,
        },
        erpOrderNumber: x?.erpOrderNumber,
        productVariant: productVariant,
        quantity: x?.quantity,
        deleted: false,
        returnType: x?.returnType,
        status: x?.status,
        comments: x?.remarks,
        edited: false,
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

  const getReturnDetails = () => {
    if (selectedPrincipal && !_.isNaN(returnId)) {
      const body: any = {
        returnOrderId: returnId.toString(),
        includeProduct: true,
        includeCreditInfo: true,
        customerId: selectedPrincipal.inviteId || customerId,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeComments: true,
        searchKeyword: searchTerm,
      };
      fetch({
        workSpaceId: selectedPrincipal?.sellerId,
        body,
        dispatchFilters: Object.keys(appliedFilters).length === 0,
        params: {
          sellerWorkspaceId: selectedPrincipal?.sellerId,
        },
      });
    }
  };

  useEffect(() => {
    getReturnDetails();
  }, [selectedPrincipal, returnId, sortBy, sortDirection, customerId]);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      if (eventType === 'searchTerm') {
        setSearchDetails(response?.data);
        return;
      } else {
        updateDetails(response?.data);
      }
      if (!_.isEmpty(response?.data?.lines)) {
        updateLines(response?.data?.lines);
      }
    }
  }, [response, appliedFilters]);

  useComponentDidUpdate(() => {
    if (isMountRef.current) {
      isMountRef.current = false;
    }
  }, [sortBy, sortDirection]);

  const isLoading = useMemo(
    () => response?.isLoading || false,
    [response?.isLoading]
  );

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    dispatch(updateSearchKeyList([]));
    dispatch(updateSearchActive(false));

    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method(
          selectedPrincipal.spaceName
        ),
        {
          state: location.state,
        }
      );
    } else if (loggedInUserType === 'principal') {
      navigate(CFA_COMMERCE_APP_ROUTES.RETURNS_LIST, {
        state: location.state,
      });
    } else {
      navigate(CFA_COMMERCE_APP_ROUTES.RETURNS_LIST, { state: location.state });
    }
  };

  useEffect(() => {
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

  useEffect(() => {
    const refreshing = localStorage.getItem('refreshing');
    if (refreshing) {
      localStorage.removeItem('refreshing');
      goBack();
    }
  }, [location]);

  return isEdit ? (
    <EditReturnScreen
      isEdit={isEdit}
      setIsEdit={setIsEdit}
      returnLines={returnLines}
      setReturnLines={setReturnLines}
      updateDetails={updateDetails}
      updateLines={updateLines}
      returnDetails={returnDetails}
      goBack={goBack}
      getReturnDetails={getReturnDetails}
      lrError={lrError}
      setLRError={setLRError}
    />
  ) : (
    <ViewReturnDetailsScreen
      isEdit={isEdit}
      setIsEdit={setIsEdit}
      setEventType={setEventType}
      returnDetails={returnDetails}
      isLoading={isLoading}
      searchData={searchDetails}
      sortDirection={sortDirection}
      setSortDirection={setSortDirection}
      setSortBy={setSortBy}
      returnLines={returnLines}
      updateLines={updateLines}
      updateDetails={updateDetails}
      goBack={goBack}
      setLRError={setLRError}
    />
  );
};
