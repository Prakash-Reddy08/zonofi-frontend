import {
  AppliedSmartFilterView,
  CustomHeader,
  SegmentActionsFooter,
} from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import './customers-selection.scss';
import { ZoCustomerDetails } from '@zonofi/zo-components';
import _ from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';

interface CustomerSelectionProps {
  selectedCustomers: {
    id: string;
    name: string;
    phoneNumber: string;
    distributorCode: string;
  }[];
  setSelectedCustomers: React.Dispatch<
    React.SetStateAction<
      {
        id: string;
        name: string;
        phoneNumber: string;
        distributorCode: string;
      }[]
    >
  >;
  onAddCustomer: (numOfCustomers: number) => void;
  onClose: () => void;
}
export const CustomerSelection: React.FC<CustomerSelectionProps> = ({
  selectedCustomers,
  setSelectedCustomers,
  onClose,
  onAddCustomer,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedData, setSelectedData] = useState<
    { id: string; name: string; phoneNumber: string; distributorCode: string }[]
  >([]);
  const searchText = useAppSelector(getSearchKey);
  const [getCustomerListAPI, getCustomerListAPIResponse] =
    useLazyGetCustomerListQuery();
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const tableConfig: Record<any, ColumnConfig> = {
    firmName: {
      name: 'Firm Name',
      isCheckboxField: true,
      field: 'component',
    },
    address: {
      name: 'Address',
    },
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNumber(1);
  };
  const columns = useReactTableCell(
    tableConfig,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    {
      checkboxIcon:
        selectedData?.length ===
        getCustomerListAPIResponse?.data?.customers?.length
          ? SHARED_SVGS.CheckBoxBlueSVG
          : selectedData?.length > 0
            ? SHARED_SVGS.Neutral
            : SHARED_SVGS.CheckBoxDefault,
      handleCheckboxClick: () => {
        if (selectedData?.length > 0) {
          setSelectedData([]);
        } else {
          setSelectedData(
            getCustomerListAPIResponse?.data?.customers?.map((item) => ({
              id: item?.id,
              name: item?.name,
              phoneNumber: item?.mobile,
              distributorCode: item?.distributorCode,
            })) || []
          );
        }
      },
    }
  );

  const columnsData = () => {
    return (
      getCustomerListAPIResponse?.data?.customers?.map((item) => {
        const isSelected = selectedData.find((x) => x.id === item.id);
        let address = '-';
        if (item?.physicalAddress) {
          try {
            const addressObj = JSON.parse(item?.physicalAddress);
            if (addressObj && typeof addressObj === 'object') {
              address = Object.values(addressObj).join(', ');
            }
          } catch (error) {
            console.log(error);
          }
        }
        let phoneNumber = item?.phone;
        if (phoneNumber) {
          phoneNumber = '+91-' + phoneNumber.slice(3);
        }
        return {
          firmName: (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <img
                src={
                  isSelected
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.CheckBoxDefault
                }
                alt=""
                onClick={() => {
                  if (isSelected) {
                    setSelectedData(
                      selectedData.filter((x) => x.id !== item.id)
                    );
                  } else {
                    setSelectedData([
                      ...selectedData,
                      {
                        id: item?.id,
                        name: item?.name,
                        phoneNumber: item?.mobile,
                        distributorCode: item?.distributorCode,
                      },
                    ]);
                  }
                }}
              />
              <ZoCustomerDetails
                customer={{
                  id: item?.id,
                  companyName:
                    !_.isUndefined(item?.companyName) &&
                    !_.isEmpty(item?.companyName) &&
                    !_.isNull(item?.companyName)
                      ? item?.companyName
                      : '',
                  customerName: item?.name || 'N/A',
                  mobileNumber: phoneNumber || '+91 XXXXX XXXXX',
                  address: item?.address || 'Address not available',
                  invitationNotSent: item?.status === 'N' || false,
                  invitationSent: item?.status === 'P' || false,
                  newEntry: item?.status === 'M' || false,
                  isLocked: item?.isActive === 0,
                }}
              />
            </div>
          ),
          address: address,
        };
      }) || []
    );
  };
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | null = null;
    if (searchText && searchText.length > 0) {
      timeout = setTimeout(() => {
        getCustomerListAPI({
          workspaceId: workspaceId,
          includeTeamCustomersMapping: true,
          pageNo: pageNumber,
          pageSize: pageSize,
          searchKey: searchText,
        });
      }, 300);
    } else {
      getCustomerListAPI({
        workspaceId: workspaceId,
        includeTeamCustomersMapping: true,
        pageNo: pageNumber,
        pageSize: pageSize,
      });
    }
    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [pageNumber, pageSize, searchText]);

  useEffect(() => {
    if (selectedCustomers?.length > 0) {
      setSelectedData(selectedCustomers);
    }
  }, [selectedCustomers]);
  useEffect(() => {
    if (
      !getCustomerListAPIResponse?.isFetching &&
      getCustomerListAPIResponse?.isSuccess
    ) {
      setStartRecord(getCustomerListAPIResponse?.data?.startRecord);
      setEndRecord(getCustomerListAPIResponse?.data?.endRecord);
      setTotalCount(getCustomerListAPIResponse?.data?.totalCount);
    }
  }, [getCustomerListAPIResponse]);
  return (
    <div className="customer-selection-container">
      <div className="customer-selection-container-header primary-font-semibold">
        Add Customers
        <img src={SHARED_SVGS.CloseIconNew} alt="" onClick={onClose} />
      </div>
      <div className="customer-selection-container-content">
        <CustomHeader
          left={['heading']}
          right={['search', 'filter', 'pagination']}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalCount,
            setPageNo: setPageNumber,
            pageNo: pageNumber,
            lastPage: Math.ceil(totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          //   heading={{ text: 'Customers', styles: { paddingLeft: '15px' } }}
          search={{
            placeholderText: 'Search',
          }}
        />
        <AppliedSmartFilterView />
        {getCustomerListAPIResponse.isFetching ? (
          <TableSkeleton columnCount={3} />
        ) : (
          <AllInclusiveTable columns={columns} data={columnsData()} />
        )}
      </div>
      <div className="customer-selection-container-footer">
        <SegmentActionsFooter
          onClearSelection={() => {
            setSelectedData([]);
          }}
          primaryBtnAction={() => {
            setSelectedCustomers(selectedData);
            const newlyAddedCustomers = selectedData.filter(
              (item) => !selectedCustomers?.find((c) => c?.id === item?.id)
            );
            onAddCustomer(newlyAddedCustomers.length);
            onClose();
          }}
          primaryBtnText="Add"
          selectedCountText={`${selectedData.length} Selected`}
          selectedSegments={selectedData.length}
        />
      </div>
    </div>
  );
};
