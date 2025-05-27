import React, { useEffect, useState } from 'react';
import './dynamic-segments.scss';
import { SegmentActionsFooter } from '@zonofi/seller-design-system';
import { SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDynamicSegmentsQuery,
} from '@zonofi/seller-rtk-store';
import { ZoInputText } from '@zonofi/zo-components';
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
}
export const DynamicSegments: React.FC<DynamicSegmentsProps> = ({
  onClose,
  selectedDynamicSegments,
  setSelectedDynamicSegments,
}) => {
  const [selectedData, setSelectedData] = useState<
    { id: string; name: string }[]
  >([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [dynamicSegmentsDataAPI, dynamicSegmentsDataAPIResponse] =
    useLazyGetDynamicSegmentsQuery();
  const [searchText, setSearchText] = useState('');
  useEffect(() => {
    if (searchText) return;
    dynamicSegmentsDataAPI({
      params: {
        sellerWorkspaceId: workspaceId,
        ...(searchText.length > 0 && { searchKey: searchText }, {}),
      },
    });
  }, [searchText]);
  useEffect(() => {
    setSelectedData(selectedDynamicSegments);
  }, [selectedDynamicSegments]);
  useEffect(() => {
    if (!searchText) return () => {};
    const timer = setTimeout(() => {
      dynamicSegmentsDataAPI({
        params: {
          sellerWorkspaceId: workspaceId,
          searchKey: searchText,
        },
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [searchText]);
  return (
    <div className="dynamic-segments-container">
      <div className="dynamic-segments-container-header primary-font-semibold">
        Add Dynamic Segments
        <img src={SHARED_SVGS.CloseIconNew} alt="" />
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
          {dynamicSegmentsDataAPIResponse?.isFetching ? (
            <TableSkeleton columnCount={3} />
          ) : (
            dynamicSegmentsDataAPIResponse?.data?.map((item) => {
              const isSelected = selectedData.find(
                (segment) => segment.id === item?.id
              );
              return (
                <div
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
            })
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
