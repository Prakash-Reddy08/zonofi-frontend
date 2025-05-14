import { ALL_ROUTES } from '@zonofi/shared';
import {
  AppsSubscriptionLayout,
  CreateHierarchyLayout,
  HierarchyListLayout,
  HierarchyGroupLayout,
  CreateGroupsLayout,
  HierarchySegmentationLayout,
  UploadedBulkFileView,
  ERPDataSyncPreview,
  ERPColumnMapping,
  UploadOrderFlow,
  ErpOrderUploadBatchDetails,
  ProductsUpload,
  CustomersUpload,
  ErpProductsUploadBatchDetails,
  ErpCustomersUploadBatchDetails,
  SurveyScreen,
  SurveyDetailsScreen,
  SurveyCreateScreen,
} from '../../../screens';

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
