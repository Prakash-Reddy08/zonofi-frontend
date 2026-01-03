import {
  PoOrderDetailsResponse,
  ProductCardVariant,
  dispatch,
  getExtraDetails,
  updateExtraDetails,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../layout';
import { useState } from 'react';
import {
  FIELD_OPS_ROUTES,
  NetworkStatus,
  OrderDetailsScreenContent,
  ReplaceProductDrawer,
  SelectPriceListDrawer,
  TouchableOpacity,
} from '@zonofi/seller-hub';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ReactComponent as EmptyProduct } from '@zonofi/svg-icons/empty-product.svg';
import { ReactComponent as OtherDetailsIcon } from '@zonofi/svg-icons/reports.svg';
import './daybook-screen-order-details.scss';

interface Tabs {
  title: string;
  icon: React.ReactNode;
}

export const DaybookOrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderNumId = searchParams.get('orderId');

  const [orderData, setOrderData] = useState<PoOrderDetailsResponse>();
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [openReplaceProductDrawer, setOpenReplaceProductDrawer] =
    useState<boolean>(false);
  const [openPricelistDrawer, setOpenPriceListDrawer] =
    useState<boolean>(false);
  const [selectedPricelist, setSelectedPricelist] = useState<{
    pricelistId: string;
    pricelistName: string;
  }>({ pricelistId: undefined, pricelistName: undefined });

  const onCloseReplaceProductDrawer = () => {
    setOpenReplaceProductDrawer?.(false);
  };

  const customerDetails = useAppSelector(getExtraDetails);

  const onSelectPricelist = (pricelistId: string, pricelistName: string) => {
    setSelectedPricelist({ pricelistId, pricelistName });
  };

  const onAddComponentPress = () => {
    dispatch(
      updateExtraDetails({
        customerName: orderData?.customerFirmName ?? 'N/A',
        orderRefCode: orderData?.refOrderNumber ?? 'N/A',
        customerId: orderData?.customerId ?? '',
        variantType: ProductCardVariant.ORDER_ADD,
        poFileId: orderData?.pofileId,
      })
    );
    navigate(`${FIELD_OPS_ROUTES.ADD_PRODUCT}/${orderNumId}`);
  };

  const RightAddComponent = () => (
    <TouchableOpacity
      className="header-right-container"
      onPress={onAddComponentPress}
    >
      <span className="header-right-container-text font-semibold">
        {'+ Add'}
      </span>
    </TouchableOpacity>
  );

  const tabs: Tabs[] = [
    {
      title: 'Items',
      icon: (
        <EmptyProduct
          width={20}
          height={20}
          color={`${selectedTab === 0 ? '#32A7E8' : '#8c8c8c'}`}
        />
      ),
    },
    {
      title: 'Other Details',
      icon: (
        <OtherDetailsIcon
          width={20}
          height={20}
          color={`${selectedTab === 1 ? '#32A7E8' : '#8c8c8c'}`}
        />
      ),
    },
  ];

  const renderTabs = (tabs?: Tabs[]) => (
    <div className="order-details-tabs">
      {tabs?.map((tab, idx) => (
        <div
          className={`order-details-tabs-tab ${
            selectedTab === idx ? 'active' : ''
          }`}
          onClick={() => setSelectedTab(idx)}
          key={idx}
        >
          {tab.icon}
          <span
            className={`order-details-tabs-tab-text font-semibold ${
              selectedTab === idx ? 'active' : ''
            }`}
          >
            {tab.title}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Order Details',
          subtitle: customerDetails?.customerName,
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
            ...(orderData?.orderState === 'Approved' ||
            orderData?.orderState === 'Billed'
              ? []
              : [
                  {
                    icon: <RightAddComponent />,
                    allowCustomStyle: true,
                  },
                ]),
          ],
        }}
        tabs={renderTabs(tabs)}
        disableScroll={true}
      >
        <OrderDetailsScreenContent
          selectedTab={selectedTab}
          setOrderData={setOrderData}
          setOpenReplaceProductDrawer={setOpenReplaceProductDrawer}
          setOpenPricelistDrawer={setOpenPriceListDrawer}
          selectedPricelistName={selectedPricelist?.pricelistName}
        />
      </ScreenWrapper>
      <ReplaceProductDrawer
        open={openReplaceProductDrawer}
        onClose={onCloseReplaceProductDrawer}
      />
      <SelectPriceListDrawer
        isOpen={openPricelistDrawer}
        onClose={() => setOpenPriceListDrawer(false)}
        onSelectPricelist={onSelectPricelist}
        selectedPricelistId={selectedPricelist?.pricelistId}
        selectedPricelistName={selectedPricelist?.pricelistName}
      />
    </>
  );
};
