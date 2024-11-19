import { useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  Divider,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  UploadFileView,
  AddItemsView,
  ACTUAL_WIDTH,
  GradientButton,
  MediaFile,
  Encoding,
  ProductListItem,
  SelectedCSVViewComponent,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import {
  ErrorVariants,
  ProductVariantStateData,
  dispatch,
  getWorkspace,
  showToast,
  useAppSelector,
  useBulkUploadMutation,
} from '@zonofi/seller-rtk-store';
import DocumentPicker from 'react-native-document-picker';
import { BuyerToSellerStackNavProps } from '../../navigation';
import { isEmpty, isNull } from 'lodash';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const commonTextStyles = {
  heading: [
    globalStyles.ttHovesDemiBold10,
    globalStyles.letterSpaceOne,
    globalStyles.mB8,
    { color: colors['lightTheme'].secondaryBlack },
  ],
  body: [
    globalStyles.ttHovesRegular12,
    globalStyles.mB8,
    { color: colors['lightTheme'].darkGrey },
  ],
};

export const UploadProductScreen: React.FC<
  BuyerToSellerStackNavProps<'UploadProductScreen'>
> = ({ navigation }) => {
  const [mediafile, setMediafile] = useState<MediaFile | null>(null);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const [productVariantsData, setProductVariantsData] = useState<
    ProductVariantStateData[]
  >([]);
  const [postBulkProducts, bulkProductsResponse] = useBulkUploadMutation();
  const workspaceDetails = useAppSelector(getWorkspace);
  console.log('workspaceDetails=-=-=-=-=-=-=-=<>>>', workspaceDetails?.code);
  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  function csvToArray(csvString: string) {
    const lines = csvString.trim().split('\n');
    const headers = lines[0].split(',');

    return lines.slice(1).map((line) => {
      const values = line.split(',');
      const obj: Record<string, string> = {};
      headers.forEach((header, index) => {
        obj[header.trim()] = values[index].trim();
      });
      return obj;
    });
  }

  const CSVDataToProductVariantStateData = (
    dataArray: any[]
  ): ProductVariantStateData[] => {
    return dataArray.map((item, index) => ({
      name: item['Product Name'] || '',
      shortName: item['Product Name'] || '',
      shortDescription: item['Description'] || '',
      sku: item['SKU Code'] || '',
      id: index + 1,
      productId: index + 1,
      taxCategoryCodes: item['Tax Category'] || '',
      packSize: Number(item['Pack Size']) || 1,
      productVariantId: index + 1,
      minOrderQty: Number(item['Min Order Quantity']) || 0,
      maxOrderQty: Number(item['Max Order Quantity']) || 0,
      quantity: Number(item['Quantity']) || 1,
      MRP: Number(item['MRP']) || 0,
      PTR: Number(item['Buyer Price']) || 0,
      manufacturingDate: item['Manufacturing Date']
        ? item['Manufacturing Date']
        : null,
      expiryDate: item['Expiry Date'] ? item['Expiry Date'] : null,
      productVariantPrice: Number(item['Seller Price']) || 0,
      price: Number(item['Seller Price']) || 0,
      expiryBeforeAfter: item['Expiry Before/After'] || '',
      expiryPeriod: item['Expiry Period'] || '',
      baseUnitOfMeasurement: item['Base Unit of Measurement'] || '',
      quantityMultiplier: Number(item['Quantity Multiplier']) || 1,
      currentStock: item['Current Stock'] || '',
      cfaInventory: item['CFA Inventory'] || '',
      sales: item['Sales'] || '',
      inventoryDays: item['Inventory Days'] || '',
      sortOrder: item['Sort Order'] || '',
      shelfLife: item['Shelf Life'] || '',
      conditions: item['Conditions'] || '',
      warrantyInformation: item['Warranty Information'] || '',
      grossWeight: item['Gross Weight'] || 0,
      netWeight: item['Net Weight'] || 0,
      volume: item['Volume'] || 0,
      cfa: item['CFA'] || '',
      upcCode: item['UPC Code'] || '',
      hsnCode: item['HSN Code'] || '',
      headDivisionCode: item['Head Division Code'] || '',
      divisionCode: item['Division Code'] || '',
    }));
  };

  const onUploadFile = async () => {
    try {
      const response = await DocumentPicker.pickSingle({
        presentationStyle: 'fullScreen',
        type: ['text/comma-separated-values', 'text/csv'],
      });
      const file = {
        path: response?.uri,
        type: String(response?.type),
        name: String(response?.name),
      };
      const fileData = await ReactNativeBlobUtil.fs.readFile(
        response?.uri,
        Encoding.UTF
      );

      const dataArray = csvToArray(fileData);

      const convertedData = CSVDataToProductVariantStateData(dataArray);
      setProductVariantsData(convertedData);
      setMediafile(file);
    } catch (error) {
      dispatch(
        showToast({
          message: Strings.SOMETHING_WENT_WRONG,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  };

  const onUploadProductPress = () => {
    const records = productVariantsData.map((product) => {
      let divisionCFACodes = [];

      if (!Array.isArray(product?.cfa)) {
        if (product?.cfa?.length) {
          product?.cfa?.split(',')?.forEach((cfaCode) => {
            divisionCFACodes.push({
              cfaCode: cfaCode,
              divisionCode: product?.divisionCode,
              isActive: true,
            });
          });
        } else {
          divisionCFACodes.push({
            divisionCode: product?.divisionCode,
            isActive: true,
          });
        }
      } else {
        divisionCFACodes = product?.cfa?.map((cfa, index) => {
          let cfaMoq = null;

          if (Array.isArray(product?.minOrderQty)) {
            cfaMoq = product?.minOrderQty?.[index] || 1;
          } else {
            cfaMoq = product?.minOrderQty || 1;
          }

          return {
            cfaCode: cfa?.fulfillmentLocationCode,
            divisionCode: product?.divisionCode,
            isActive: true,
            ...(cfaMoq ? { minOrderQty: cfaMoq } : {}),
          };
        });
      }

      return {
        parentSku: product.sku,
        name: product.name,
        productVariants: [
          {
            name: product.name,
            sku: product.sku,
            sortOrder: product.sortOrder || 0,
            shortName: product.shortName,
            shortDescription: product.shortDescription,
            taxCategoryCode: product.taxCategoryCodes,
            hsnCode: product.hsnCode,
            enabled: true,
            baseUom: product.baseUnitOfMeasurement,
            packSize: product.packSize,
            minOrderQty: product.minOrderQty,
            maxOrderQty: product.maxOrderQty,
            qtyMultiplier: product.quantityMultiplier,
            grossWeight: product.grossWeight || 0,
            netWeight: product.netWeight || 0,
            volume: product.volume || 0,
            warrentyInformation: product.warrantyInformation || '',
            condition: product.conditions || '',
            facets: [],
            MRP: product.MRP * 100,
            PTR: product.PTR * 100,
            price: product.productVariantPrice * 100,
            upcCode: product.upcCode || '',
            stock: product.currentStock || 0,
            ZINS: false,
            listPrice: product.price * 100,
            sales: product.sales || 0,
            minRemShelfLife: 0,
            expiryDate: product.expiryDate.split('-').reverse().join('-'),
            manufacturingDate: product.manufacturingDate
              .split('-')
              .reverse()
              .join('-'),
            bestBeforeOrAfter: product.expiryBeforeAfter,
            bestAfter: `${product.expiryPeriod} Months`,
            ean: '',
            erpId: '',
            erpUOM: '',
            erpPriceUOM: '',
            quantity: product.quantity,
          },
        ],
        customFields: {},
        productAttributes: [
          {
            baseUom: product.baseUnitOfMeasurement,
            packSize: product.packSize,
          },
        ],
        divisionCFACodes: divisionCFACodes,
      };
    });

    postBulkProducts({
      entity: 'PRODUCT_MASTER',
      records: records,
      companyCode: workspaceDetails?.code,
      fileName: mediafile?.name ?? '',
      workspaceId: workspaceDetails?.id,
    });
  };

  useEffect(() => {
    if (bulkProductsResponse.isSuccess && bulkProductsResponse.data) {
      navigation.navigate(ZONOAPPROUTES.SELECT_PRODUCT_SCREEN);
    }
    if (bulkProductsResponse.isError) {
      dispatch(
        showToast({
          message:
            'Error while uploading products please check the product details',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [bulkProductsResponse]);

  const handlePriceChange = (productVariantId: number, newPrice: number) => {
    setProductVariantsData((prevData) => {
      return prevData.map((variant) => {
        if (variant.productVariantId === productVariantId) {
          return {
            ...variant,
            productVariantPrice: newPrice,
          };
        }
        return variant;
      });
    });
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.UPLOAD_PRODUCT}
        onCrossPress={handleGoBack}
        subHeaderText={`${Strings.CAMPAIGN} / ${Strings.CREATE_CAMPAIGN}`}
      />
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        extraScrollHeight={250}
        enableAutomaticScroll={true}
      >
        <ScrollView contentContainerStyle={[globalStyles.pB80]}>
          <View style={[globalStyles.p16]}>
            <Text style={[commonTextStyles.heading]}>
              {Strings.UPLOAD_PRODUCTS_FROM_FILE}
            </Text>
            <Text style={[commonTextStyles.body, globalStyles.mB12]}>
              {Strings.ACCEPTED_FILE_FORMAT}
            </Text>

            {!isEmpty(mediafile) && !isNull(mediafile) ? (
              <SelectedCSVViewComponent
                onCrossPress={() => {
                  setMediafile(null);
                  setProductVariantsData([]);
                }}
              />
            ) : (
              <UploadFileView
                onUploadFilePress={onUploadFile}
                title={Strings.UPLOAD_FILE}
              />
            )}

            <Text style={[commonTextStyles.heading, globalStyles.mT24]}>
              {Strings.ADD_NEW_PRODUCT}
            </Text>
            <Text style={[commonTextStyles.body]}>
              {Strings.ENTER_PRODUCT_DETAILS}
            </Text>

            <AddItemsView
              onAddItemsViewPress={() => {}}
              containerStyle={{ ...globalStyles.flexRowAlCenterJcSpaceBetn }}
              title={Strings.ADD_PRODUCTS}
              subHeading={Strings.FILL_OUT_INFO}
              titleStyle={{ color: colors['lightTheme'].secondaryBlack }}
              iconViewStyle={{
                ...globalStyles.p4,
                backgroundColor: colors['lightTheme'].lightIceBlue,
              }}
              subHeadingStyle={{
                ...globalStyles.mT4,
                maxWidth: ACTUAL_WIDTH * 0.65,
              }}
              titleViewStyle={{ marginLeft: -20 }}
              needRightArrow
            />
          </View>

          {productVariantsData?.map((item, index) => {
            return (
              <View key={index}>
                <ProductListItem
                  item={item}
                  index={index}
                  isSelected
                  onPriceChange={handlePriceChange}
                />
              </View>
            );
          })}
        </ScrollView>
      </KeyboardAwareScrollView>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft16,
          globalStyles.posRight16,
          globalStyles.posBottom20,
        ]}
      >
        <GradientButton
          onPress={onUploadProductPress}
          text={`${Strings.UPLOAD_PRODUCT}s`}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={productVariantsData?.length === 0}
          isLoading={bulkProductsResponse.isLoading}
        />
      </View>
    </View>
  );
};
