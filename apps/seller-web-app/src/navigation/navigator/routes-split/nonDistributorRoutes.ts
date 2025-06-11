import { ALL_ROUTES } from '@zonofi/shared';
import { lazy } from 'react';

const AppsSubscriptionLayout = lazy(() =>
  import('../../../screens').then((m) => ({
    default: m.AppsSubscriptionLayout,
  }))
);
const CreateHierarchyLayout = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.CreateHierarchyLayout }))
);
const HierarchyListLayout = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.HierarchyListLayout }))
);
const HierarchyGroupLayout = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.HierarchyGroupLayout }))
);
const CreateGroupsLayout = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.CreateGroupsLayout }))
);
const HierarchySegmentationLayout = lazy(() =>
  import('../../../screens').then((m) => ({
    default: m.HierarchySegmentationLayout,
  }))
);
const UploadedBulkFileView = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.UploadedBulkFileView }))
);
const ERPDataSyncPreview = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.ERPDataSyncPreview }))
);
const ERPColumnMapping = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.ERPColumnMapping }))
);
const UploadOrderFlow = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.UploadOrderFlow }))
);
const ErpOrderUploadBatchDetails = lazy(() =>
  import('../../../screens').then((m) => ({
    default: m.ErpOrderUploadBatchDetails,
  }))
);
const ProductsUpload = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.ProductsUpload }))
);
const CustomersUpload = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.CustomersUpload }))
);
const ErpProductsUploadBatchDetails = lazy(() =>
  import('../../../screens').then((m) => ({
    default: m.ErpProductsUploadBatchDetails,
  }))
);
const ErpCustomersUploadBatchDetails = lazy(() =>
  import('../../../screens').then((m) => ({
    default: m.ErpCustomersUploadBatchDetails,
  }))
);
const SurveyScreen = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.SurveyScreen }))
);
const SurveyDetailsScreen = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.SurveyDetailsScreen }))
);
const SurveyCreateScreen = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.SurveyCreateScreen }))
);

const nonDistrubutorRoutes = [
  {
    value: ALL_ROUTES.CONFIGURATIONS.path,
    element: AppsSubscriptionLayout,
    permissions: ALL_ROUTES.CONFIGURATIONS.permissions,
  },
  {
    value: ALL_ROUTES.HIERARCHY_CREATE.path,
    element: CreateHierarchyLayout,
    permissions: ALL_ROUTES.HIERARCHY_CREATE.permissions,
  },
  {
    value: ALL_ROUTES.HIERARCHY_LIST.path,
    element: HierarchyListLayout,
    permissions: ALL_ROUTES.HIERARCHY_LIST.permissions,
  },
  {
    value: ALL_ROUTES.HIERARCHY_GROUP.path,
    element: HierarchyGroupLayout,
    permissions: ALL_ROUTES.HIERARCHY_GROUP.permissions,
  },
  {
    value: ALL_ROUTES.HIERARCHY_GROUP_CREATE.path,
    element: CreateGroupsLayout,
    permissions: ALL_ROUTES.HIERARCHY_GROUP_CREATE.permissions,
  },
  {
    value: ALL_ROUTES.HIERARCHY_SEGMENTATION.path,
    element: HierarchySegmentationLayout,
    permissions: ALL_ROUTES.HIERARCHY_SEGMENTATION.permissions,
  },
  {
    value: ALL_ROUTES.BULK_IMPORT_DETAILS.path,
    element: UploadedBulkFileView,
    permissions: ALL_ROUTES.BULK_IMPORT_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path,
    element: ERPDataSyncPreview,
    permissions: ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.path,
    element: ERPColumnMapping,
    permissions: ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.permissions,
  },
  {
    value: ALL_ROUTES.ORDER_UPLOAD.path,
    element: UploadOrderFlow,
    permissions: ALL_ROUTES.ORDER_UPLOAD.permissions,
  },
  {
    value: ALL_ROUTES.PRODUCTS_UPLOAD.path,
    element: ProductsUpload,
    permissions: ALL_ROUTES.PRODUCTS_UPLOAD.permissions,
  },
  {
    value: ALL_ROUTES.CUSTOMERS_UPLOAD.path,
    element: CustomersUpload,
    permissions: ALL_ROUTES.CUSTOMERS_UPLOAD.permissions,
  },
  {
    value: ALL_ROUTES.ERP_ORDER_UPLOAD_BATCH_DETAILS.path,
    element: ErpOrderUploadBatchDetails,
    permissions: ALL_ROUTES.ERP_ORDER_UPLOAD_BATCH_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.ERP_PRODUCT_UPLOAD_BATCH_DETAILS.path,
    element: ErpProductsUploadBatchDetails,
    permissions: ALL_ROUTES.ERP_PRODUCT_UPLOAD_BATCH_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.ERP_CUSTOMERS_UPLOAD_BATCH_DETAILS.path,
    element: ErpCustomersUploadBatchDetails,
    permissions: ALL_ROUTES.ERP_CUSTOMERS_UPLOAD_BATCH_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.SURVEYS_SCREEN.path,
    element: SurveyScreen,
    permissions: ALL_ROUTES.SURVEYS_SCREEN.permissions,
  },
  {
    value: ALL_ROUTES.SURVEYS_DETAILS_SCREEN.path,
    element: SurveyDetailsScreen,
    permissions: ALL_ROUTES.SURVEYS_DETAILS_SCREEN.permissions,
  },
  {
    value: ALL_ROUTES.SURVEYS_CREATOR_SCREEN.path,
    element: SurveyCreateScreen,
    permissions: ALL_ROUTES.SURVEYS_CREATOR_SCREEN.permissions,
  },
];

export default nonDistrubutorRoutes;
