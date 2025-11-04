import { useLocation, useNavigate } from 'react-router-dom';
import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';
import { BaseLayout } from '../layout';
import './daybook-screen.scss';

import { FIELD_OPS_ROUTES, View } from '@zonofi/seller-hub';
import { InvoiceListScreenContent } from '../invoices-screens';
import {
  AcceptPaymentScreenContent,
  AcceptPaymentsScreen,
} from '../payment-screens';
import { OrderListScreenContent } from '../order-screens';

export const DaybookScreen = () => {
  const navigate = useNavigate();

  const location = useLocation();
  const path = location.pathname;
  console.log('path : ', path);

  const workspace = useAppSelector(getWorkspace);

  const routeTabMap = {
    [FIELD_OPS_ROUTES.ORDERS_LIST]: 'Orders',
    [FIELD_OPS_ROUTES.INVOICES_LIST]: 'Invoices',
    [FIELD_OPS_ROUTES.PAYMENT]: 'Payments',
  } as const;

  const tabs = Object.entries(routeTabMap).map(([key, val]) => ({
    title: val,
    route: key,
  }));

  const selectedTab = tabs.findIndex((t) => t.route === location.pathname);

  const renderTabs = () => (
    <View className="daybook-navigation-tabs font-regular">
      {tabs.map((tab, idx) => (
        <View
          key={tab.route}
          className={`daybook-navigation-tab ${
            selectedTab === idx ? 'active' : ''
          }`}
          onPress={() => navigate(tab.route)}
        >
          {tab.title}
        </View>
      ))}
    </View>
  );

  const renderTabContent = () => {
    console.log('path : ', path);
    switch (path) {
      case FIELD_OPS_ROUTES.ORDERS_LIST:
        return <OrderListScreenContent />;
      case FIELD_OPS_ROUTES.INVOICES_LIST:
        return <InvoiceListScreenContent />;
      case FIELD_OPS_ROUTES.PAYMENT:
        return <AcceptPaymentScreenContent />;
      case FIELD_OPS_ROUTES.CHECKINS:
        return <></>;
      case FIELD_OPS_ROUTES.DISPATCH_NOTES:
        return <></>;
      default:
        return <OrderListScreenContent />;
    }
  };

  return (
    <BaseLayout
      headerProps={{
        title: 'Daybook',
        subtitle: workspace?.user?.firstName || '',
      }}
      screenProps={{
        tabs: renderTabs(),
        disableScroll: true,
      }}
    >
      {renderTabContent()}
    </BaseLayout>
  );
};
