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
  const [excludedProductCategories, setExcludedProductCategories] =
    useState<string>('');
  const [productCategory, setProductCategory] = useState<string>('false');
  const [orderOutbound, setOrderOutbound] = useState({
    accepted: false,
    submitted: false,
  });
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

  const onUpdateProductCategory = () => {
    updateErpSyncSettings({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        ...(!_.isEmpty(priceLevel) ? { priceLevel: priceLevel } : {}),
        ...(!_.isEmpty(excludedProductCategories)
          ? { excludedProductCategories }
          : {}),
        includeProductCategories: productCategory === 'true' ? true : false,
        orderStatus: {
          SubmittedByCustomer: orderOutbound.submitted,
          Approved: orderOutbound.accepted,
        },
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
      setExcludedProductCategories(
        erpSyncSettingsResponse?.data?.excludedProductCategories
      );
      setProductCategory(
        String(erpSyncSettingsResponse?.data?.includeProductCategories)
      );
      setOrderOutbound({
        accepted: erpSyncSettingsResponse?.data?.orderStatus?.Approved ?? false,
        submitted:
          erpSyncSettingsResponse?.data?.orderStatus?.SubmittedByCustomer ??
          false,
      });
    }
  }, [erpSyncSettingsResponse]);

  console.log('productCategory: ', productCategory);

  return {
    priceLevel,
    setPriceLevel,
    toastMsg,
    setToastMsg,
    productCategory,
    setProductCategory,
    onUpdateProductCategory,
    orderOutbound,
    setOrderOutbound,
    excludedProductCategories,
    setExcludedProductCategories,
    updateErpSyncSettingsResponse,
  };
};
