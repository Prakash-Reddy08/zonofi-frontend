/* eslint-disable-next-line */

import React, { useContext, useState } from 'react';
import Drawer from 'react-modern-drawer';
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
  ScrollView,
  Modal,
} from 'react-native';
import 'react-modern-drawer/dist/index.css';
import {
  colors,
  DateTimePicker,
  FloatingLabelInput,
  fontConfig,
  GradientView,
  IncrementDecrementInput,
  LoadingSpinner,
  SchemeActionButtons,
  SchemeTypes,
  SelectDropDown,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import moment from 'moment';
import _ from 'lodash';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetProductsBySKUIdsMutation,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { DrawerTab, SVGS, TabNavigator } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import SchemeDrawerHeader from '../scheme-drawer-header/scheme-drawer-header';
import SchemeDetails from "../scheme-details/scheme-details"
import SchemeCfaList from '../scheme-cfa-list/scheme-cfa-list'

export interface SchemeDetailsDrawerProps {
  open: boolean;
  schemeId: number;
  onClose: () => void;
  enableIcon: boolean;
}

const DATETIME_DISPLAY_FORMAT = 'MMM D[,] YYYY[,] hh:mm:ss A';
const SCHEMES_LIST = [SchemeTypes.BUYXGETY, SchemeTypes.PRODUCTDISCOUNT];
const SCHEMES_LIST_DISPLAY = SCHEMES_LIST.map((item, index) => {
  return {
    mainText: _.startCase(item.split('_').join(' ')),
    id: index.toString(),
  };
});

const CUST_GRPS = [
  { mainText: 'Cus Group 1', id: '1' },
  { mainText: 'Cus Group 2', id: '2' },
  { mainText: 'Cus Group 3', id: '2' },
];



export const SchemeDetailsDrawer: React.FC<SchemeDetailsDrawerProps> = ({
  open,
  schemeId,
  onClose,
  enableIcon,
}) => {
  const [selection, setSelection] = useState<SchemeActionButtons>(
    SchemeActionButtons.CONDITIONS
  );
  const [fetch, response] = useLazyGetSchemeQuery();
  const [fetchXSKUs, responseXSKUs] = useGetProductsBySKUIdsMutation();
  const [fetchYSKUs, responseYSKUs] = useGetProductsBySKUIdsMutation();
  const [fetchSKUs, responseSKUs] = useGetProductsBySKUIdsMutation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  React.useEffect(() => {
    //TODO : Clean up needed
    if (response?.isSuccess) {
      !_.isEmpty(response?.data?.skusX) &&
        fetchXSKUs({
          body: {
            skuCodes: response?.data?.skusX,
          },
          workspaceId: principalWorkspaceDetails?.sellerId,
        });
      !_.isEmpty(response?.data?.skusY) &&
        fetchYSKUs({
          body: {
            skuCodes: response?.data?.skusY,
          },
          workspaceId: principalWorkspaceDetails?.sellerId,
        });
      !_.isEmpty(response?.data?.sku) &&
        fetchSKUs({
          body: {
            skuCodes: response?.data?.sku,
          },
          workspaceId: principalWorkspaceDetails?.sellerId,
        });
    }
  }, [response]);

  React?.useEffect(() => {
    if (principalWorkspaceDetails?.sellerId && schemeId) {
      fetch({
        principalWorkspaceId: principalWorkspaceDetails?.sellerId,
        id: schemeId,
      });
    }
  }, [principalWorkspaceDetails?.sellerId, schemeId]);

  console.log("response...",response)

  const sampleData = {
    name: 'Syringes',
    startsAt:null,
    endsAt:null,
    minimumQty: 66,
    discountPercentage: 5,
    sku:'TNQ9Y',
    qtyX: null,
    qtyY: null,
    promotionCode: '',
    couponCode: null,
    perCustomerUsageLimit: null,
    enabled: true,
    promotionType: 'Offer',
    skusX:[],
    skusY: [],
    variantIdsX:[],
    variantIdsY:[],
    id: 1,
    packSize:10,
    baseUom:'CSE',
    boxQty:1,
    pts:'₹ 56.34',
    ptr:'₹ 60.00',
    mrp:"₹ 62.00",
    upc:'839483',
    maximumQty:200
  }

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={
            focus ? <img src={SVGS.DetailsGreen} /> : <img src={SVGS.Details} />
          }
        />
      ),
      tabView: (
        <View style={{ marginTop: '2%' }}>
          <SchemeDetails
            schemDetails={sampleData}
            enableIcon={enableIcon}
          />
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="CFAs"
          icon={
            focus ? (
              <Icon
                name="users"
                type="font-awesome5"
                color={colors.mediumAquamarine.color}
                size={24}
              />
            ) : (
              <Icon
                name="users"
                type="font-awesome5"
                color={theme.text.primary}
                size={24}
              />
            )
          }
        />
      ),
      tabView: (
        <View style={{ marginHorizontal: '2%' }}>
          <SchemeCfaList
            // data={
            //   productDetails && productDetails?.cfa ? productDetails?.cfa : []
            // }
            data={[]}
            isLoading={false}
          />
        
        </View>
      ),
    },
  ];

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={onClose}
        direction="right"
        style={
          // styles.drawer,
          {
            backgroundColor: theme.drawer.background,
            width: '35%',
          }
        }
        overlayOpacity={0.2}
      >
        <View
          style={{
            flex: 1,
            height: '100%',
            paddingVertical: '2%',
            paddingHorizontal: '2%',
          }}
        >
          <SchemeDrawerHeader closeDrawer={onClose} schemeId={schemeId}/>
          <TabNavigator TabList={tabs} />
        </View>
      </Drawer>
    </Modal>
  );
}

const styles = StyleSheet.create({
  drawer: {
    width: '35%',
    flex: 1,
    height: '100%',
    paddingVertical: '2%',
    paddingHorizontal: '5%',
  },
  button: {
    paddingVertical: '2%',
    borderRadius: 4,
    width: '30%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...fontConfig.default.bold,
    fontSize: 16,
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 16,
    color: colors.white.color,
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.manatee.color,
    lineHeight: 19,
    paddingVertical: '1%',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '2%',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  borderStyle: {
    borderColor: colors.onyx.color,
    borderWidth: 1,
    borderRadius: 6,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
  },
  padding: { paddingHorizontal: '3%', paddingVertical: '2%' },
});

export default SchemeDetailsDrawer;
