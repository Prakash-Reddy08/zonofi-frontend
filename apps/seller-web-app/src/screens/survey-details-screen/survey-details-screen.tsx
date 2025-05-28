import React from 'react';
import './survey-details-screen.scss';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import {
  ALL_ROUTES,
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { useSurveyDetailsScreen } from './use-survey-details-screen';
import { useNavigate } from 'react-router-dom';
import { SurveyDetailsDrawer } from '@zonofi/seller-components';

export const SurveyDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    summary,
    isLoading,
    columns,
    getData,
    fetchSurveyDetailsAPIResponse,
    drawerInfo,
    setDrawerInfo,
  } = useSurveyDetailsScreen();

  return (
    <div className="survey-details-screen">
      <div className="survey-details-screen-header">
        <div
          className="survey-details-screen-header-left primary-font-semibold"
          onClick={() => {
            navigate(ALL_ROUTES.SURVEYS_SCREEN.path);
          }}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" />
          <div className="primary-font-semibold seller-font-size-medium">
            {fetchSurveyDetailsAPIResponse?.data?.title}
          </div>
        </div>
        <div></div>
      </div>
      <div className="survey-details-screen-summary">
        {summary?.map((item) => {
          return (
            <div className="survey-details-screen-summary-item">
              <span className="primary-font-regular seller-font-size-small">
                {item?.title}
              </span>
              <span className="primary-font-regular seller-font-size-regular">
                {item?.value}
              </span>
            </div>
          );
        })}
      </div>
      <div className="survey-details-screen-body">
        <div className="survey-details-screen-body-header">
          <CustomHeader
            left={['heading']}
            right={[]}
            heading={{
              text: 'Responses',
              fontSize: 16,
            }}
          />
        </div>
        <div className="survey-details-screen-body-table">
          {isLoading ? (
            <TableSkeleton columnCount={5} />
          ) : fetchSurveyDetailsAPIResponse?.data?.formAnswers?.length === 0 ? (
            <EmptyView
              header="No responses found"
              image={SHARED_SVGS.InfoIcon}
            />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getData() || []}
              wrapperClassName="fixActionColumn survey-details-data-table"
            />
          )}
        </div>
      </div>
      {drawerInfo?.isOpen && (
        <SurveyDetailsDrawer
          isOpen={drawerInfo?.isOpen}
          onClose={() => {
            setDrawerInfo({
              isOpen: false,
              formAnswers: undefined,
              formJson: undefined,
            });
          }}
          selectedFormJson={drawerInfo?.formJson}
          selectedFormAnswers={drawerInfo?.formAnswers}
        />
      )}
    </div>
  );
};
