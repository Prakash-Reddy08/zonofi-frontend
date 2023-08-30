/* eslint-disable-next-line */
import { DrawerTab, SVGS, TabNavigator } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazySearchCustomerQuery,
  getWorkspaceId
} from '@zonofi/seller-rtk-store';
import {
  colors,
  CustomerListStatusTag,
  DropDownOptions,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { StyleSheet, View, Text, Modal } from 'react-native';
import ProductCfaList from '../product-cfa-list/product-cfa-list';
import CustomerDetails from '../customer-details/customer-details';
import ProductOtherDetails from '../product-other-details/product-other-details';
import { flexRender } from '@tanstack/react-table';
import Icon from 'react-native-easy-icon';
import { any } from 'prop-types';

export interface CustomerDetailsDrawer {
  open: boolean;
  closeDrawer: () => void;
  editableView?: boolean;
  selectedId: string;
  enableIcon?: boolean;
  includeSku?: boolean;
}

export const CustomerDetailsDrawer: React.FC<CustomerDetailsDrawer> = ({
  open,
  closeDrawer,
  selectedId,
  enableIcon,
  includeSku = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isLoading, setIsLoading] = useState(true);
  const [customerDetails, setCustomerDetails] = useState<any>({});
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = useState(0);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const salesView = selectedPrincipal?.type === 'S';

  const [isHovered, setIsHovered] = useState(false);

  const [getCustomerDetails] = useLazySearchCustomerQuery();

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
       <View
          style={[
            styles.container,
            {
              backgroundColor: theme.drawer.background,
            },
          ]}
        >
          <CustomerDetails
            customerDetails={customerDetails}
            // enableIcon={enableIcon}
          />
          {/* <TabNavigator TabList={enableIcon ? tabs : tabs.slice(0, 2)} /> */}
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Other Info"
          icon={
            focus ? (
              <img src={SVGS.OtherInfoGreen} />
            ) : (
              <img src={SVGS.OtherInfo} />
            )
          }
        />
      ),
      tabView: (
        <View style={{ marginTop: '2%' }}>
          
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="CFAs"
          icon={focus ? <img src={SVGS.CFAGreen} /> : <img src={SVGS.CFA} />}
        />
      ),
      tabView: (
        <View style={{ marginHorizontal: '3%' }}>
          <ProductCfaList
            data={
              [
                {
                  id: "03c2fd35-615d-4ddd-9a14-3e7b1c375bbe",
                  createdDate: "",
                  cityId: "",
                  updatedDate: "",
                  fulfillmentLocationCode: "1302",
                  physicalAddress: "",
                  supplierName: "CFA-1302",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "0e46c037-391a-458b-bf46-874a86d69796",
                  createdDate: "",
                  cityId: "",
                  updatedDate: "",
                  fulfillmentLocationCode: "1418",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Lucknow",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "11ccb0b6-9548-4303-badc-3c73d334eca4",
                  createdDate: "",
                  cityId: "",
                  updatedDate: "",
                  fulfillmentLocationCode: "1407",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Bangalore",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "134b00ba-636d-4f6c-8fb1-f53434b3a516",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  fulfillmentLocationCode: "1431",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-PUNE",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "13b5a119-f716-4784-abf4-c272f2ec02b0",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  fulfillmentLocationCode: "1403",
                  physicalAddress: "",
                  supplierName: "CFA AHPL HCS Raipur",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "190fb220-3da7-4cc6-9e3e-ad29e74ac25b",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  fulfillmentLocationCode: "1410",
                  physicalAddress: "",
                  supplierName: "Abbott Healthcare Pvt. Ltd",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "1ddf4712-c295-4b76-9b3b-c37c760ac451",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  fulfillmentLocationCode: "1416",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Guwahati",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "2127bf62-1e45-46ee-9e90-ca50dace37a6",
                  createdDate: "",
                  cityId: "",
                  updatedDate: "2023-06-19T08:29:08.000Z",
                  fulfillmentLocationCode: "1421",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-NAGPUR",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "234c2a24-f598-4420-95e5-f67e21d7c0a8",
                  createdDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  updatedDate: "",
                  fulfillmentLocationCode: "1412",
                  physicalAddress: "",
                  supplierName: "CFA AHPL HCS Kolkata",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "23863710-7abc-4a1d-8390-814e9dd90030",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1414",
                  physicalAddress: "",
                  supplierName: "CFA-1414",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "2b29165f-95aa-4455-bb92-d1c5fef12517",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1306",
                  physicalAddress: "",
                  supplierName: "CFA-1306",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "35b0ca54-7dd7-432c-b4eb-559a68b41c88",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1411",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Cochin",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "3ac08978-2d61-4d03-a1b6-dfe826cd0e30",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1405",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Indore",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "3b36797f-3587-44b8-90d4-fb036af3d46a",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1427",
                  physicalAddress: "",
                  supplierName: "CFA AHPL HCS Vijayawada",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "3e245da1-9156-4584-9678-6d9754ff9433",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1424",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Jaipur",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "3f79ca34-7f92-4f1a-a874-84a7618643b0",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1413",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Patna",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "4583c569-f52b-4fee-9972-485ab0878411",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1429",
                  physicalAddress: "",
                  supplierName: "CFA AHPL HCS Saharanpur",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "529465a4-766f-4215-a49e-8c2591a2ab11",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1425",
                  physicalAddress: "",
                  supplierName: "CFA-1425",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "574baaf4-308e-41b1-b0f7-0b168e27a586",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1422",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS Barwala",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "7583135d-e467-4112-8c98-0a568d96f9dc",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1406",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Chennai",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "779d8447-f801-4c1d-aebb-a79d34f04d35",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1415",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Bhubaneshwar",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "03b8c526-af6e-45c2-a5a3-e9f26ad85306",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "saikrishnatradersnnd@gmail.com",
                  state: {
                    id: "03b8c526-af6e-45c2-a5a3-e9f26ad85306",
                    createdDate: "2021-07-01T04:50:15.000Z",
                    updatedDate: "2022-05-02T11:22:30.000Z",
                    name: "ANDHRA PRADESH",
                    stateCode: "37",
                    isoCode: "42",
                    gstStatecode: "37"
                  }
                },
                {
                  id: "79d893d5-1bf0-48ba-b5b8-f660917feac5",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1209",
                  physicalAddress: "",
                  supplierName: "CFA-1209",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "7de87312-b906-41f5-874f-59c39a77eed2",
                  createdDate: "",
                  cityId: "",
                  updatedDate: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1420",
                  physicalAddress: "",
                  supplierName: "CFA-1420",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "03b8c526-af6e-45c2-a5a3-e9f26ad85306",
                  country: "",
                  cityName: "ANKOLA",
                  phone: "",
                  email: "",
                  state: {
                    id: "03b8c526-af6e-45c2-a5a3-e9f26ad85306",
                    createdDate: "2021-07-01T04:50:15.000Z",
                    updatedDate: "2022-05-02T11:22:30.000Z",
                    name: "ANDHRA PRADESH",
                    stateCode: "37",
                    isoCode: "42",
                    gstStatecode: "37"
                  }
                },
                {
                  id: "9c867729-88c6-487f-a9f3-a05399f9647c",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1301",
                  physicalAddress: "",
                  supplierName: "CFA-1301",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "a6d3f403-2436-4546-b967-dcdeefed1084",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1419",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Ghaziabad",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "aa875ab6-bd63-41dd-aaf6-e8d3bc015174",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1408",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Hyderabad",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "accba7b9-ff9c-4068-b820-93df717f6590",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1423",
                  physicalAddress: "",
                  supplierName: "CFA-1423",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "b7b366c7-b9a8-4455-a59c-af1c3e27af64",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1210",
                  physicalAddress: "",
                  supplierName: "CFA-1210",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "03b8c526-af6e-45c2-a5a3-e9f26ad85306",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "03b8c526-af6e-45c2-a5a3-e9f26ad85306",
                    createdDate: "2021-07-01T04:50:15.000Z",
                    updatedDate: "2022-05-02T11:22:30.000Z",
                    name: "ANDHRA PRADESH",
                    stateCode: "37",
                    isoCode: "42",
                    gstStatecode: "37"
                  }
                },
                {
                  id: "cada486f-07b5-4019-8e71-86e412bf7614",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1401",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Mumbai",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "cb32908f-1bca-4e81-8849-017ee213f5f7",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1404",
                  physicalAddress: "",
                  supplierName: "CFA-1404",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "cb5b6719-7e19-4fa0-812e-5cb3623b9d3f",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1402",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Ahmedabad",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "e884ebd9-00e5-4016-9c50-b888b34afda3",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1417",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-Delhi",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "e887c1da-0481-4b98-baec-60294e865af4",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1305",
                  physicalAddress: "",
                  supplierName: "CFA-1305",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "f6d98147-d5a4-4b92-9770-bf23a3959653",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1409",
                  physicalAddress: "",
                  supplierName: "CFA-AHPL-HCS-VARANASI",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                },
                {
                  id: "fb0094b2-a3a7-4025-91f4-963b86a5032e",
                  createdDate: "",
                  updatedDate: "",
                  cityId: "",
                  divList: [{
                    divName: "Gurgaon",
                    divId: "GX54"
                  }, {
                    divName: "Delhi",
                    divId: "DH89"
                  }],
                  fulfillmentLocationCode: "1428",
                  physicalAddress: "",
                  supplierName: "CFA AHPL HCS JAMMU",
                  fulfillmentAddress: "",
                  GSTNumber: "",
                  businessPan: "",
                  postalCode: "",
                  isActive: true,
                  workspaceId: "3843ba39-b30b-441f-a9b5-dae37e69a8f8",
                  stateId: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                  country: "",
                  cityName: "",
                  phone: "",
                  email: "",
                  state: {
                    id: "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                    createdDate: "2022-03-28T06:17:16.000Z",
                    updatedDate: "2022-03-28T06:17:16.000Z",
                    name: "MAHARASHTRA",
                    stateCode: "27",
                    isoCode: "",
                    gstStatecode: "27"
                  }
                }
              ]
            }
            isLoading={false}
            type={"Customer"}
          />
        </View>
      ),
    },
  ];

  const handleGetCustomerDetails = async () => {
    setIsLoading(true);
    let requestObject: any = {
      workspaceId: workspaceId,
      inviteId: selectedId,
      includeInactive:true,
    };
    let response = await getCustomerDetails(requestObject);
    if (response && response.isSuccess && response.data) {
      let data = response.data;
      setCustomerDetails({
        customerCode: data?.distributorCode,
        phoneNumber: data?.telephone,
        emailId: data?.email,
        gstNumber: data?.gstin,
        cstNumber: data?.CSTNumber,
        dlNumber: data?.dlNumber,
        dlExpiryDate: data?.dlExpiry,
        group: data?.['customerGroups'],
        address: data?.physicalAddress?.Address1,
        pincode: data?.postalCode,
        cityName: data?.cityName,
        state: data?.stateDetails?.name,
        customerName: data?.companyName,
        isActive: data?.invite?.isActive,
        status: data?.invite?.status,
      });
      // setCustomerName(data.companyName);
      setIsLoading(false);
    }
  };

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  useEffect(() => {
    if (open) handleGetCustomerDetails();
  }, [open]);

  const renderContext = (color: string, status: string, icon: any[]) => (
    <div style={{ flexDirection: 'row', alignItems: 'center' }}>
      <span
        style={{
          fontSize: 12,
          fontFamily: theme.fontConfig.regular.fontFamily,
          color: color,
          marginRight: 5,
        }}
      >
        {status}
      </span>
      {icon?.length > 0 && (
        <Icon type={icon[0]} name={icon[1]} size={10} color={color} />
      )}
    </div>
  );

  const getStatus = (status: string) => {
    switch (status) {
      case 'P':
        return 'Invited';
      case 'N':
        return 'Not Invited';
      case 'A':
        return 'Accepted';
      default:
        return '';
    }
  };

  const renderStatus = (value: string) => {
    const status = getStatus(value);
    switch (value) {
      case 'P':
        return renderContext('#F39C26', status, ['entypo', 'back-in-time']);
      case 'N':
        return renderContext(theme.text.primary, status, []);
      case 'A':
        return renderContext('#4F9E52', status, ['antdesign', 'checkcircle']);
      default:
        return '';
    }
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          closeDrawer();
          setCustomerDetails({});
        }}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
        }}
        overlayOpacity={0.2}
      >
        {isLoading ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            <View style={{ flex: 2 }}></View>
            <View
              style={[styles.flex, { backgroundColor: theme.drawer.header }]}
            >
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingHorizontal: '3%',
                  marginTop: '3%',
                }}
              >
                <Text style={{ display: 'flex', flexDirection: 'column' }}>
                  <Text
                    style={[
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                        fontSize: 22,
                        display: 'flex',
                        flexDirection: 'row',
                      },
                    ]}
                  >
                    <Text style={{ marginRight: '8px' }}>
                      {customerDetails.customerName}
                    </Text>
                    <CustomerListStatusTag
                      isActive={customerDetails.isActive}
                    />
                  </Text>
                  <Text>{renderStatus(customerDetails.status)} </Text>
                </Text>
                {isHovered ? (
                  <img
                    src={SVGS.HoverActive}
                    onMouseLeave={handlePressOut}
                    onClick={() => closeDrawer()}
                  />
                ) : (
                  <img
                    src={SVGS.Default}
                    onMouseEnter={handlePressIn}
                    onClick={() => closeDrawer()}
                  />
                )}
              </View>
            </View>
            <TabNavigator
              TabList={salesView ? tabs : tabs.slice(0, 2)}
              setSelectedTab={setSelectedTab}
            />
          </>
        )}
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    color: colors.manatee.color,
    lineHeight: 18,
  },
  container: {
    height: '78%',
    width: '100%',
  },
  drawer: {
    width: '35%',
    zIndex: 999999,
    paddingHorizontal: '3%',
  },
  productName: {
    marginLeft: '6.5%',
    marginRight: '5%',
    marginBottom: '3%',
    marginTop: '1.5%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  regular: {
    fontSize: 20,
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '31vw',
  },
  flex: { flex: 2 },
  span2: {
    borderLeftWidth: 1,
    borderColor: colors.white.color,
    color: colors.white.color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
  toggleStyle: {
    borderRadius: 3,
    backgroundColor: '#2D2F39',
    height: 19,
    width: 24,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowStyle2: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 20,
  },
  borderStyle: {
    borderRadius: 8,
    width: '15vw',
    height: 'auto',
    minHeight: 50,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  borderStyle2: {
    borderRadius: 8,
    minWidth: '15vw',
    minHeight: 50,
    height: 'auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    flexWrap: 'wrap',
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  text2: {
    color: colors.white.color,
    fontSize: 18,
  },
  facetValue: {
    width: 'auto',
    maxWidth: '100%',
    height: 19,
    borderRadius: 3,
    backgroundColor: colors.tealBlue.color,
    marginRight: 8,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  span1: {
    color: colors.white.color,
    fontSize: 13,
  },
  white: { color: colors.white.color },
  margin: { marginTop: '3%', marginLeft: '1%' },
  dropDown: { marginTop: '1%', width: '15vw' },
  icon: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#9295A51A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  subContainer: { justifyContent: 'space-between', marginLeft: 10 },
});
export default CustomerDetailsDrawer;
