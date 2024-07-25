import {
  ListingPageBaseLayout,
  ThemeContext,
  TableSkeleton,
} from '@zonofi/shared';
import { CustomHeader, EmptyView, Z_SVGS } from '@zonofi/seller-design-system';
import React, { useContext, useState, useEffect } from 'react';
import {
  useAppSelector,
  getAppliedFilters,
  getConfigByTableKey,
  useMappingReportMutation
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { isEmpty } from 'lodash';
import { mappingReportDummy } from './dummy-data';

import { MappingReportList } from './mapping-report-list';


export const MappingReportScreen: React.FC = () => {
  const currentDate = new Date(moment().format());
  const [pageNo, setPageNo] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const addDays = (date: Date) => {
    const date_ = new Date(date);
    return date_.setDate(date_.getDate() + 1);
  };

  const columnConfig = useAppSelector(getConfigByTableKey('mappingReport'));
  const [postMappingReport, postMappingReportResponse]=useMappingReportMutation()
 
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(addDays(currentDate)),
  };
  const startDate = moment(defaultInitialDates.startDate).format("YYYY-MM-DD").toString();
  const endDate = moment(defaultInitialDates.endDate).format("YYYY-MM-DD").toString();
  

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [openCalender, setOpenCalender] = useState(false);
  const { theme } = useContext(ThemeContext);

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange(defaultInitialDates);
    }
    const dateObj={"startDate" :!_.isEmpty(selectedDateFilters)
      ? moment(dateSelectionRange?.startDate).format("YYYY-MM-DD").toString()
      : startDate,
    "endDate": !_.isEmpty(selectedDateFilters)
      ? moment(addDays(dateSelectionRange?.endDate)).format("YYYY-MM-DD").toString()
      : endDate,}

    postMappingReport(dateObj)
  }, [appliedFilters?.calendarInputItem]);


  return (
    <ListingPageBaseLayout
      colors={Object.values([
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ])}
    >
      <div
        style={{
          paddingLeft: '16px',
          paddingRight: '16px',
          zIndex: 9,
          marginTop: 8,
          marginBottom: 8,
        }}
      >
        <CustomHeader
          heading={{ text: 'Report' }}
          left={['heading']}
          right={['calendar',"pagination"]}
          filter={{}}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
          pagination={{
            pageNo,
            pageSize,
            setPageNo,
            setPageSize,
            startRecord: 1,
            endRecord: 20,
            totalRecords:mappingReportDummy.length,
            lastPage: ( mappingReportDummy?.length?? 0) / pageSize,
          }}
        />
        </div>
        {postMappingReportResponse?.isLoading ? (
          <TableSkeleton columnCount={10} />
        ) : !isEmpty(postMappingReportResponse) ? (
          <MappingReportList
            userList={postMappingReportResponse?.data ?? []}
            columnConfig={columnConfig}
          />
        ) : (
          <EmptyView
            image={Z_SVGS.InfoIcon}
            header={'No principal user found.'}
          />
        )}
      
    </ListingPageBaseLayout>
  );
};
