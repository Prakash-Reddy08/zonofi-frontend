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
import {v4 as uuid} from 'uuid';
import _ from 'lodash';

const childStyle: React.CSSProperties = {
  borderLeft: '1px solid #BFC0C2',
  borderRight: '1px solid #BFC0C2',
  // borderRadius: '4px',
};

const lastChildStyle: React.CSSProperties = {
  borderBottom: '1px solid #BFC0C2',
  ...childStyle,
  // borderRadius: '4px',
};

const parentStyle: React.CSSProperties = {
  backgroundColor: 'rgba(68, 129, 180, 0.15)',
  // borderRadius: '4px',
  borderTop: '1px solid #BFC0C2',
  ...childStyle,
};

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

  const updateLines = (lines: CreateReturnData[]) => {
    setReturnLines(lines);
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

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      if (eventType === 'searchTerm') {
        setSearchDetails(response?.data);
      } else {
        setAllDetails(response?.data);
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
              category: x.category === 'E' ? 'expired' : 'notExpired',
              listPrice: x.unitPrice,
            },
            productVariant: {
              id: x.productVariantId,
              sku: x.productVariant.sku,
              name: x.productVariant.name,
            },
            quantity: x.quantity,
            deleted: false,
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
        setReturnLines(getGroupedData(temp));
      }
    }
  }, [response, eventType]);

  const isLoading = useMemo(
    () => (eventType !== 'searchTerm' && response?.isLoading) || false,
    [response?.isLoading, eventType]
  );

  console.log('returnLines => ', returnLines);
  const getGroupedData = (data: CreateReturnData[]) => {
    const groupedObj = {};
    data?.forEach((returnline: CreateReturnData) => {
      const mappingKey = `${returnline.productVariant.id}-${returnline.selectedBatch.id}`;
      if (groupedObj[mappingKey]) {
        const newChild = { ...returnline };
        newChild.id = uuid();
        newChild.isChild = true;
        newChild.style = childStyle;
        groupedObj[mappingKey].subRows.splice(0, 0, newChild);
        groupedObj[mappingKey].data.quantity += returnline.quantity;
        groupedObj[mappingKey].data.childCount += 1;
      } else {
        const newChild = { ...returnline };
        newChild.id = uuid();
        newChild.isLastChild = true;
        newChild.isChild = true;
        newChild.style = lastChildStyle;
        groupedObj[mappingKey] = {};
        groupedObj[mappingKey].subRows = [newChild];
        groupedObj[mappingKey].data = { ...returnline };
        groupedObj[mappingKey].data.childCount = 1;
        groupedObj[mappingKey].data.isParent = true;
        groupedObj[mappingKey].data.style = parentStyle;
      }
    });
    let currentParentIndex = 0;

    const newReturnLines = Object.values(groupedObj).flatMap((item: any) => [
      item.data,
      ...item.subRows,
    ]);
    console.log('groupObj => ', Object.values(groupedObj));

    for (let i = 0; i < newReturnLines.length; i++) {
      if (newReturnLines[i].isParent) {
        currentParentIndex = i;
        if (i + 1 < newReturnLines.length && newReturnLines[i + 1].isParent) {
          newReturnLines[i].isParent = false;
          currentParentIndex = i + 1;
        }

        if (i === newReturnLines.length - 1) {
          newReturnLines[i].isParent = false;
        }
      } else if (newReturnLines[i].isChild) {
        newReturnLines[i].parentIndex = currentParentIndex;
      }
    }

    console.log('groupArray => ', newReturnLines);

    return newReturnLines;
  };

getGroupedData(returnLines);

  return _.isNaN(returnId) || isEdit ? (
    <ManualReturnScreen
      isEdit={isEdit}
      setIsEdit={setIsEdit}
      returnLines={returnLines}
      setReturnLines={updateLines}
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
      setReturnLines={updateLines}
      updateStatus={updateStatus}
    />
  );
};
