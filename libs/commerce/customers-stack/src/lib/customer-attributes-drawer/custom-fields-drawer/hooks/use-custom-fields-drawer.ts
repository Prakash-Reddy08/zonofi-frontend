import {
  Attribute,
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useLazyDeleteAttributeQuery,
  useLazyFetchAllAttributesQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useState } from 'react';
import { ErrorToast, ToastType } from '../common';

interface useCustomFieldsDrawerProps {
  displayListDrawer: boolean;
  setToastObj: (val: { displayToast: boolean; toastMessage: string }) => void;
}

export const useCustomFieldsDrawer = ({
  displayListDrawer,
  setToastObj,
}: useCustomFieldsDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const customFieldsDrawerTableConfig = useAppSelector(
    getConfigByTableKey('customFieldsDrawerTableConfig')
  );
  const columns = useReactTableCell(customFieldsDrawerTableConfig);
  const [attributes, setAttributes] = useState<
    { id: string; displayName: string; type: string }[]
  >([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [errorToast, setErrorToast] = useState<ErrorToast>({
    toastTitle: '',
    toastMsg: '',
    toastOpen: false,
    toastType: ToastType.ERROR,
  });
  const [deletePopupIndex, setDeletePopupIndex] = useState<number>(-1);

  const [fetchAllAttributesReq, fetchAllAttributesRes] =
    useLazyFetchAllAttributesQuery();
  const [deleteAttributeReq, deleteAttributeRes] =
    useLazyDeleteAttributeQuery();

  const apiTypeToFieldTypeMap: Record<string, string> = {
    text: 'Text',
    number: 'Number',
    date: 'Date',
    picklist: 'Dropdown',
    multi_picklist: 'Checkbox',
    list: 'List',
    time: 'Time',
  };

  const searchCustomField = () => {
    fetchAllAttributesReq({
      params: {
        sellerWorkspaceId: workspaceId,
        ...(searchKey ? { searchKey: searchKey } : {}),
      },
    });
  };

  const handleEnterKeySearch = (
    e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
    value: string
  ) => {
    if (e.key === 'Enter') {
      searchCustomField();
    }
  };

  const deleteAttribute = (id: string) => {
    deleteAttributeReq({
      id: id,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const onDeleteClick = (val: number) => {
    setDeletePopupIndex(val);
  };

  const onCloseDeletePopup = () => {
    setDeletePopupIndex(-1);
  };

  useEffect(() => {
    fetchAllAttributesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [displayListDrawer]);

  useEffect(() => {
    if (deleteAttributeRes?.isSuccess) {
      setToastObj({
        displayToast: true,
        toastMessage: 'Field Deleted Successfully',
      });
      fetchAllAttributesReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    } else if (deleteAttributeRes?.isError) {
      setErrorToast({
        toastTitle: 'Error',
        toastMsg: (deleteAttributeRes?.error as any)?.data?.message?.message,
        toastOpen: true,
        toastType: ToastType.ERROR,
      });
    }
  }, [deleteAttributeRes]);

  useEffect(() => {
    if (fetchAllAttributesRes?.isSuccess && fetchAllAttributesRes?.data) {
      const attributes = fetchAllAttributesRes?.data.map((item: Attribute) => {
        return {
          id: item?.id || '',
          displayName: item?.displayName || '',
          type: apiTypeToFieldTypeMap[item?.dataType] || '',
        };
      });
      setAttributes(attributes);
    } else {
      //do something like displaying error message or something
    }
  }, [fetchAllAttributesRes]);

  return {
    columns,
    searchKey,
    attributes,
    errorToast,
    setSearchKey,
    setErrorToast,
    onDeleteClick,
    deleteAttribute,
    deletePopupIndex,
    onCloseDeletePopup,
    handleEnterKeySearch,
    length: attributes?.length,
    isLoading: fetchAllAttributesRes?.isFetching,
  };
};
