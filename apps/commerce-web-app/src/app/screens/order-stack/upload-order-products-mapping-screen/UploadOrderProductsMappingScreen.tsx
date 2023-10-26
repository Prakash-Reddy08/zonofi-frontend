import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  Button,
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  Modal,
  Strings,
  ThemeContext,
  colors,
  getDocumentAsync,
} from '@zonofi/shared';
import {
  dispatch,
  getNavigateFunctions,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  updateHeaderVisible,
  useAppSelector,
  useUploadOrderFileMutation,
} from '@zonofi/seller-rtk-store';
import { UploadOrderScreen } from '../upload-order-screen/UploadOrderScreen';
import { ProductsMappingScreen } from '../products-mapping-screen/ProductsMappingScreen';
import { useNavigate } from 'react-router-dom';
import { UploadOrderHeader } from '@zonofi/commerce-order-stack';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

const mapdata = [
  {
      "id": "b08d401c-f335-4b63-8252-d43a726b7f83",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "PALIRIS LA 75 MG",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 0,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "0f3a0430-0aa5-4e5b-8666-cfa2568d7b55",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "LURAMAX 40",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 1,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "5dfe1bf7-7786-4e8f-adc1-7f05334b2f71",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CALURAN CP TABLETS 50MG 30#S",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 2,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "d1ad8664-8ec9-478a-809d-999e788cd851",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CEROXIM XP 625 MG TAB",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 3,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "061b2f5f-1b22-4468-aefd-e6cc5537e089",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CERUVIN AF CAPSULE 15S",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 4,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "94bfd0f2-4624-4111-af5d-3be45cebd5c5",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CHERICOF SYRUP 100 ML STANLIFE",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 5,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "e9b2d5a5-9d93-45da-8797-a5b144f5979b",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CHERICOF SYRUP 60 ML STANLIFE",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 6,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "8afcc7ff-4789-40d8-ba91-5861c9d89917",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CHERICOF LS",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 7,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "fedbeadd-69d4-4a97-8e4b-226a3bd44cbf",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CIFRAN CTH TABLETS",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 8,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "58abc22a-a7a0-4948-b6fa-d9ae2cc2a815",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CIFRAN CT TABLETS",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 9,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "671ecfb3-3e99-477f-bdf3-a59135608a0c",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CIFRAN OZ TAB 10X10S PHRM",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 10,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "41e3902c-464b-4c80-9e6e-81b0c349c765",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CLEFT TABLETS 10 MG.",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 11,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  },
  {
      "id": "8759e53e-d4d1-4400-92a8-780958b3f0f0",
      "createdDate": "2023-10-26T07:06:50.843Z",
      "updatedDate": "2023-10-26T07:06:50.843Z",
      "distributorErpSku": "",
      "principalErpSku": null,
      "distributorProductName": "CLEFT TABLETS 20 MG.",
      "errorMessage": "Product is not mapped.",
      "quantity": 0,
      "sequence": 12,
      "isMapped": 0,
      "isLocked": 0,
      "mappedBy": "AUTO",
      "manualMappingSync": 0,
      "manualMappingResponse": "\"{}\"",
      "productVariantId": null,
      "poFileId": "3111efee-5049-40fe-88c2-1a90c8cd86d4",
      "orderLineId": null,
      "boxQuantity": null,
      "caseQuantity": null,
      "unitQuantity": 1,
      "packing": "",
      "freeQty": 0,
      "distributorProductCode": null,
      "isDivisionCFAMappingNotExist": null,
      "divisionCode": null,
      "cfaCode": null,
      "boxPacking": null,
      "casePacking": null,
      "mrp": null,
      "ptr": null,
      "pts": null,
      "composition": null,
      "hsnCode": null,
      "category": null,
      "locked": null,
      "divisionName": null,
      "gstClassification": null,
      "conversionQty": null,
      "isNew": 0,
      "isSpecial": 0,
      "isTaxExempted": 0,
      "currentStock": null,
      "currentStockDate": null,
      "status": "UNMAPPED",
      "isArchived": 0,
      "sku": "",
      "mappedAt": null,
      "principalProductName": null
  }
]

export const UploadOrderProductsMappingScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [uploadAPI, uploadFileResponse] = useUploadOrderFileMutation();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [redirectToMapping, setRedirectToMapping] = useState(true);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [uploadErrorModal, setUploadErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [ticketCreated, setTicketCreated] = useState(false);
  const navigate = useNavigate();

  const cfaView = useGetLoggedInUserType() === 'cfa';

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result) => {
        const file = result?.output[0].file;
        setUploadedFileDetails(file);
        setFileUploaded(true);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const uploadFile = () => {
    setRedirectToMapping(true);
    const formData = new FormData();
    formData.append('file', uploadedFileDetails);
    uploadAPI({
      principalWorkspaceId: selectedPrincipal.sellerId,
      params: {
        customerId: selectedPrincipal.inviteId || selectedCustomer?.id,
        importSource: 'upload',
        parserType: 'C2D_ORDER',
      },
      body: formData,
    });
  };

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
  };

  useEffect(() => {
    if (uploadFileResponse?.isError) {
      let errData = (uploadFileResponse?.error as any)?.data;
      if (
        errData?.message?.stack?.includes(
          'PO File with same name already exists\n'
        )
      ) {
        setErrorMessage(Strings.UPLOAD_ORDER_FILE_ALREADY_USED);
      } else if (errData?.variables?.message.includes('Template not found')) {
        let msg = (
          <Text>
            {errData?.variables?.message}. A ticket has been created.{' '}
            <b>Please do not upload the same file for the next 48hrs.</b>
          </Text>
        );
        setErrorMessage(msg);
        setTicketCreated(true);
      } else {
        setErrorMessage('Something went wrong!');
      }
      setRedirectToMapping(false);
      setUploadErrorModal(true);
    }
  }, [uploadFileResponse]);

  const goBack = () => {
    if (cfaView) {
      navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST);
    } else {
      dispatch(updateHeaderVisible(true));
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method(
          selectedPrincipal?.spaceName
        )
      );
    }
    // navigate(-1);
  };

  useEffect(() => {
    dispatch(updateHeaderVisible(false));
  }, []);

  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const goToProductsPage = () => {
    dispatch(updateHeaderVisible(false));
    navigateFunctions.navigateToManualOrderFromCreateOrderDropdown();
  };

  const renderUploadErrorModal = () => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            {ticketCreated ? (
              <Image
                source={{ uri: SVGS.Ticket }}
                style={{
                  height: 100,
                  width: 100,
                }}
              />
            ) : (
              <Image
                source={{ uri: SVGS.WarningSymbol }}
                style={{
                  height: 100,
                  width: 100,
                }}
              />
            )}
          </View>
          <View style={[styles.warningModalTitleContainer]}>
            <Text
              style={[
                styles.warningModalTitle,
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {ticketCreated ? 'Ticket Created!' : 'Warning!'}
            </Text>
          </View>
          <View style={[styles.warningModalDescriptionContainer, {}]}>
            <Text
              style={[
                styles.warningModalDescription,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {errorMessage}
            </Text>
            {ticketCreated ? (
              (uploadFileResponse?.error as any)?.data?.variables?.entity ? (
                <Text
                  style={[
                    styles.warningModalDescription,
                    {
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      color: theme.text.primary,
                    },
                  ]}
                >
                  {(uploadFileResponse?.error as any)?.data?.variables?.entity}
                </Text>
              ) : null
            ) : null}
          </View>
        </View>
        <View
          style={[
            styles.warningModalButtonContainer,
            { flexDirection: ticketCreated ? 'column' : 'row' },
          ]}
        >
          {ticketCreated ? (
            <>
              <Button
                variant={'gradient'}
                text={'Search and Add Products'}
                onPress={goToProductsPage}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  {
                    fontFamily: theme.fontConfig.medium.fontFamily,
                    color: colors.white.color,
                  },
                  { ...styles.warningModalButton },
                ]}
                outerStyle={{ marginBottom: 10 }}
              />
              <TouchableOpacity
                style={[
                  styles.warningModalReturnButton,
                  { width: ticketCreated ? '100%' : '80%' },
                ]}
                onPress={() => {
                  cancelUpload();
                  goBack();
                }}
              >
                <Text
                  style={[
                    styles.warningCancelButtonText,
                    {
                      fontFamily: theme.fontConfig.medium.fontFamily,
                    },
                  ]}
                >
                  Go to Orders
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={[styles.warningModalCloseButton]}
              onPress={() => {
                cancelUpload();
                setUploadErrorModal(false);
              }}
            >
              <Text
                style={[
                  styles.warningCancelButtonText,
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  },
                ]}
              >
                Close
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <UploadOrderHeader
        goBack={goBack}
        goBackText={'Create Order'}
        redirectToMapping={redirectToMapping}
      />
      {!redirectToMapping && (
        <UploadOrderScreen
          fileUploaded={fileUploaded}
          uploadedFileDetails={uploadedFileDetails}
          openFileSelector={openFileSelector}
          uploadFile={uploadFile}
          cancelUpload={cancelUpload}
        />
      )}
      {redirectToMapping && (
        <ProductsMappingScreen
          mappingProducts={uploadFileResponse?.isLoading}
          // data={uploadFileResponse?.data}
          //@ts-ignore
          data={mapdata}
          goBack={goBack}
        />
      )}
      <Modal
        open={uploadErrorModal}
        onClickClose={() => {
          cancelUpload();
          setUploadErrorModal(false);
        }}
        modalContent={renderUploadErrorModal()}
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  warningModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  warningModalIconContainer: {
    marginVertical: '5%',
  },
  warningModalTitleContainer: {
    marginVertical: '3%',
  },
  warningModalTitle: {
    fontSize: 26,
  },
  warningModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  warningModalDescription: {
    fontSize: 15,
    marginBottom: '3%',
  },
  warningModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    justifyContent: 'center',
  },
  warningModalReturnButton: {
    marginRight: '1%',
    paddingVertical: 16,
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalCloseButton: {
    paddingVertical: 16,
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
    width: '100%',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningCancelButtonText: {
    color: '#5281B0',
    fontSize: 15,
  },
  ticketId: {
    textDecorationLine: 'underline',
  },
});
