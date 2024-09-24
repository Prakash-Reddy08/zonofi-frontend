import { useReactTableCell } from '@zonofi/seller-utilities';
import { DispatchNoteConfig } from '../config/dispatch-note-config';
import React, { useEffect, useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  DispatchList,
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetDispatchNoteListQuery,
} from '@zonofi/seller-rtk-store';

const useDispatchNote = () => {
  const [selectedId, setSelectedId] = useState('');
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

  useEffect(() => {
    fetchDispatchNoteList({
      workspaceId: workspace.id,
      body: {
        page: pageNo,
        pageSize: pageSize,
        sortBy: sortBy,
        sortDirection: sortDirection,
      },
    });
  }, [pageNo, pageSize, sortBy, sortDirection]);

  useEffect(() => {
    if (dispatchNoteListRes.isSuccess) {
      setDispatchNoteData(dispatchNoteListRes.data.dispatchList);
    }
  }, [dispatchNoteListRes]);

  return {
    selectedId,
    isOpenDeatilsDrawer,
    columns,
    pageNo,
    pageSize,
    dispatchNoteListRes,
    dispatchNoteData,
    getColor,
    setPageNo,
    setPageSize,
    onOpenDrawer,
    setIsOpenDeatilsDrawer,
  };
};

export default useDispatchNote;
