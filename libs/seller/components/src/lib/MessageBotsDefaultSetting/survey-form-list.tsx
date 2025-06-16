import React, { useEffect, useState } from 'react';
import './survey-form-list.scss';
import { SegmentActionsFooter } from '@zonofi/seller-design-system';
import { SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  ListSurveyFormsResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyListSurveyFormsQuery,
} from '@zonofi/seller-rtk-store';
import { ZoInputText } from '@zonofi/zo-components';
import { CircularProgress } from '@mui/material';
interface SurveyFormListProps {
  onClose: () => void;
  selectedSurveyFormList: { id: string; name: string }[];
  setSelectedSurveyFormList: React.Dispatch<
    React.SetStateAction<
      {
        id: string;
        name: string;
      }[]
    >
  >;
  onAddCustomer: (numOfCustomers: number) => void;
}
export const SurveyFormList: React.FC<SurveyFormListProps> = ({
  onClose,
  selectedSurveyFormList,
  setSelectedSurveyFormList,
  onAddCustomer,
}) => {
  const [selectedData, setSelectedData] = useState<
    { id: string; name: string }[]
  >([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [surveyFormsListAPI, surveyFormsListAPIResponse] =
    useLazyListSurveyFormsQuery();
  const [searchText, setSearchText] = useState('');
  const lastItemRef = React.useRef<HTMLDivElement>(null);
  const [pageNo, setPageNo] = useState(1);
  const [dynamicSegmentsData, setDynamicSegmentsData] = useState<
    ListSurveyFormsResponse | undefined
  >();
  useEffect(() => {
    if (searchText) return;
    surveyFormsListAPI({
      params: {
        workspaceId: workspaceId,
        sellerWorkspaceId: workspaceId,
        pageNo,
        pageSize: 20,
      },
    });
  }, [searchText, pageNo]);
  useEffect(() => {
    setSelectedData(selectedSurveyFormList);
  }, [selectedSurveyFormList]);
  //   useEffect(() => {
  //     if (!searchText) return () => {};
  //     setPageNo(1);
  //     const timer = setTimeout(() => {
  //       surveyFormsListAPI({
  //           params: {
  //         workspaceId: workspaceId,
  //           sellerWorkspaceId: workspaceId,
  //           searchKey: searchText,
  //           pageNo: 1,
  //           pageSize: 20,
  //         },
  //       });
  //     }, 400);
  //     return () => clearTimeout(timer);
  //   }, [searchText]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (
          !surveyFormsListAPIResponse.isLoading &&
          !surveyFormsListAPIResponse.isFetching &&
          surveyFormsListAPIResponse?.data?.pagination?.endRecord <
            surveyFormsListAPIResponse?.data?.pagination?.totalCount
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
  }, [surveyFormsListAPIResponse]);

  useEffect(() => {
    if (
      !surveyFormsListAPIResponse?.isLoading &&
      !surveyFormsListAPIResponse?.isFetching &&
      surveyFormsListAPIResponse?.isSuccess &&
      surveyFormsListAPIResponse?.data
    ) {
      setDynamicSegmentsData((prevData) => ({
        ...surveyFormsListAPIResponse?.data,
        segments: [
          ...(surveyFormsListAPIResponse?.originalArgs?.params?.pageNo === 1
            ? []
            : prevData?.data || []),
          ...(surveyFormsListAPIResponse.data?.data || []),
        ],
      }));
    }
  }, [surveyFormsListAPIResponse]);
  return (
    <div className="survey-form-container">
      <div className="survey-form-container-header primary-font-semibold">
        Add Survey Form
        <img src={SHARED_SVGS.CloseIconNew} alt="" onClick={onClose} />
      </div>
      <div className="survey-form-container-content">
        {/* <div className="survey-form-container-content-search-container">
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
        </div> */}
        <div className="survey-form-container-content-segments">
          {surveyFormsListAPIResponse?.isLoading ? (
            <TableSkeleton columnCount={3} />
          ) : (
            <>
              {dynamicSegmentsData?.data?.map((item) => {
                const isSelected = selectedData.find(
                  (segment) => segment.id === item?.id
                );
                return (
                  <div
                    key={item?.id}
                    className="survey-form-container-content-segments-item"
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
                          { name: item.title, id: item.id },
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
                    <div className="survey-form-container-content-segments-item-name primary-font-regular seller-font-regular">
                      {item?.title}
                    </div>
                  </div>
                );
              })}
              <div className="survey-form-loader" ref={lastItemRef}>
                {surveyFormsListAPIResponse?.isFetching && (
                  <CircularProgress size={20} />
                )}
              </div>
            </>
          )}
        </div>
      </div>
      <div className="survey-form-container-footer">
        <SegmentActionsFooter
          onClearSelection={() => {
            setSelectedData([]);
          }}
          primaryBtnAction={() => {
            setSelectedSurveyFormList(selectedData);
            const newlyAddedCustomers = selectedData.filter(
              (segment) =>
                !selectedSurveyFormList.find((x) => x.id === segment.id)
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
