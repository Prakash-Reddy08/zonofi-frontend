import { useReactTableCell } from '@zonofi/seller-utilities';
import { DispatchNoteConfig } from '../config/dispatch-note-config';
import { useEffect, useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  dispatch,
  DispatchList,
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  updateChatActionDrawer,
  useAppSelector,
  useLazyGetDispatchNoteListQuery,
} from '@zonofi/seller-rtk-store';
import { ChatActionType } from '@zonofi/common';

const useDispatchNote = () => {
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const [pageNo, setPageNo] = useState(1);
  const [dispatchNoteData, setDispatchNoteData] = useState<DispatchList[]>([]);
  const [fetchDispatchNoteList, dispatchNoteListRes] =
    useLazyGetDispatchNoteListQuery();
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const [pageSize, setPageSize] = useState(pagination);
  const searchKey = useAppSelector(getSearchKey);
  const checkboxData = {
    checkboxIcon: true
      ? true
        ? SHARED_SVGS.CheckBoxBlueSVG
        : SHARED_SVGS.Neutral
      : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {},
  };
  const columns = useReactTableCell(
    DispatchNoteConfig,
    () => {},
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    '',
    checkboxData
  );

  const actionPress = (type: ChatActionType) => {
    dispatch(
      updateChatActionDrawer({
        open: true,
        type,
      })
    );
  };

  const getColumnData = () => {
    return dispatchNoteData.map((item) => ({
      awbLrDocketNo: item.dispatchDocNumber,
      date: item.dispatchDate,
      transporter: item.transporterName,
      status: item.status,
      phone: item.driverPhone,
      customer: 'N/A',
      deliveryDate: item.deliveryDate,
      boxsWeight: `${item.numOfBoxes} ${item.totalWeightINKg}`,
    }));
  };

  useEffect(() => {
    fetchDispatchNoteList({
      workspaceId: workspace.id,
    });
  }, []);

  useEffect(() => {
    if (dispatchNoteListRes.isSuccess) {
      console.log(dispatchNoteListRes.data.dispatchList);
      setDispatchNoteData(dispatchNoteListRes.data.dispatchList);
    }
  }, [dispatchNoteListRes]);

  return {
    columns,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    actionPress,
    getColumnData,
  };
};

export default useDispatchNote;
