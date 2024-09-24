import { useReactTableCell } from '@zonofi/seller-utilities';
import { DispatchNoteConfig } from '../config/dispatch-note-config';
import { useEffect, useState } from 'react';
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
  const [dispatchNoteData, setDispatchNoteData] = useState<DispatchList[]>([]);
  const [fetchDispatchNoteList, dispatchNoteListRes] =
    useLazyGetDispatchNoteListQuery();
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const [pageSize, setPageSize] = useState(pagination);
  const searchKey = useAppSelector(getSearchKey);

  const columns = useReactTableCell(
    DispatchNoteConfig,
    () => {},
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    ''
  );
  const onOpenDrawer = (id: string) => {
    setIsOpenDeatilsDrawer(true);
    setSelectedId(id);
  };
  const getColumnData = () => {
    return dispatchNoteData.map((item) => ({
      awbLrDocketNo: {
        title: item.dispatchDocNumber,
        isHyperLink: true,
        navigate: () => {
          onOpenDrawer(item.id);
        },
      },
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
      setDispatchNoteData(dispatchNoteListRes.data.dispatchList);
    }
  }, [dispatchNoteListRes]);

  return {
    selectedId,
    isOpenDeatilsDrawer,
    columns,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    getColumnData,
    setIsOpenDeatilsDrawer,
  };
};

export default useDispatchNote;
