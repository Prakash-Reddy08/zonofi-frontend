import { useReactTableCell } from '@zonofi/seller-utilities';
import { DispatchNoteConfig } from '../config/dispatch-note-config';
import React, { useCallback, useEffect, useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  DispatchList,
  getAppliedFilters,
  getPaginationKey,
  getSearchKey,
  getSelectedFilterIds,
  getSelectedFilterValues,
  getWorkspace,
  ListInputItemOptions,
  useAppSelector,
  useLazyGetDispatchNoteListQuery,
  useLazyGetDocumentsQuery,
} from '@zonofi/seller-rtk-store';
import { debounce, isEmpty } from 'lodash';
import moment from 'moment';

const useDispatchNote = () => {
  const [selectedId, setSelectedId] = useState('');
  const [openCalender, setOpenCalender] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [isOpenDeatilsDrawer, setIsOpenDeatilsDrawer] = useState(false);
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const [pageNo, setPageNo] = useState(1);
  const [sortBy, setSortBy] = useState('');
  const [dispatchNoteData, setDispatchNoteData] = useState<DispatchList[]>([]);
  const [fetchDispatchNoteList, dispatchNoteListRes] =
    useLazyGetDispatchNoteListQuery();
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const [pageSize, setPageSize] = useState(pagination);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const getSelectedFilterValue = (key) =>
    getSelectedFilterValues(appliedFilters, key);
  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];
  const [getDocuments, getDocumentsRes] = useLazyGetDocumentsQuery();

  const columns = useReactTableCell(
    DispatchNoteConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    ''
  );
  const onOpenDrawer = (id: string) => {
    setIsOpenDeatilsDrawer(true);
    setSelectedId(id);
  };

  const getColor = (status: string) => {
    if (status === 'DELIVERED') {
      return {
        bgColor: '#64e6ba1a',
        fontColor: '#00c17f',
      };
    }

    return { bgColor: '#4481b41a', fontColor: '#4481b4' };
  };

  const getDispatchList = () => {
    fetchDispatchNoteList({
      workspaceId: workspace.id,
      body: {
        page: pageNo,
        pageSize: pageSize,
        sortBy: sortBy,
        customerId: getSelectedIds(ListInputItemOptions.customers),
        status:
          getSelectedFilterValue(ListInputItemOptions.dispatchStatus)[0] ?? '',
        sortDirection: sortDirection,
        startDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.startDate).format('YYYY-MM-DD')
          : '',
        endDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.endDate).format('YYYY-MM-DD')
          : '',
      },
    });
  };

  const startFileDownload = async (fileUrl: string, fileName: string) => {
    try {
      const response = await fetch(fileUrl);

      const blob = await response.blob();

      const downloadUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = downloadUrl;

      link.download = fileName;

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Error downloading file:', error);
    }
  };

  const getDispatchDocuments = (docType: string, id: string) => {
    getDocuments({
      workspaceId: workspace.id,
      documentType: docType,
      entityId: id,
    });
  };

  useEffect(() => {
    getDispatchList();
  }, [pageNo, pageSize, sortBy, sortDirection, appliedFilters]);

  useEffect(() => {
    if (dispatchNoteListRes.isSuccess) {
      setDispatchNoteData(dispatchNoteListRes.data.dispatchList);
    }
  }, [dispatchNoteListRes]);

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      fetchDispatchNoteList({
        workspaceId: workspace.id,
        body: {
          searchKey: searchKey,
        },
      });
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }

    if (searchKey?.length === 0) {
      getDispatchList();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  useEffect(() => {
    if (!getDocumentsRes.isFetching && getDocumentsRes.isSuccess) {
      const { url, subType } = getDocumentsRes.data[0];
      startFileDownload(url, decodeURIComponent(subType).split(' ').join('-'));
    }
  }, [getDocumentsRes]);

  return {
    searchKey,
    selectedId,
    isOpenDeatilsDrawer,
    columns,
    pageNo,
    pageSize,
    dispatchNoteListRes,
    dispatchNoteData,
    workspace,
    openCalender,
    dateSelectionRange,
    setDateSelectionRange,
    setOpenCalender,
    getColor,
    setPageNo,
    setPageSize,
    onOpenDrawer,
    setIsOpenDeatilsDrawer,
    fetchDispatchNoteList,
    getDispatchDocuments,
  };
};

export default useDispatchNote;
