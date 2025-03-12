import {
  TallyAPIProductsCustomers,
  TallyAPIVouchers,
} from '@zonofi/sync-components';
import {
  getSelectedErpType,
  getSettingsPreference,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  getWorkspaces,
  useAppSelector,
  useErpFileUploadMutation,
} from '@zonofi/sync-store';
import { isNull } from 'lodash';
import { useEffect } from 'react';
import { toast } from 'react-toastify';

export const useApp = () => {
  const config = useAppSelector(getSettingsPreference);
  const workspaceId = useAppSelector(getWorkspaceId);
  const erpSystemCode = useAppSelector(getSelectedErpType);

  const userData = useAppSelector(getUserData);
  const SellerworkspaceId = userData.workspaceId;
  const workspace = useAppSelector(getWorkspaces);
  const companyCode = useAppSelector(getWorkspace)?.code;
  console.log("companycodeusrapp",companyCode);
  console.log('companyCode',companyCode);
  console.log('erpSystemCode',erpSystemCode);
  console.log("useappworkspace",workspace);

  const [erpFileUploadAPI, reserpFileUploadAPI] = useErpFileUploadMutation();

  const SyncData = async () => {
    try {
      const combinedXmlDataProductsCustomers = await TallyAPIProductsCustomers({
        workspaceId,
        config,
      });

      if (!isNull(combinedXmlDataProductsCustomers)) {
        const blob1 = new Blob([combinedXmlDataProductsCustomers], {
          type: 'application/xml',
        });
        const formData1 = new FormData();
        formData1.append('files', blob1, 'tally.xml');
        // toast.info('Initiated uploading Products & Customers');
        await erpFileUploadAPI({
          params: {
            syncType: 'Automatic',
            erpSystemCode,
            companyCode: companyCode,
          },
          workspaceId: SellerworkspaceId,
          body: formData1,
        })
          ?.unwrap()
          ?.then((res) => {
            console.log('product-customer upload file response: ', res);

            // toast.success('Successfully synced Products & Customers');

            // @ts-ignore
            window.electron.setAlterId1({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId2({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId3({ workspaceId: workspaceId });
          });
      }

      const uploadVoucherDataCallback = async (data) => {
        const blob2 = new Blob([data], {
          type: 'application/xml',
        });
        const formData2 = new FormData();
        formData2.append('files', blob2, 'tally.xml');
        toast.info('Initiated uploading Invoices');
        await erpFileUploadAPI({
          params: {
            syncType: 'Automatic',
            erpSystemCode,
            companyCode: companyCode,
          },
          workspaceId: SellerworkspaceId,
          body: formData2,
        })
          ?.unwrap()
          ?.then((res) => {
            console.log('voucher upload file response: ', res);
            // toast.success('Successfully synced Invoices');

            // @ts-ignore
            window.electron.setAlterId1({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId2({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId3({ workspaceId: workspaceId });
          });
      };

      const combinedXmlDataVouchers = await TallyAPIVouchers({
        workspaceId,
        config,
        uploadVoucherDataCallback,
      });

      if (!isNull(combinedXmlDataVouchers)) {
        uploadVoucherDataCallback(combinedXmlDataVouchers);
      }
    } catch (error) {
      console.error('Error in API calls or combining XML data: ', error);
    }
  };

  // useEffect(() => {
  //   // @ts-ignore
  //   if (window.electron) {
  //     console.log('window.electron is available');
  //     console.log('electron called ', Math.random());
  //     // @ts-ignore
  //     window.electron.onSyncData(SyncData);
  //   } else {
  //     console.error('window.electron is not available!');
  //   }
  //   return () => {
  //     // @ts-ignore
  //     if (window.electron) {
  //       // @ts-ignore
  //       window.electron.removeSyncDataListener(SyncData);
  //     }
  //   };
  // }, []);

  return {};
};
