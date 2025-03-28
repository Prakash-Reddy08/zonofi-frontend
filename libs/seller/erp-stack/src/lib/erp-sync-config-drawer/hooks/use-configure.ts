import {
  getWorkspaceId,
  useAppSelector,
  useUpdateErpSyncSettingsMutation,
  useLazyGetErpSyncSettingsQuery,
} from '@zonofi/seller-rtk-store';
import { ToastType, TostMsg } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';

export const useConfigure = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [priceLevel, setPriceLevel] = useState('');
  const [productCategory, setProductCategory] = useState<string>('false');
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const [updateErpSyncSettings, updateErpSyncSettingsResponse] =
    useUpdateErpSyncSettingsMutation();
  const [getErpSyncSettings, erpSyncSettingsResponse] =
    useLazyGetErpSyncSettingsQuery();

  const updateConfig = () => {
    if (!_.isEmpty(priceLevel)) {
      updateErpSyncSettings({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          priceLevel: priceLevel,
        },
      });
    }
  };

  const isSaveDisabled = _.isEmpty(priceLevel);

  const onUpdateProductCategory = () => {
    updateErpSyncSettings({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        includeProductCategories: Boolean(productCategory),
      },
    });
  };

  useEffect(() => {
    if (updateErpSyncSettingsResponse?.isSuccess) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: `Settings Updated Successfully`,
        title: ToastType.SUCCESS,
      });
    } else if (updateErpSyncSettingsResponse?.isError) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Somthing Went Wrong',
        title: ToastType.ERROR,
      });
    }
  }, [updateErpSyncSettingsResponse]);

  useEffect(() => {
    getErpSyncSettings({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);

  useEffect(() => {
    if (erpSyncSettingsResponse?.isSuccess) {
      setPriceLevel(erpSyncSettingsResponse?.data?.priceLevel);
      setProductCategory(
        String(erpSyncSettingsResponse?.data?.includeProductCategories)
      );
    }
  }, [erpSyncSettingsResponse]);

  console.log('productCategory: ', productCategory);

  return {
    priceLevel,
    setPriceLevel,
    updateConfig,
    isSaveDisabled,
    toastMsg,
    setToastMsg,
    productCategory,
    setProductCategory,
    onUpdateProductCategory,
  };
};
