import React, { useEffect, useMemo, useState } from 'react';
import { ManualReturnScreen } from '../manual-return-screen/ManualReturnScreen';
import { OtherReturnDetailsScreen } from '../other-return-details/OtherReturnDetailsScreen';
import { useLocation, useSearchParams } from 'react-router-dom';
import {
  CreateReturnData,
  FetchReturnOrderDetailsResponse,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  useAppSelector,
  useGetReturnDetailsMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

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

  const [allDetails, setAllDetails] =
    useState<FetchReturnOrderDetailsResponse>();
  const [searchDetails, setSearchDetails] =
    useState<FetchReturnOrderDetailsResponse>();
  const [returnLines, setReturnLines] = useState<CreateReturnData[]>([]);
  const [eventType, setEventType] = useState('');
  const [isEdit, setIsEdit] = useState(_.isNaN(returnId));
  const [sortDirection, setSortDirection] = useState('DESC');
  const [sortBy, setSortBy] = useState('pts');

  const updateStatus = (newStatus: string) => {
    setAllDetails((prevState) => {
      return {
        ...prevState,
        status: newStatus,
      };
    });
  };

  const getReturnDetails = () => {
    if (selectedPrincipal && !_.isNaN(returnId)) {
      let body: any = {
        returnOrderId: returnId.toString(),
        includeProduct: true,
        customerId: selectedPrincipal.inviteId || customerId,
        sortBy: sortBy,
        sortDirection: sortDirection,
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

  const draftReturn = useMemo(
    () =>
      allDetails?.status === 'DRAFT' && allDetails?.importSource === 'manual',
    [allDetails]
  );

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      if (eventType === 'searchTerm') {
        setSearchDetails(response?.data);
      } else {
        setAllDetails(response?.data);
      }
      if (selectedPrincipal?.isCfa) {
        setIsEdit(response?.data?.status === 'SUBMITTED');
      }
      if (!_.isEmpty(response?.data?.lines)) {
        const temp: CreateReturnData[] = response?.data?.lines.map((x, i) => {
          let obj: CreateReturnData = {
            id: i,
            returnOrderLineId: x.id,
            selectedBatch: {
              id: x.batchId,
              batchCode: x.batchNumber,
              expiryDate: x.expiryDate,
              category: x.category,
              listPrice: x.unitPrice,
            },
            productVariant: {
              id: x.productVariantId,
              sku: x.productVariant.sku,
              name: x.productVariant.name,
            },
            quantity: x.quantity,
            deleted: false,
            returnType:
              x.returnType || (x.category === 'expired' ? 'IP' : 'NS'),
            status: ['APPROVED', 'REJECTED'].includes(x.status)
              ? x.status
              : x.category === 'expired'
              ? 'APPROVED'
              : 'REJECTED',
            cfaType: x.cfaType,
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
        setReturnLines(temp);
      }
    }
  }, [response, eventType]);

  const isLoading = useMemo(
    () => (eventType !== 'searchTerm' && response?.isLoading) || false,
    [response?.isLoading, eventType]
  );

  return draftReturn || _.isNaN(returnId) || isEdit ? (
    <ManualReturnScreen
      isEdit={isEdit}
      setIsEdit={setIsEdit}
      returnLines={returnLines}
      setReturnLines={setReturnLines}
      updateStatus={updateStatus}
      returnDetails={
        !_.isNaN(returnId)
          ? {
              id: allDetails?.id,
              refNumber: allDetails?.refOrderNumber,
              cfaId: allDetails?.cfaId,
              cfaName: allDetails?.cfaName,
              createdBy: allDetails?.createdByName,
              createdAt: allDetails?.createdAt,
              status: allDetails?.status,
              customerId: allDetails?.customerId,
            }
          : undefined
      }
    />
  ) : (
    <OtherReturnDetailsScreen
      isEdit={isEdit}
      setIsEdit={setIsEdit}
      setEventType={setEventType}
      returnDetails={allDetails}
      isLoading={isLoading}
      searchData={searchDetails}
      sortDirection={sortDirection}
      setSortDirection={setSortDirection}
      setSortBy={setSortBy}
      returnLines={returnLines}
      setReturnLines={setReturnLines}
      updateStatus={updateStatus}
    />
  );
};
