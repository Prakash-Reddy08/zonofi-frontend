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
  const [priceLevel, setPriceLevel] = useState('');
  const [updateErpSyncSettings, updateErpSyncSettingsResponse] =
    useUpdateErpSyncSettingsMutation();
  const [getErpSyncSettings, erpSyncSettingsResponse] =
    useLazyGetErpSyncSettingsQuery();
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  useEffect(() => {
    if (updateErpSyncSettingsResponse?.isSuccess) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: `Price Level Updated Successfully`,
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
    }
  }, [erpSyncSettingsResponse]);

  const workspaceId = useAppSelector(getWorkspaceId);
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
  return {
    priceLevel,
    setPriceLevel,
    updateConfig,
    isSaveDisabled,
    toastMsg,
    setToastMsg,
  };
};
