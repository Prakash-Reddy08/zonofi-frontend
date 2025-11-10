import React, { useContext } from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ALL_ROUTES,
  AllInclusiveTable,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import './survey-screen.scss';
import { useSurveyScreen } from './use-survey-screen';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  ListInputItemOptions,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SurveyPreviewDrawer } from '@zonofi/seller-components';
import { ZoButton } from '@zonofi/zo-components';
import { isEmpty } from 'lodash';

export const SurveyScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const {
    columns,
    getData,
    isLoading,
    listSurveyFormsAPIResponse,
    pageSize,
    setPageSize,
    pageNo,
    setPageNo,
    preview,
    setPreview,
    customMenuStyles,
  } = useSurveyScreen();

  const CreateFormBtn = () => {
    return (
      <Button
        variant="outlined"
        startIcon={
          <SHARED_SVGS.AddCircleUnfilled
            color="#33a7e8"
            width={18}
            height={18}
          />
        }
        className="product-button primary-font-semibold"
        onClick={() => {
          navigate(ALL_ROUTES.SURVEYS_CREATOR_SCREEN.path);
        }}
        sx={{
          color: '#33A7E8',
          textTransform: 'none',
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          borderColor: 'transparent',
          '&:hover': {
            backgroundColor: '#e0f2fe',
            borderColor: '#33A7E8',
          },
          backgroundColor: '#e8f4fb',
          fontSize: {
            xs: 14, // Default for extra small screens
            sm: 14, // Small screens
            md: 14, // Medium screens
            lg: 14, // Large screens (up to 1440px)
            xl: 16, // Extra large screens (1441px and above)
          },
        }}
      >
        <span className="primary-font-semibold">Create Form</span>
      </Button>
    );
  };

  return (
    <div className="survey-screen">
      <div className="survey-screen-header">
        <CustomHeader
          left={['heading']}
          right={['filter', 'break', 'other', 'break', 'pagination']}
          heading={{
            text: 'Forms',
            fontSize: 20,
          }}
          pagination={{
            startRecord:
              listSurveyFormsAPIResponse?.data?.pagination?.startRecord || 0,
            endRecord:
              listSurveyFormsAPIResponse?.data?.pagination?.endRecord || 0,
            totalRecords:
              listSurveyFormsAPIResponse?.data?.pagination?.totalCount || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              (listSurveyFormsAPIResponse?.data?.pagination?.totalCount || 0) /
                pageSize
            ),
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.formType,
              ListInputItemOptions.formStatus,
              ListInputItemOptions.formCustomers,
            ],
          }}
          extraJSXElements={[<CreateFormBtn />]}
        />
      </div>
      <div>
        <AppliedSmartFilterView />
      </div>
      <div className="survey-screen-table">
        {customMenuStyles}
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : listSurveyFormsAPIResponse?.data?.data?.length === 0 ||
          listSurveyFormsAPIResponse?.isError ? (
          appliedFilters &&
          !isEmpty(
            Object.entries(appliedFilters).filter(
              ([key]) => key !== 'sortField'
            )
          ) ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoFilteredResults}
              heading={'No Filter Results Found'}
              text={'Adjust the filters to view relevant forms.'}
              button={
                <ZoButton
                  onClick={() => {
                    dispatch(clearAppliedFilter());
                  }}
                  label={'Clear Filter'}
                  className="clear-filter-btn primary-font-semibold"
                />
              }
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoFormsImage}
              heading="No Forms Available"
              text="You haven’t created any forms yet. Use forms to capture structured inputs like feedback, Surveys, checklists, or field visit data"
              textContainerStyles={{
                width: '570px',
              }}
              button={
                <ZoButton
                  onClick={() => {
                    navigate(ALL_ROUTES.SURVEYS_CREATOR_SCREEN.path);
                  }}
                  label={'Create Form'}
                  startIcon={
                    <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
                  }
                  style={{
                    width: '140px',
                    color: '#ffffff',
                    fontSize: '14px',
                  }}
                />
              }
            />
          )
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getData() || []}
            wrapperClassName={'fixActionColumn survey-data-table'}
          />
        )}
      </div>
      {preview?.isOpen && (
        <SurveyPreviewDrawer
          isOpen={preview?.isOpen}
          onClose={() => {
            setPreview({
              isOpen: false,
              selectedForm: undefined,
            });
          }}
          selectedForm={preview?.selectedForm}
        />
      )}
    </div>
  );
};
