import {
  Attribute,
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useLazyFetchAllAttributesQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useEffect, useState } from 'react';

interface useCustomFieldsDrawerProps {
  displayListDrawer: boolean;
}

export const useCustomFieldsDrawer = ({
  displayListDrawer,
}: useCustomFieldsDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const customFieldsDrawerTableConfig = useAppSelector(
    getConfigByTableKey('customFieldsDrawerTableConfig')
  );
  const columns = useReactTableCell(customFieldsDrawerTableConfig);
  const [attributes, setAttributes] = useState<
    { id: string; displayName: string; type: string }[]
  >([]);

  const [fetchAllAttributesReq, fetchAllAttributesRes] =
    useLazyFetchAllAttributesQuery();

  const apiTypeToFieldTypeMap: Record<string, string> = {
    text: 'Text',
    number: 'Number',
    date: 'Date',
    picklist: 'Dropdown',
    multi_picklist: 'Checkbox',
    time: 'Time',
  };

  useEffect(() => {
    fetchAllAttributesReq({
      params: {
        sellerWorkspaceId: workspaceId,
        workspaceId: workspaceId,
      },
    });
  }, [displayListDrawer]);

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
      console.log('fetchAllAttributesRes: ', fetchAllAttributesRes?.data);
      console.log('attributesRes: ', attributes);
    } else {
      //do something like displaying error message or something
    }
  }, [fetchAllAttributesRes]);

  return {
    columns,
    attributes,
    isLoading: fetchAllAttributesRes?.isFetching,
    length: attributes?.length,
  };
};
