import React, { useEffect, useState } from 'react';
import './dynamic-segments.scss';
import { SegmentActionsFooter } from '@zonofi/seller-design-system';
import { SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  GetAllGroupsResponse,
  useLazyGetAllGroupsQuery,
} from '@zonofi/seller-rtk-store';
import { ZoInputText } from '@zonofi/zo-components';
import { CircularProgress } from '@mui/material';
interface DynamicSegmentsProps {
  onClose: () => void;
  selectedDynamicSegments: { id: string; name: string }[];
  setSelectedDynamicSegments: React.Dispatch<
    React.SetStateAction<
      {
        id: string;
        name: string;
      }[]
    >
  >;
  onAddCustomer: (numOfCustomers: number) => void;
}
export const DynamicSegments: React.FC<DynamicSegmentsProps> = ({
  onClose,
  selectedDynamicSegments,
  setSelectedDynamicSegments,
  onAddCustomer,
}) => {
  const [selectedData, setSelectedData] = useState<
    { id: string; name: string }[]
  >([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [dynamicSegmentsDataAPI, dynamicSegmentsDataAPIResponse] =
    useLazyGetAllGroupsQuery();
  const [searchText, setSearchText] = useState('');
  const lastItemRef = React.useRef<HTMLDivElement>(null);
  const [pageNo, setPageNo] = useState(1);
  const [dynamicSegmentsData, setDynamicSegmentsData] =
    useState<GetAllGroupsResponse>();
  useEffect(() => {
    if (searchText) return;
    dynamicSegmentsDataAPI({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['DYNAMIC_SEGMENT'],
      pageNo,
      pageSize: 20,
    });
  }, [searchText, pageNo]);
  useEffect(() => {
    setSelectedData(selectedDynamicSegments);
  }, [selectedDynamicSegments]);
  useEffect(() => {
    if (!searchText) return () => {};
    setPageNo(1);
    const timer = setTimeout(() => {
      dynamicSegmentsDataAPI({
        sellerWorkspaceId: workspaceId,
        searchKey: searchText,
        pageNo: 1,
        pageSize: 20,
        customerGroupTypes: ['DYNAMIC_SEGMENT'],
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (
          !dynamicSegmentsDataAPIResponse.isLoading &&
          !dynamicSegmentsDataAPIResponse.isFetching &&
          dynamicSegmentsDataAPIResponse?.data?.[0]?.endRecord <
            dynamicSegmentsDataAPIResponse?.data?.[0]?.totalCount
        ) {
          setPageNo((prev) => prev + 1);
        }
      }
    });

    if (lastItemRef.current) {
      observer.observe(lastItemRef.current);
    }

    return () => {
      if (lastItemRef.current) {
        observer.unobserve(lastItemRef.current);
      }
    };
  }, [dynamicSegmentsDataAPIResponse]);

  useEffect(() => {
    if (
      !dynamicSegmentsDataAPIResponse?.isLoading &&
      !dynamicSegmentsDataAPIResponse?.isFetching &&
      dynamicSegmentsDataAPIResponse?.isSuccess &&
      dynamicSegmentsDataAPIResponse?.data
    ) {
      console.log(
        'dynamicSegmentsData',
        'tr',
        ...(dynamicSegmentsDataAPIResponse.data?.[0]?.rootCustomerGroups || [])
      );

      const data = {
        ...dynamicSegmentsDataAPIResponse?.data?.[0],
        rootCustomerGroups: [
          ...(dynamicSegmentsDataAPIResponse?.originalArgs?.pageNo === 1
            ? []
            : dynamicSegmentsData?.rootCustomerGroups || []),
          ...(dynamicSegmentsDataAPIResponse.data?.[0]?.rootCustomerGroups ||
            []),
        ],
      };
      console.log('data47', data);
      setDynamicSegmentsData(data);
    }
  }, [dynamicSegmentsDataAPIResponse]);
  console.log('dynamicSegmentsData', dynamicSegmentsData);
  return (
    <div className="dynamic-segments-container">
      <div className="dynamic-segments-container-header primary-font-semibold">
        Add Dynamic Segments
        <img src={SHARED_SVGS.CloseIconNew} alt="" onClick={onClose} />
      </div>
      <div className="dynamic-segments-container-content">
        <div className="dynamic-segments-container-content-search-container">
          <ZoInputText
            placeholder="Search dynamic segment"
            startAdornment={<img src={SHARED_SVGS.searchIcon} alt="" />}
            inputFieldProps={{
              onChange: (e) => {
                setSearchText(e.target.value);
              },
              value: searchText,
            }}
            name=""
            onBlur={() => {}}
          />
        </div>
        <div className="dynamic-segments-container-content-segments">
          {dynamicSegmentsDataAPIResponse?.isLoading ? (
            <TableSkeleton columnCount={3} />
          ) : (
            <>
              {dynamicSegmentsData?.rootCustomerGroups?.map((item) => {
                const isSelected = selectedData.find(
                  (segment) => segment.id === item?.id
                );
                return (
                  <div
                    key={item?.id}
                    className="dynamic-segments-container-content-segments-item"
                    onClick={() => {
                      if (isSelected) {
                        setSelectedData(
                          selectedData.filter(
                            (segment) => segment.id !== item?.id
                          )
                        );
                      } else {
                        setSelectedData([
                          ...selectedData,
                          { name: item.name, id: item.id },
                        ]);
                      }
                    }}
                  >
                    <img
                      src={
                        isSelected
                          ? SHARED_SVGS.CheckBoxBlueSVG
                          : SHARED_SVGS.CheckBoxDefault
                      }
                      alt=""
                    />
                    <div className="dynamic-segments-container-content-segments-item-name primary-font-regular seller-font-regular">
                      {item?.name}
                    </div>
                  </div>
                );
              })}
              <div className="dynamic-segment-loader" ref={lastItemRef}>
                {dynamicSegmentsDataAPIResponse?.isFetching && (
                  <CircularProgress size={20} />
                )}
              </div>
            </>
          )}
        </div>
      </div>
      <div className="dynamic-segments-container-footer">
        <SegmentActionsFooter
          onClearSelection={() => {
            setSelectedData([]);
          }}
          primaryBtnAction={() => {
            setSelectedDynamicSegments(selectedData);
            const newlyAddedCustomers = selectedData.filter(
              (segment) =>
                !selectedDynamicSegments.find((x) => x.id === segment.id)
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
