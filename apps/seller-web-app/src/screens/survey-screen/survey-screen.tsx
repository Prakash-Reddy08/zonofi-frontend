import React, { useContext } from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import {
  ALL_ROUTES,
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import './survey-screen.scss';
import { useSurveyScreen } from './use-survey-screen';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router';
import { ListInputItemOptions, SiftScreenEnum } from '@zonofi/seller-rtk-store';
import { SurveyPreviewDrawer } from '@zonofi/seller-components';

export const SurveyScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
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
  } = useSurveyScreen();

  const CreateFormBtn = () => {
    return (
      <Button
        variant="outlined"
        startIcon={<AddCircleOutlineIcon />} // MUI Icon
        className="product-button primary-font-bold"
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
        Create Form
      </Button>
    );
  };

  return (
    <div className="survey-screen">
      <div className="survey-screen-header">
        <CustomHeader
          left={['heading']}
          right={['filter', 'other', 'break', 'pagination']}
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
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : listSurveyFormsAPIResponse?.data?.data?.length === 0 ? (
          <EmptyView header="No forms found" image={SHARED_SVGS.InfoIcon} />
        ) : (
          <AllInclusiveTable columns={columns} data={getData() || []} />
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
