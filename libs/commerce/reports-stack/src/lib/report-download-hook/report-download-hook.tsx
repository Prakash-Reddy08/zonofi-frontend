import React, { useRef, useState } from 'react';
import {
  DateSelectionRange,
  ListInputItemOptions,
  getPrincipalWorkspaceDetails,
  getSelectedFilterIds,
  useAppSelector,
  useDownloadCfaReportsMutation,
  useGetLoggedInUserType,
  useOrderSummaryReportDownloadMutation,
  getAppliedFilters,
} from '@zonofi/seller-rtk-store';
import {
  CFAReportsDateSelectionOptionsArray,
  DateFilter,
} from '@zonofi/shared';
import moment from 'moment';
import { ReportType } from '../../model';

interface IReportDownloadHookProps {
  reportType: ReportType;
  dateSelectionRange: DateSelectionRange;
}
interface ReportDownloadHookReturnInterface {
  popup: boolean;
  setPopup: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenWeekDropDown: () => void;
  onOpenWeekList: (data: SelectedDate) => void;
  getFetchDownloadApi: () => void;
  popupRef: any;
  openWeekList: boolean;
  setOpenWeekList: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDate: SelectedDate;
}

interface SelectedDate {
  label: DateFilter;
  dateTime: {
    startDate: Date;
    endDate: Date;
  };
}

export function useReportDownloadHook(
  props: IReportDownloadHookProps
): ReportDownloadHookReturnInterface {
  const { reportType, dateSelectionRange } = props;
  const [openWeekList, setOpenWeekList] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();
  const sellerWorkspaceId = useAppSelector(
    getPrincipalWorkspaceDetails
  ).sellerId;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);
  const popupRef = useRef() as any;
  const [popup, setPopup] = useState(false);

  const [selectedDate, setSelectedDate] = useState<SelectedDate>(
    CFAReportsDateSelectionOptionsArray?.[3]
  );

  const [downloadCfaReports, downloadCfaReportsResponse] =
    useDownloadCfaReportsMutation();
  const [orderReportDownload, OrderReportDownloadResponse] =
    useOrderSummaryReportDownloadMutation();

  React.useEffect(() => {
    if (downloadCfaReportsResponse?.status === 'fulfilled') {
      const blob = new Blob([downloadCfaReportsResponse?.data], {
        type: 'text/csv',
      });
      const filename = `${
        loggedInUserType === 'principal' ? 'cfa' : 'customer'
      }_sales_order_report_from_${moment(
        dateSelectionRange.dateSelectionRange.startDate
      ).format('DD-MM-YYYY')}_to_${moment(
        dateSelectionRange.dateSelectionRange.endDate
      ).format('DD-MM-YYYY')}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadCfaReportsResponse]);

  React.useEffect(() => {
    if (
      OrderReportDownloadResponse?.data &&
      OrderReportDownloadResponse?.isSuccess
    ) {
      const url = window.URL.createObjectURL(
        new Blob([OrderReportDownloadResponse?.data])
      );
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute(
        'download',
        `order_report_from_${moment(
          dateSelectionRange.dateSelectionRange.startDate
        ).format('DD-MM-YYYY')}_to_${moment(
          dateSelectionRange.dateSelectionRange.endDate
        ).format('DD-MM-YYYY')}.pdf`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [OrderReportDownloadResponse]);

  const getFetchDownloadApi = () => {
    const commomParams = {
      startDate: moment(dateSelectionRange?.dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(dateSelectionRange?.dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
      sellerWorkspaceId,
    };
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        downloadCfaReports({
          ...commomParams,
          ...(loggedInUserType === 'principal'
            ? {
                cfaIds: getSelectedIds(ListInputItemOptions.cfaReports) ?? [],
              }
            : {
                inviteIds:
                  getSelectedIds(ListInputItemOptions.cfaCustomers) ?? [],
              }),
        });
        break;
      case ReportType.ORDER_REPORT:
        orderReportDownload({
          body: {
            ...commomParams,
          },
        });
        break;
      default:
        break;
    }
  };

  React.useEffect(() => {
    if (!(DateFilter.CUSTOM_DATE === selectedDate.label)) {
      dateSelectionRange.setDateSelectionRange(selectedDate.dateTime);
    }
  }, [selectedDate]);

  const onOpenWeekDropDown = () => {
    setOpenWeekList(!openWeekList);
    if (selectedDate.label === DateFilter.CUSTOM_DATE) {
      setSelectedDate(CFAReportsDateSelectionOptionsArray[3]);
    }
  };

  const onOpenWeekList = (data: SelectedDate) => {
    setSelectedDate(data);
    //@ts-ignore
    if (data?.label !== DateFilter.CUSTOM_DATE) {
      popupRef.current?.close();
    }
  };

  return {
    popup,
    setPopup,
    popupRef,
    onOpenWeekDropDown,
    onOpenWeekList,
    getFetchDownloadApi,
    openWeekList,
    setOpenWeekList,
    selectedDate,
  };
}
