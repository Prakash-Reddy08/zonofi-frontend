import React, { useEffect } from 'react';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {
  InviteLoadingScreen,
  OrderSuccessfull,
  Opps,
  CatalogScreen,
  CatalogImageSearchScreen,
  OrderDetailsScreenV2,
  UnauthorizedScreen,
  ProductDetailsScreen,
  ReorderScreen,
  ErrorScreenV2,
  GstScreen,
  EmbeddedSignupScreen,
  SurveyFormScreen,
  GalleryViewScreen,
  PaymentAdvice,
  InvoiceScreen,
} from '../../screens';
import {
  APP_TYPE,
  dispatch,
  getIsTourActive,
  getWorkspaceDefaults,
  updateAppType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { TourController } from '@zonofi/zono-money-tour';
import { i18nService, SupportedCurrency } from '@zonofi/i18n';

export const AppNavigator: React.FC = () => {
  const isTourActive = useAppSelector(getIsTourActive);
  const workspaceDefaults = useAppSelector(getWorkspaceDefaults);

  useEffect(() => {
    if (workspaceDefaults) {
      i18nService.updateConfig({
        currency: workspaceDefaults.currency as SupportedCurrency,
        timezone: workspaceDefaults.timezone,
      });
    }
  }, [workspaceDefaults]);

  useEffect(() => {
    dispatch(updateAppType(APP_TYPE.ZONO_MONEY));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<UnauthorizedScreen />} />
        <Route path={WEBROUTES.ES_SCREEN} element={<EmbeddedSignupScreen />} />
        <Route
          path={WEBROUTES.CUSTOMER_INVITE_LOADING_SCREEN}
          element={<InviteLoadingScreen />}
        >
          <Route path=":inviteId" element={<InviteLoadingScreen />} />
        </Route>
        <Route path={WEBROUTES.GST_SCREEN} element={<GstScreen />} />
        <Route path={WEBROUTES.KYC_SCREEN} element={<GstScreen />} />

        <Route path={WEBROUTES.OPPS} element={<Opps />} />
        {/* <Route path={WEBROUTES.FACEBOOK} element={<FacebookScreen />}>
          <Route path=":id" element={<FacebookScreen />} />
        </Route> */}

        <Route
          path={WEBROUTES.ORDER_SUCCESSFULL}
          element={<OrderSuccessfull />}
        />
        <Route
          path={WEBROUTES.CATALOGUE_IMAGE_SEARCH}
          element={<CatalogImageSearchScreen />}
        />
        <Route
          path={WEBROUTES.PRODUCT_DETAILS}
          element={<ProductDetailsScreen />}
        >
          <Route path=":productId" element={<ProductDetailsScreen />} />
        </Route>
        <Route path={WEBROUTES.ORDER} element={<OrderDetailsScreenV2 />}>
          <Route path=":orderId" element={<OrderDetailsScreenV2 />} />
        </Route>
        <Route path={WEBROUTES.INVOICE} element={<InvoiceScreen />}>
          <Route path=":invoiceId" element={<InvoiceScreen />} />
        </Route>
        <Route path={WEBROUTES.CART} element={<OrderDetailsScreenV2 />} />

        <Route path={WEBROUTES.CAMPAIGN} element={<CatalogScreen />}>
          <Route path=":campaignId" element={<CatalogScreen />} />
        </Route>
        <Route path={WEBROUTES.PRICELIST} element={<CatalogScreen />}>
          <Route path=":pricelistId" element={<CatalogScreen />} />
        </Route>
        <Route path={WEBROUTES.CATALOGUE} element={<CatalogScreen />} />
        <Route path={WEBROUTES.REORDER} element={<ReorderScreen />}>
          <Route path=":orderId" element={<ReorderScreen />} />
        </Route>
        <Route path={WEBROUTES.SURVEY_FORM} element={<SurveyFormScreen />}>
          <Route path=":formId" element={<SurveyFormScreen />} />
        </Route>
        <Route path={WEBROUTES.PAYMENT_ADVICE} element={<PaymentAdvice />}>
          <Route path=":orderId" element={<PaymentAdvice />} />
        </Route>
        <Route path={WEBROUTES.CATALOG_TOOL} element={<GalleryViewScreen />}>
          <Route path=":folderId" element={<GalleryViewScreen />} />
        </Route>

        <Route
          path={WEBROUTES.UNAUTHORIZED_SCREEN}
          element={<UnauthorizedScreen />}
        />
        <Route path={WEBROUTES.ERROR_SCREEN} element={<ErrorScreenV2 />} />
      </Routes>

      {isTourActive && <TourController />}
    </BrowserRouter>
  );
};
