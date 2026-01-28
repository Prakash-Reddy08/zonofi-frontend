import { ALL_ROUTES } from '@zonofi/shared';
import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
const SalesMemberDetailsFromReportScreen = lazy(() =>
  import(
    '../../../screens/sales-member-details-from-report-screen/sales-member-details-from-report-screen'
  ).then((m) => ({
    default: m.SalesMemberDetailsFromReportScreen,
  }))
);
// const UploadedBulkFileView = lazy(() =>
//   import('../../../screens/BulkImports/uploadedImportView').then((m) => ({
//     default: m.UploadedBulkFileView,
//   }))
// );
const ERPDataSyncPreview = lazy(() =>
  import('../../../screens/ERPDataSyncPreview/erp-data-sync-preview').then(
    (m) => ({
      default: m.ERPDataSyncPreview,
    })
  )
);
const ERPDataSyncPreviewColumnMapping = lazy(() =>
  import(
    '../../../screens/ERPDataSyncPreviewColumnMapping/erp-data-sync-preview-column-mapping'
  ).then((m) => ({
    default: m.ERPDataSyncPreviewColumnMapping,
  }))
);
const OrdersUpload = lazy(() =>
  import('../../../screens/orders-upload/orders-upload').then((m) => ({
    default: m.OrdersUpload,
  }))
);
const ErpOrderUploadBatchDetails = lazy(() =>
  import(
    '../../../screens/erp-order-upload-batch-details/erp-order-upload-batch-details'
  ).then((m) => ({
    default: m.ErpOrderUploadBatchDetails,
  }))
);
const ProductsUpload = lazy(() =>
  import('../../../screens/products-upload/products-upload').then((m) => ({
    default: m.ProductsUpload,
  }))
);
const CustomersUpload = lazy(() =>
  import('../../../screens/customers-upload/customers-upload').then((m) => ({
    default: m.CustomersUpload,
  }))
);
const CfasUpload = lazy(() =>
  import('../../../screens/cfa-upload/cfa-upload').then((m) => ({
    default: m.CFAUpload,
  }))
);
const DivisionsUpload = lazy(() =>
  import('../../../screens/divisions-upload/divisions-upload').then((m) => ({
    default: m.DivisionsUpload,
  }))
);
const ErpProductsUploadBatchDetails = lazy(() =>
  import(
    '../../../screens/erp-products-upload-batch-details/erp-products-upload-batch-details'
  ).then((m) => ({
    default: m.ErpProductsUploadBatchDetails,
  }))
);
const ErpCustomersUploadBatchDetails = lazy(() =>
  import(
    '../../../screens/erp-customers-upload-batch-details/erp-customers-upload-batch-details'
  ).then((m) => ({
    default: m.ErpCustomersUploadBatchDetails,
  }))
);
const SurveyScreen = lazy(() =>
  import('../../../screens/survey-screen/survey-screen').then((m) => ({
    default: m.SurveyScreen,
  }))
);
const SurveyDetailsScreen = lazy(() =>
  import('../../../screens/survey-details-screen/survey-details-screen').then(
    (m) => ({
      default: m.SurveyDetailsScreen,
    })
  )
);
const SurveyCreateScreen = lazy(() =>
  import('../../../screens/survey-creator-screen/survey-creator-screen').then(
    (m) => ({
      default: m.SurveyCreateScreen,
    })
  )
);
const BeatUpload = lazy(() =>
  import('../../../screens/beat-upload/beat-upload').then((m) => ({
    default: m.BeatUpload,
  }))
);
const CampaignJTBDCreation = lazy(() =>
  import(
    '../../../screens/campaign-jtbd-creation/campaign-jtbd-creation/campaign-jtbd-creation'
  ).then((m) => ({
    default: m.CampaignJTBDCreation,
  }))
);

export const nonDistrubutorRoutes = [
  // {
  //   value: ALL_ROUTES.BULK_IMPORT_DETAILS.path,
  //   element: <UploadedBulkFileView />,
  //   permissions: ALL_ROUTES.BULK_IMPORT_DETAILS.permissions,
  // },
  {
    path: ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path,
    element: <ERPDataSyncPreview />,
    permissions: ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.permissions,
  },
  {
    path: ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.path,
    element: <ERPDataSyncPreviewColumnMapping />,
    permissions: ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.permissions,
  },
  {
    path: ALL_ROUTES.ORDER_UPLOAD.path,
    element: <OrdersUpload />,
    permissions: ALL_ROUTES.ORDER_UPLOAD.permissions,
  },
  {
    path: ALL_ROUTES.PRODUCTS_UPLOAD.path,
    element: <ProductsUpload />,
    permissions: ALL_ROUTES.PRODUCTS_UPLOAD.permissions,
  },
  {
    path: ALL_ROUTES.CFA_UPLOAD.path,
    element: <CfasUpload />,
    permissions: ALL_ROUTES.CFA_UPLOAD.permissions,
  },
  {
    path: ALL_ROUTES.DIVISION_UPLOAD.path,
    element: <DivisionsUpload />,
    permissions: ALL_ROUTES.DIVISION_UPLOAD.permissions,
  },
  {
    path: ALL_ROUTES.CUSTOMERS_UPLOAD.path,
    element: <CustomersUpload />,
    permissions: ALL_ROUTES.CUSTOMERS_UPLOAD.permissions,
  },
  {
    path: ALL_ROUTES.ERP_ORDER_UPLOAD_BATCH_DETAILS.path,
    element: <ErpOrderUploadBatchDetails />,
    permissions: ALL_ROUTES.ERP_ORDER_UPLOAD_BATCH_DETAILS.permissions,
  },
  {
    path: ALL_ROUTES.ERP_PRODUCT_UPLOAD_BATCH_DETAILS.path,
    element: <ErpProductsUploadBatchDetails />,
    permissions: ALL_ROUTES.ERP_PRODUCT_UPLOAD_BATCH_DETAILS.permissions,
  },
  {
    path: ALL_ROUTES.ERP_CUSTOMERS_UPLOAD_BATCH_DETAILS.path,
    element: <ErpCustomersUploadBatchDetails />,
    permissions: ALL_ROUTES.ERP_CUSTOMERS_UPLOAD_BATCH_DETAILS.permissions,
  },
  {
    path: ALL_ROUTES.SURVEYS_SCREEN.path,
    element: <SurveyScreen />,
    permissions: ALL_ROUTES.SURVEYS_SCREEN.permissions,
  },
  {
    path: ALL_ROUTES.SURVEYS_DETAILS_SCREEN.path,
    element: <SurveyDetailsScreen />,
    permissions: ALL_ROUTES.SURVEYS_DETAILS_SCREEN.permissions,
  },
  {
    path: ALL_ROUTES.SURVEYS_CREATOR_SCREEN.path,
    element: <SurveyCreateScreen />,
    permissions: ALL_ROUTES.SURVEYS_CREATOR_SCREEN.permissions,
  },
  {
    path: ALL_ROUTES.SALES_TEAM_ACTIVITY_MEMBER_DETAILS.path,
    element: <SalesMemberDetailsFromReportScreen />,
    permissions: ALL_ROUTES.SALES_TEAM_ACTIVITY_MEMBER_DETAILS.permissions,
  },
  {
    path: ALL_ROUTES.BEAT_UPLOAD_SCREEN.path,
    element: <BeatUpload />,
    permissions: ALL_ROUTES.BEAT_UPLOAD_SCREEN.permissions,
  },
  {
    path: ALL_ROUTES.CAMPAIGN_JTBD_CREATION.path,
    element: <CampaignJTBDCreation />,
    permissions: ALL_ROUTES.CAMPAIGN_JTBD_CREATION.permissions,
  },
];
