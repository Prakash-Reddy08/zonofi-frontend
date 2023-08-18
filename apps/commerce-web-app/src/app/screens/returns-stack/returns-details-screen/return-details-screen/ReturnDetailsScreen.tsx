import React, { useEffect, useMemo, useState } from 'react';
import { ManualReturnScreen } from '../manual-return-screen/ManualReturnScreen';
import { OtherReturnDetailsScreen } from '../other-return-details/OtherReturnDetailsScreen';
import { useLocation, useSearchParams } from 'react-router-dom';
import {
  CreateReturnData,
  FetchReturnOrderDetailsResponse,
  ReturnOrderLine,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  useAppSelector,
  useGetReturnDetailsMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { getGroupedReturnsData } from '@zonofi/seller-utilities';

export const ReturnDetailScreen: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const segments = pathname.split('/');
  const returnId = Number(segments[segments.length - 1]);
  const [searchParams] = useSearchParams();
  const customerId = searchParams.get('customerId');

  const [fetch, response] = useGetReturnDetailsMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const searchTerm = useAppSelector(getSearchKey);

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

  const updateDetails = (val: Partial<FetchReturnOrderDetailsResponse>) => {
    setReturnDetails((prevState) => {
      return {
        ...prevState,
        ...val,
      };
    });
  };

  const updateLines = (lines: ReturnOrderLine[]) => {
    const temp: CreateReturnData[] = lines.map((x, i) => {
      const existingLine = returnLines?.find(
        (line) => line.returnOrderLineId === x.id
      );
      const productVariant = {
        ...existingLine?.productVariant,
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
      if (
        x?.invoiceLineSummary?.invoiceLines &&
        !_.isEmpty(x?.invoiceLineSummary?.invoiceLines)
      ) {
        obj = {
          ...obj,
          selectedInvoice: x?.invoiceLineSummary?.invoiceLines[0],
        };
      }
      return obj;
    });
    setReturnLines(getGroupedReturnsData(temp));
  };

  const getReturnDetails = () => {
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
      fetch({
        workSpaceId: selectedPrincipal?.sellerId,
        body,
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
      } else {
        setReturnDetails(response?.data);
      }
      if (!_.isEmpty(response?.data?.lines)) {
        updateLines(response?.data?.lines);
      }
    }
  }, [response, eventType]);

  const isLoading = useMemo(
    () => (eventType !== 'searchTerm' && response?.isLoading) || false,
    [response?.isLoading, eventType]
  );

  return _.isNaN(returnId) || isEdit ? (
    <ManualReturnScreen
      isEdit={isEdit}
      setIsEdit={setIsEdit}
      returnLines={returnLines}
      setReturnLines={setReturnLines}
      updateDetails={updateDetails}
      updateLines={updateLines}
      returnDetails={returnDetails}
    />
  ) : (
    <OtherReturnDetailsScreen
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
    />
  );
};
