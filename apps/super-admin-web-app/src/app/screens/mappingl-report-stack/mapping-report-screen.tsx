import {
  ListingPageBaseLayout,
  ThemeContext,
  useComponentDidUpdate,
  LinearGradientCard,
  TableSkeleton,
} from '@zonofi/shared';
import { SummaryCardHeader } from '@zonofi/commerce-common';
import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import React, { useContext, useState, useEffect } from 'react';
import { View } from 'react-native';

import {
  InputItem,
  dispatch,
  useAppSelector,
  getAppliedFilters,
  getConfigByTableKey,
  useMappingReportMutation,
  ListInputItemOptions,
  StringInputItemOptions,
  updateListInputItem,
  updateAppliedFilters,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { isEmpty } from 'lodash';

import { MappingReportList } from './mapping-report-list';
import { AnyAaaaRecord } from 'dns';

export const MappingReportScreen: React.FC = () => {
  const currentDate = new Date(moment().format());
  const [pageNo, setPageNo] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const addDays = (date: Date) => {
    const date_ = new Date(date);
    return date_.setDate(date_.getDate() + 1);
  };
  const [sellerName, setSellerName] = useState('');
  const [selected, setSelected] = useState('');

  const columnConfig = useAppSelector(getConfigByTableKey('mappingReport'));
  const [postMappingReport, postMappingReportResponse] =
    useMappingReportMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);

  const defaultInitialDates = {
    startDate: new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(addDays(currentDate)),
  };
  const startDate = moment(defaultInitialDates.startDate)
    .format('YYYY-MM-DD')
    .toString();
  const endDate = moment(defaultInitialDates.endDate)
    .format('YYYY-MM-DD')
    .toString();

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);

  const [openCalender, setOpenCalender] = useState(false);
  const { theme } = useContext(ThemeContext);

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  useEffect(() => {
    setPageNo(1);
    setPageSize(20);
  }, [appliedFilters]);

  let cards: any = [
   

    {
      heading: 'Mapping',
      value: 12,
      color: theme.text.tertiary,
      isButton: true,
      buttonAction: () => {
        dispatch(
          updateListInputItem({
            value: [
              {
                id: 'whatsapp',
                value: 'whatsapp',
                selected: true,
                icon: '',
                parentId: '',
                eitherOr: false,
              },
            ],
            key: ListInputItemOptions.adminImportSource,
          })
        );

        dispatch(updateAppliedFilters());
      },
    },
    {
      heading: 'Auto Mapping',
      value: 12,
      color: theme.text.tertiary,
      isButton: true,
      buttonAction: () => {
        dispatch(
          updateListInputItem({
            value: [
              {
                id: 'auto',
                value: 'auto',
                selected: true,
                icon: '',
                parentId: '',
                eitherOr: false,
              },
            ],
            key: ListInputItemOptions.adminImportSource,
          })
        );

        dispatch(updateAppliedFilters());
      },
    },
    // firstCardConfig,
  ];

  useEffect(() => {
    const mappingStatusCode: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.mappingStatus]?.filter(
        (x) => x.selected
      );
    const adminImportSource: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.adminImportSource
      ]?.filter((x) => x.selected);

    const sellerName = appliedFilters?.stringInputItem
      ? appliedFilters?.stringInputItem[StringInputItemOptions.sellerName]
      : '';
    setSellerName(sellerName);

    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange(defaultInitialDates);
    }
    const dateObj = {
      startDate: !_.isEmpty(selectedDateFilters)
        ? moment(dateSelectionRange?.startDate).format('YYYY-MM-DD').toString()
        : startDate,
      endDate: !_.isEmpty(selectedDateFilters)
        ? moment(addDays(dateSelectionRange?.endDate))
            .format('YYYY-MM-DD')
            .toString()
        : endDate,
      pageNumber: pageNo,
      pageSize: pageSize,
    };
    if (mappingStatusCode?.[0]?.id) {
      dateObj['mappingStatus'] = mappingStatusCode?.[0]?.id;
    }
    if (adminImportSource?.[0]?.id) {
      dateObj['importSource'] = adminImportSource?.[0]?.id;
    }
    if (sellerName) {
      dateObj['sellerName'] = sellerName;
    }
    // on tab switching page no. & page size should have default value

    postMappingReport(dateObj);
  }, [appliedFilters, pageNo, pageSize]);

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%', zIndex: -1 }}>
      <SummaryCardHeader
        heading={'Summary'}
        cards={cards}
        setSelected={setSelected}
        selected={selected}
      />
      <LinearGradientCard
        cardStyle={{
          marginTop: 0,
          borderRadius: 4,
          flex: 1,
          zIndex: -1,
        }}
      >
        <View style={{ paddingHorizontal: 20, marginVertical: 6.8 }}>
        <CustomHeader
          heading={{ text: 'Report' }}
          left={['heading','newTabs']}

          right={['filter', 'calendar', 'pagination']}
          filter={{
            listInputItemOptions: [ListInputItemOptions.mappingStatus,ListInputItemOptions.adminImportSource],
            stringInputItemOptions: [
              StringInputItemOptions.sellerName,

            ],
          }}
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
            startRecord: postMappingReportResponse?.data?.startRecord??0,
            endRecord: postMappingReportResponse?.data?.endRecord??0,
            totalRecords: postMappingReportResponse?.data?.totalRecords??0,
            lastPage: (postMappingReportResponse?.data?.totalRecords?? 0) / pageSize,

          }}
        />
        </View>
        <AppliedSmartFilterView/>
        {postMappingReportResponse?.isLoading ? (
        <TableSkeleton columnCount={10} />
      ) : !isEmpty(postMappingReportResponse?.data?.data) ? (
        <MappingReportList
          userList={postMappingReportResponse?.data?.data ?? []}
          columnConfig={columnConfig}
        />
      ) : (
        <EmptyView
          image={Z_SVGS.InfoIcon}
          header={'No mapping Report found.'}
        />
      )}
      </LinearGradientCard>
    </View>

    //    <SummaryCardHeader
    //     heading={"Summary"}
    //     cards={cards}
    //     setSelected={setSelected}
    //     selected={selected}
    //   />
    // <div
    //     style={{
    //       paddingLeft: '16px',
    //       paddingRight: '16px',
    //       zIndex: 9,
    //       marginTop: 8,
    //       marginBottom: 8,
    //     }}
    //   >
   
    //   </div>

    
    
    // </ListingPageBaseLayout>
  );
};
