import React from 'react';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import './survey-screen.scss';
import { useSurveyScreen } from './use-survey-screen';

export const SurveyScreen: React.FC = () => {
  const { columns, getData, isLoading, listSurveyFormsAPIResponse } =
    useSurveyScreen();

  return (
    <div className="survey-screen">
      <div className="survey-screen-header">
        <CustomHeader
          left={['heading']}
          right={[]}
          heading={{
            text: 'Surveys',
            fontSize: 16,
          }}
        />
      </div>
      <div className="survey-screen-table">
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : listSurveyFormsAPIResponse?.data?.length === 0 ? (
          <EmptyView header="No surveys found" image={SHARED_SVGS.InfoIcon} />
        ) : (
          <AllInclusiveTable columns={columns} data={getData() || []} />
        )}
      </div>
    </div>
  );
};
