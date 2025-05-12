import React, { useContext } from 'react';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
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

export const SurveyScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const { columns, getData, isLoading, listSurveyFormsAPIResponse } =
    useSurveyScreen();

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
          right={['other']}
          heading={{
            text: 'Forms',
            fontSize: 20,
          }}
          extraJSXElements={[<CreateFormBtn />]}
        />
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
    </div>
  );
};
