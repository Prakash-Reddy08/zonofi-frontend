import {
  ThemeContext,
  LinearGradientCard,
  TableSkeleton,
  colors,
} from '@zonofi/shared';
import { getSelectedFilterIds } from '@zonofi/seller-rtk-store';
import { SummaryCardHeader } from '@zonofi/commerce-common';
import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import React, { useContext, useState, useEffect,useMemo } from 'react';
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
import _, { round } from 'lodash';
import { isEmpty } from 'lodash';

import { MappingReportList } from './mapping-report-list';
import { MappingDonwloadAction } from './mapping-download-action';
export const MappingReportScreen: React.FC = () => {
  const currentDate = new Date(moment().format());
  const [pageNo, setPageNo] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const addDays = (date: Date) => {
    const date_ = new Date(date);
    return date_.setDate(date_.getDate());
  };
  const [sellerName, setSellerName] = useState('');
  const [selected, setSelected] = useState('');
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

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
  const msgStartDate = !_.isEmpty(selectedDateFilters)
    ? moment(dateSelectionRange?.startDate).format('DD-MM-YYYY').toString()
    : moment(defaultInitialDates.startDate)
    .format('DD-MM-YYYY')
    .toString();
  const msgEndDate = !_.isEmpty(selectedDateFilters)
    ? moment(addDays(dateSelectionRange?.endDate))
        .format('DD-MM-YYYY')
        .toString()
    : moment(defaultInitialDates.endDate)
    .format('DD-MM-YYYY')
    .toString();

  useEffect(() => {
    setPageNo(1);
    setPageSize(20);
  }, [appliedFilters]);

  const cards: any = [
    {
      heading: 'Mapping',
      value:
        `${Math.round(
          postMappingReportResponse?.data?.summary?.mappingPercentage ?? 0
        )}%` || '0%',
      color: colors.middleGreen.color,
      isButton: true,
      buttonAction: () => {
        dispatch(
          updateListInputItem({
            value: [
              {
                id: 'MAPPED',
                value: 'mapped',
                selected: true,
              },
              {
                id: 'ORDER_CREATED',
                value: 'Order created',
                selected: true,
              },
              {
                id: 'ORDER_SUBMITTED',
                value: 'Order submitted',
                selected: true,
              },
            ],
            key: ListInputItemOptions.adminOrderStatus,
          })
        );

        dispatch(updateAppliedFilters());
      },
    },
    {
      heading: 'Auto Mapping',
      value:
        `${Math.round(
          postMappingReportResponse?.data?.summary?.autoPercentage ?? 0
        )}%` || '0%',
      color: colors.mariGold.color,
      isButton: true,
      buttonAction: () => {
        dispatch(
          updateListInputItem({
            value: [
              {
                id: 'AUTO',
                value: 'auto',
                selected: true,
                icon: '',
                parentId: '',
                eitherOr: false,
              },
            ],
            key: ListInputItemOptions.mappingStatus,
          })
        );

        dispatch(updateAppliedFilters());
      },
    },
    {
      heading: 'Manual Mapping',
      value:
        `${Math.round(
          postMappingReportResponse?.data?.summary?.manualPercentage ?? 0
        )}%` || '0%',
      color: theme.text.primary,
      isButton: true,
      buttonAction: () => {
        dispatch(
          updateListInputItem({
            value: [
              {
                id: 'MANUAL',
                value: 'MANUAL',
                selected: true,
                icon: '',
                parentId: '',
                eitherOr: false,
              },
            ],
            key: ListInputItemOptions.mappingStatus,
          })
        );

        dispatch(updateAppliedFilters());
      },
    },
    // firstCardConfig,
  ];
  const commonPayload = useMemo(() => {
    const status = getSelectedIds(ListInputItemOptions.adminOrderStatus);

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
    return {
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
      mappingStatus: mappingStatusCode?.[0]?.id,
      importSource: adminImportSource?.[0]?.id,
      sellerName: sellerName,
      orderStatus: status || [],
    };
  }, [appliedFilters, pageSize, pageNo]);

  const extraMessage = `${msgStartDate} to ${msgEndDate}`;

  useEffect(() => {
    postMappingReport(commonPayload);
  }, [commonPayload]);

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%', zIndex: -1 }}>
      <div style={{marginRight:8}}>
        <SummaryCardHeader
          heading={'Summary'}
          cards={cards}
          setSelected={setSelected}
          selected={selected}
        />
      </div>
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
            left={['heading', 'newTabs']}
            right={['msg', 'filter', 'calendar', 'pagination', 'other']}
            
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.mappingStatus,
                ListInputItemOptions.adminImportSource,
                ListInputItemOptions.adminOrderStatus,
              ],
              stringInputItemOptions: [StringInputItemOptions.sellerName],
            }}
            middleText ={extraMessage}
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
              startRecord: postMappingReportResponse?.data?.startRecord ?? 0,
              endRecord: postMappingReportResponse?.data?.endRecord ?? 0,
              totalRecords: postMappingReportResponse?.data?.totalRecords ?? 0,
              lastPage:
                (postMappingReportResponse?.data?.totalRecords ?? 0) / pageSize,
            }}
            extraJSXElements={[
              <MappingDonwloadAction
                downLoadOptions={commonPayload}
                dateSelectionRange={dateSelectionRange}
                isDisabled={isEmpty(postMappingReportResponse?.data?.data)}
              />,
            ]}
          />
        </View>
        <AppliedSmartFilterView />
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
  );
};
