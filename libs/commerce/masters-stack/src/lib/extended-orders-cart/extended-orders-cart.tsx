import {
  dispatch,
  getCartModalState,
  toggleCartModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import CartSummary from '../cart-summary/cart-summary';
import CartAccordian from '../cart-accordian/cart-accordian';
import moment from 'moment';
import _ from 'lodash';
import CartFilters from '../cart-filters/cart-filters';
import CartTabs from '../cart-tabs/cart-tabs';
import { Modal } from 'react-bootstrap';
import CartHeader from '../cart-header/cart-header';

/* eslint-disable-next-line */
export interface ExtendedOrdersCartProps {}

export interface CartOrder {
  title: string;
  createdDate: string;
  orderType: string;
  skuCount?: number;
  totalAmount?: number;
  orderlines?: Orderline[];
  totalProducts?: number;
  mappedProducts?: number;
  ticketCreated?: boolean;
  templateFound?: boolean;
}

export interface Orderline {
  skuCode: string;
  product: Product;
  division: string;
  price: number;
  tax: number;
  taxPercent: number;
  moq: number;
  orderedQty: number;
  cfa: string;
}

export interface Product {
  name: string;
  promotion?: Promotion;
  collection?: string;
  mapped?: boolean;
  isSpecial?: boolean;
}

export interface Promotion {
  offer?: number;
  freeProduct?: number;
}

export const cartOrdersData: CartOrder[] = [
  {
    title: 'Manual Order',
    createdDate: moment().toISOString(),
    orderType: 'manual',
    skuCount: 142,
    totalAmount: 42459,
    orderlines: [
      {
        skuCode: 'TNQ9Y6M2NK',
        product: {
          name: 'Syringes',
          promotion: { offer: 10 },
          collection: 'New',
        },
        division: 'Medicine',
        price: 5634,
        tax: 230,
        taxPercent: 18,
        moq: 50,
        orderedQty: 50,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'WHW2WE6HD8',
        product: {
          name: 'Sun Screen Lotion SPF 50',
          promotion: { offer: 10 },
        },
        division: 'Skin Care',
        price: 6230,
        tax: 147,
        taxPercent: 12,
        moq: 11,
        orderedQty: 11,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'C0ZNNKH0DO',
        product: {
          name: 'Johnson Baby Oil',
        },
        division: 'Surgical',
        price: 6230,
        tax: 230,
        taxPercent: 18,
        moq: 29,
        orderedQty: 29,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: '0HURVS0J0J',
        product: {
          name: 'Ensure Diabetes Care Vanilla …',
          promotion: { freeProduct: 10 },
          collection: 'New',
        },
        division: 'Covid',
        price: 9220,
        tax: 613,
        taxPercent: 18,
        moq: 36,
        orderedQty: 36,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'YU8QM9HR4S',
        product: {
          name: 'Pure Whey Protein Powder',
        },
        division: 'Mom & Baby',
        price: 6230,
        tax: 759,
        taxPercent: 18,
        moq: 16,
        orderedQty: 16,
        cfa: 'Harman Agrawal',
      },
    ],
  },
  {
    title: 'PO #XJTDSZTPD3P5VHO3',
    createdDate: moment().toISOString(),
    orderType: 'upload',
    skuCount: 9,
    totalAmount: 832,
    totalProducts: 9,
    mappedProducts: 8,
    orderlines: [
      {
        skuCode: 'TNQ9Y6M2NK',
        product: {
          name: 'Syringes',
          promotion: { offer: 10 },
          collection: 'New',
        },
        division: 'Medicine',
        price: 5634,
        tax: 230,
        taxPercent: 18,
        moq: 50,
        orderedQty: 50,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'WHW2WE6HD8',
        product: {
          name: 'Sun Screen Lotion SPF 50',
          promotion: { offer: 10 },
        },
        division: 'Skin Care',
        price: 6230,
        tax: 147,
        taxPercent: 12,
        moq: 11,
        orderedQty: 11,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'C0ZNNKH0DO',
        product: {
          name: 'Johnson Baby Oil',
        },
        division: 'Surgical',
        price: 6230,
        tax: 230,
        taxPercent: 18,
        moq: 29,
        orderedQty: 29,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: '0HURVS0J0J',
        product: {
          name: 'Ensure Diabetes Care Vanilla …',
          promotion: { freeProduct: 10 },
          collection: 'New',
        },
        division: 'Covid',
        price: 9220,
        tax: 613,
        taxPercent: 18,
        moq: 36,
        orderedQty: 36,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'YU8QM9HR4S',
        product: {
          name: 'Pure Whey Protein Powder',
        },
        division: 'Mom & Baby',
        price: 6230,
        tax: 759,
        taxPercent: 18,
        moq: 16,
        orderedQty: 16,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'TNQ9Y6M2NK',
        product: {
          name: 'Syringes',
          promotion: { offer: 10 },
          collection: 'New',
        },
        division: 'Medicine',
        price: 5634,
        tax: 230,
        taxPercent: 18,
        moq: 50,
        orderedQty: 50,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'WHW2WE6HD8',
        product: {
          name: 'Sun Screen Lotion SPF 50',
          promotion: { offer: 10 },
        },
        division: 'Skin Care',
        price: 6230,
        tax: 147,
        taxPercent: 12,
        moq: 11,
        orderedQty: 11,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'C0ZNNKH0DO',
        product: {
          name: 'Johnson Baby Oil',
        },
        division: 'Surgical',
        price: 6230,
        tax: 230,
        taxPercent: 18,
        moq: 29,
        orderedQty: 29,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: '0HURVS0J0J',
        product: {
          name: 'Ensure Diabetes Care Vanilla …',
          promotion: { freeProduct: 10 },
          collection: 'New',
        },
        division: 'Covid',
        price: 9220,
        tax: 613,
        taxPercent: 18,
        moq: 36,
        orderedQty: 36,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'YU8QM9HR4S',
        product: {
          name: 'Pure Whey Protein Powder',
        },
        division: 'Mom & Baby',
        price: 6230,
        tax: 759,
        taxPercent: 18,
        moq: 16,
        orderedQty: 16,
        cfa: 'Harman Agrawal',
      },
    ],
  },
  {
    title: 'PO #38D8F4238D8F4249',
    createdDate: moment().toISOString(),
    orderType: 'upload',
    skuCount: 50,
    totalAmount: 7538,
    totalProducts: 50,
    mappedProducts: 48,
    ticketCreated: true,
    orderlines: [
      {
        skuCode: 'TNQ9Y6M2NK',
        product: {
          name: 'Syringes',
          promotion: { offer: 10 },
          collection: 'New',
        },
        division: 'Medicine',
        price: 5634,
        tax: 230,
        taxPercent: 18,
        moq: 50,
        orderedQty: 50,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'WHW2WE6HD8',
        product: {
          name: 'Sun Screen Lotion SPF 50',
          promotion: { offer: 10 },
        },
        division: 'Skin Care',
        price: 6230,
        tax: 147,
        taxPercent: 12,
        moq: 11,
        orderedQty: 11,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'C0ZNNKH0DO',
        product: {
          name: 'Johnson Baby Oil',
        },
        division: 'Surgical',
        price: 6230,
        tax: 230,
        taxPercent: 18,
        moq: 29,
        orderedQty: 29,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: '0HURVS0J0J',
        product: {
          name: 'Ensure Diabetes Care Vanilla …',
          promotion: { freeProduct: 10 },
          collection: 'New',
        },
        division: 'Covid',
        price: 9220,
        tax: 613,
        taxPercent: 18,
        moq: 36,
        orderedQty: 36,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'YU8QM9HR4S',
        product: {
          name: 'Pure Whey Protein Powder',
        },
        division: 'Mom & Baby',
        price: 6230,
        tax: 759,
        taxPercent: 18,
        moq: 16,
        orderedQty: 16,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'TNQ9Y6M2NK',
        product: {
          name: 'Syringes',
          promotion: { offer: 10 },
          collection: 'New',
        },
        division: 'Medicine',
        price: 5634,
        tax: 230,
        taxPercent: 18,
        moq: 50,
        orderedQty: 50,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'WHW2WE6HD8',
        product: {
          name: 'Sun Screen Lotion SPF 50',
          promotion: { offer: 10 },
        },
        division: 'Skin Care',
        price: 6230,
        tax: 147,
        taxPercent: 12,
        moq: 11,
        orderedQty: 11,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'C0ZNNKH0DO',
        product: {
          name: 'Johnson Baby Oil',
        },
        division: 'Surgical',
        price: 6230,
        tax: 230,
        taxPercent: 18,
        moq: 29,
        orderedQty: 29,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: '0HURVS0J0J',
        product: {
          name: 'Ensure Diabetes Care Vanilla …',
          promotion: { freeProduct: 10 },
          collection: 'New',
        },
        division: 'Covid',
        price: 9220,
        tax: 613,
        taxPercent: 18,
        moq: 36,
        orderedQty: 36,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'YU8QM9HR4S',
        product: {
          name: 'Pure Whey Protein Powder',
        },
        division: 'Mom & Baby',
        price: 6230,
        tax: 759,
        taxPercent: 18,
        moq: 16,
        orderedQty: 16,
        cfa: 'Harman Agrawal',
      },
    ],
  },
  {
    title: 'PO #38D8F4238D8F4249',
    createdDate: moment().toISOString(),
    orderType: 'upload',
    totalProducts: 4,
    mappedProducts: 0,
    ticketCreated: true,
    templateFound: false,
    orderlines: [],
  },
  {
    title: 'PO #9QTFJPWJFW7X1EKO',
    createdDate: moment().toISOString(),
    orderType: 'email',
    skuCount: 19,
    totalAmount: 213,
    totalProducts: 19,
    mappedProducts: 19,
    orderlines: [
      {
        skuCode: 'TNQ9Y6M2NK',
        product: {
          name: 'Syringes',
          promotion: { offer: 10 },
          collection: 'New',
        },
        division: 'Medicine',
        price: 5634,
        tax: 230,
        taxPercent: 18,
        moq: 50,
        orderedQty: 50,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'WHW2WE6HD8',
        product: {
          name: 'Sun Screen Lotion SPF 50',
          promotion: { offer: 10 },
        },
        division: 'Skin Care',
        price: 6230,
        tax: 147,
        taxPercent: 12,
        moq: 11,
        orderedQty: 11,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'C0ZNNKH0DO',
        product: {
          name: 'Johnson Baby Oil',
        },
        division: 'Surgical',
        price: 6230,
        tax: 230,
        taxPercent: 18,
        moq: 29,
        orderedQty: 29,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: '0HURVS0J0J',
        product: {
          name: 'Ensure Diabetes Care Vanilla …',
          promotion: { freeProduct: 10 },
          collection: 'New',
        },
        division: 'Covid',
        price: 9220,
        tax: 613,
        taxPercent: 18,
        moq: 36,
        orderedQty: 36,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'YU8QM9HR4S',
        product: {
          name: 'Pure Whey Protein Powder',
        },
        division: 'Mom & Baby',
        price: 6230,
        tax: 759,
        taxPercent: 18,
        moq: 16,
        orderedQty: 16,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'TNQ9Y6M2NK',
        product: {
          name: 'Syringes',
          promotion: { offer: 10 },
          collection: 'New',
        },
        division: 'Medicine',
        price: 5634,
        tax: 230,
        taxPercent: 18,
        moq: 50,
        orderedQty: 50,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'WHW2WE6HD8',
        product: {
          name: 'Sun Screen Lotion SPF 50',
          promotion: { offer: 10 },
        },
        division: 'Skin Care',
        price: 6230,
        tax: 147,
        taxPercent: 12,
        moq: 11,
        orderedQty: 11,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: 'C0ZNNKH0DO',
        product: {
          name: 'Johnson Baby Oil',
        },
        division: 'Surgical',
        price: 6230,
        tax: 230,
        taxPercent: 18,
        moq: 29,
        orderedQty: 29,
        cfa: 'Aditi Khanapur',
      },
      {
        skuCode: '0HURVS0J0J',
        product: {
          name: 'Ensure Diabetes Care Vanilla …',
          promotion: { freeProduct: 10 },
          collection: 'New',
        },
        division: 'Covid',
        price: 9220,
        tax: 613,
        taxPercent: 18,
        moq: 36,
        orderedQty: 36,
        cfa: 'Harman Agrawal',
      },
      {
        skuCode: 'YU8QM9HR4S',
        product: {
          name: 'Pure Whey Protein Powder',
        },
        division: 'Mom & Baby',
        price: 6230,
        tax: 759,
        taxPercent: 18,
        moq: 16,
        orderedQty: 16,
        cfa: 'Harman Agrawal',
      },
    ],
  },
];

export const ExtendedOrdersCart: React.FC<ExtendedOrdersCartProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const showModal = useAppSelector(getCartModalState);
  const closeCart = () => dispatch(toggleCartModal());

  const [selectedTab, setSelectedTab] = useState(0);
  const [sort, setSort] = useState<{ by: string; direction: string }>({
    by: '',
    direction: 'ASC',
  });

  const manualOrders = cartOrdersData.filter((x) => x.orderType === 'manual');
  const uploadOrders = cartOrdersData.filter((x) => x.orderType === 'upload');
  const emailOrders = cartOrdersData.filter((x) => x.orderType === 'email');
  const [reqOrderData, setReqOrderData] = useState<CartOrder[]>([]);

  useEffect(() => {
    setReqOrderData(
      selectedTab === 0
        ? manualOrders
        : selectedTab === 1
        ? uploadOrders
        : emailOrders
    );
  }, [selectedTab]);

  const [searchData, setSearchData] = useState<
    { title: CartOrder; data: Orderline[] }[]
  >([]);

  const onSearch = (searchKey: string) => {
    if (searchKey.length > 2) {
      const res = cartOrdersData?.map((x) => {
        const { orderlines, ...order } = x;
        return {
          title: order,
          data: orderlines
            ? orderlines?.filter((y) =>
                y.product.name.toLowerCase().includes(searchKey.toLowerCase())
              )
            : [],
        };
      });
      setSearchData(
        res?.filter((x) => !_.isUndefined(x.data) && !_.isEmpty(x.data)) ?? []
      );
    } else {
      setSearchData([]);
    }
  };

  return (
    <Modal
      show={showModal}
      onHide={closeCart}
      fullscreen
      centered
      style={{
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1055,
      }}
    >
      <ScrollView
        style={[
          styles.container,
          { backgroundColor: theme.linearGradient.secondary },
        ]}
      >
        <CartHeader cartType="unified" />
        <View style={styles.paddingV16}>
          <CartSummary cartType="unified" />
        </View>
        <CartFilters searchData={searchData} onSearch={onSearch} />
        <View style={styles.zIndexNeg}>
          <CartTabs
            variant="separated"
            uploadOrders={uploadOrders.length}
            emailOrders={emailOrders.length}
            selected={selectedTab}
            setSelected={setSelectedTab}
          />
        </View>
        <View
          style={[
            { backgroundColor: theme.primary },
            {
              borderBottomLeftRadius: 8,
              borderBottomRightRadius: 8,
              width: '100%',
              paddingVertical: 16,
            },
            styles.zIndexNeg,
          ]}
        >
          <CartAccordian
            orderData={reqOrderData}
            sort={sort}
            setSort={setSort}
          />
        </View>
      </ScrollView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(2),
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paddingV16: { paddingVertical: 16 },
  icon: {
    paddingVertical: 13,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
  zIndexNeg: { zIndex: -1 },
});

export default ExtendedOrdersCart;
