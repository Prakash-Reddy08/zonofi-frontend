import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import { useLocation, useNavigate } from 'react-router-dom';

export interface NavigateFunctions {
  navigateToOrders: () => void;
  navigateToUploadOrderFromCreateOrderDropdown: () => void;
  navigateToManualOrderFromCreateOrderDropdown: () => void;
  navigateToCustomersManualOrder: () => void;
  navigateToCustomersUploadOrder: () => void;
  navigateToCreateManualReturn: () => void;
  navigateToCustomerCreateManualReturn: () => void;
  navigateToTrackPO: () => void;
  navigateToCreateUploadReturn: () => void;
  navigateToCustomerCreateUploadReturn: () => void;
  navigateToUploadCustomers: () => void;
  navigateToBeatPlans: () => void;
  navigateToSegments: () => void;
  navigateToSalesTeam: () => void;
  navigateToCustomers: () => void;
  navigateToGroupSegments: () => void;
  navigateToSegmentDetails: () => void;
  navigateToCreateSegment: () => void;
  navigateToSyncCustomers: () => void;
  navigateToUploadProducts: () => void;
  navigateToUploadProductsHistory: () => void;
  navigateToUploadCustomersHistory: () => void;
  navigateToUploadDivisions: () => void;
  navigateToUploadHeadDivisions: () => void;
  navigateToUploadSchemes: () => void;
  navigateToUploadCfa: () => void;
  navigateToUploadLedgers: () => void;
}

export const useNavigationService = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getPrincipalWorkspaceDetails
  ).spaceName;
  const userType = useGetLoggedInUserType();
  const navigateFunctions: NavigateFunctions = {
    navigateToOrders: () => {
      if (userType === 'distributor') {
        return navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method(selectedPrincipalName)
        );
      } else if (userType === 'cfa') {
        return navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST);
      } else {
        return navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST);
      }
    },

    navigateToTrackPO: () => {
      if (userType === 'distributor') {
        return navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.TRACK_PO_LIST.method(
            selectedPrincipalName
          )
        );
      } else {
        return navigate(PRINCIPAL_COMMERCE_APP_ROUTES.TRACK_PO_LIST);
      }
    },
    navigateToUploadOrderFromCreateOrderDropdown: () => {
      return navigate(ALL_ROUTES.ORDER_UPLOAD.path);
    },
    navigateToManualOrderFromCreateOrderDropdown: () => {
      if (userType === 'distributor') {
        return navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.method(
            selectedPrincipalName
          )
        );
      } else {
        return navigate(CFA_COMMERCE_APP_ROUTES.MANUAL_ORDER_SELECT_CUSTOMER, {
          state: { parentPath: location.pathname },
        });
      }
    },
    navigateToCustomersManualOrder: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_MANUAL_ORDER);
    },
    navigateToCustomersUploadOrder: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_ORDER);
    },
    navigateToUploadCustomers: () => {
      navigate(ALL_ROUTES.CUSTOMERS_UPLOAD.path);
    },
    navigateToBeatPlans: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_PLANS);
    },
    navigateToSalesTeam: () => {
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES?.FIELD_OPS_SALES_TEAM);
    },
    navigateToSyncCustomers: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.SYNC_CUSTOMERS);
    },
    navigateToCustomers: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
    },
    navigateToSegmentDetails: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.SEGMENT_VIEW_DETAILS);
    },
    navigateToCreateSegment: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.SEGMENT_CREATE);
    },
    navigateToSegments: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.SEGMENTS_LIST);
    },
    navigateToUploadProducts: () => {
      navigate(ALL_ROUTES.PRODUCTS_UPLOAD.path);
    },
    navigateToGroupSegments: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.GROUP_SEGMENTS);
    },

    navigateToUploadProductsHistory: () => {
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_UPLOAD_HISTORY);
    },
    navigateToUploadCustomersHistory: () => {
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_HISTORY);
    },
    navigateToUploadDivisions: () => {
      navigate(ALL_ROUTES.DIVISION_UPLOAD.path);
    },

    navigateToUploadHeadDivisions: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.HEAD_DIVISIONS_BULK_FILE_UPLOAD);
    },

    navigateToUploadSchemes: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.SCHEMES_BULK_FILE_UPLOAD);
    },

    navigateToUploadLedgers: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.LEDGER_BULK_FILE_UPLOAD);
    },

    navigateToUploadCfa: () => {
      navigate(ALL_ROUTES.CFA_UPLOAD.path);
    },

    navigateToCreateManualReturn: () => {
      if (userType === 'distributor') {
        return navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_RETURN.method(
            selectedPrincipalName
          )
        );
      } else if (userType === 'cfa') {
        return navigate(CFA_COMMERCE_APP_ROUTES.MANUAL_RETURN_SELECT_CUSTOMER, {
          state: { parentPath: location.pathname },
        });
      }
    },
    navigateToCustomerCreateManualReturn: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.MANUAL_RETURN);
    },
    navigateToCreateUploadReturn: () => {
      if (userType === 'distributor') {
        return navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_RETURN.method(
            selectedPrincipalName
          )
        );
      } else if (userType === 'cfa') {
        return navigate(CFA_COMMERCE_APP_ROUTES.UPLOAD_RETURN_SELECT_CUSTOMER, {
          state: { parentPath: location.pathname },
        });
      }
    },
    navigateToCustomerCreateUploadReturn: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.UPLOAD_RETURN);
    },
  };

  return navigateFunctions;
};
