import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  facetDataObj,
  FacetName,
  facetObj,
  getFacetsData,
  getPrincipalWorkspaceDetails,
  ProductDetailsInputData,
  ProductsFacetValue,
  showToast,
  useAppSelector,
  useGetProductsBySKUIdsMutation,
  useGetTaxCategoryQuery,
  usePostProductDetailsMutation,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  DropDownOptions,
  ErrorVariants,
  fontConfig,
  SelectDropDown,
  valueRequired,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { StyleSheet, TouchableOpacity, View, Text, Image } from 'react-native';
import { Divider, TextInput } from 'react-native-paper';
import CreateProductHeader from '../create-product-header/create-product-header';
import ProductDetailsHeader from '../product-details-header/product-details-header';
import ProductDetailsItemInfo from '../product-details-info-item/product-details-info-item';
import ProductDetailsInputItem from '../product-details-input-item/product-details-input-item';
import ProductDetailsItem from '../product-details-item/product-details-item';
import ProductFeaturesItem from '../product-features-item/product-features-item';
/* eslint-disable-next-line */

export const emptyState = {
  title: '',
  shortTitle: '',
  description: '',
  sku: '',
  upc: '',
  hsn: '',
  price: '',
  msrp: 0,
  sortOrder: 0,
  minOrderQty: 0,
  maxOrderQty: 0,
  qtyMultiplier: 0,
  warranty: '',
  condition: '',
  baseUom: '',
  packSize: 0,
  grossWeight: 0,
  netWeight: 0,
  volume: 0,
  taxCategory: 0,
  facets: [],
  taxCategoryName: '',
};
export interface ProductDetailsDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  editableView: boolean;
  selectedId: number;
  enableIcon: boolean;
  createProduct: boolean;
}

export const ProductDetailsDrawer: React.FC<ProductDetailsDrawerProps> = ({
  open,
  closeDrawer,
  editableView,
  selectedId,
  enableIcon,
  createProduct,
}) => {
  const [selected, setSelected] = useState('Details');
  const [productDetails, setProductDetails] =
    useState<ProductDetailsInputData>(emptyState);
  const [productData, setProductData] =
    useState<ProductDetailsInputData>(emptyState);
  const [isCreate, setIsCreate] = useState(false);
  const [postProduct, submitPostProduct] = usePostProductDetailsMutation();
  const [resetValues, setResetValues] = useState(false);
  const [focus, setFocus] = useState(false);
  const inputColor = focus
    ? colors.linkColor.color
    : colors.containerColor.color;
  const [selectedFacetName, setSelectedFacetName] = useState<FacetName>();
  const [selectedFacetValues, setSelectedFacetValues] = useState<
    ProductsFacetValue[]
  >([]);
  const [selectedFacetData, setSelectedFacetData] = useState<facetDataObj[]>(
    []
  );
  const [taxResponse, setTaxResponse] = useState<DropDownOptions[]>([]);
  const [facetValuesList, setFacetValuesList] = useState<DropDownOptions[]>();
  const [facets, setFacets] = useState<facetObj[]>();
  const [facetEdit, setFacetEdit] = useState(false);
  const tax = useGetTaxCategoryQuery();
  const [post, submitResponse] = useGetProductsBySKUIdsMutation();
  const [isValid, setIsValid] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const facetData = useAppSelector(getFacetsData);
  const getData = (id: number) => {
    post({
      workspaceId: selectedPrincipal.sellerId,
      body: {
        productVariantIds: [id],
      },
    });
  };
  const postProductData = (id: string) => {
    postProduct({
      workspaceId: id,
      body: {
        parentSku: productData?.sku,
        name: productData?.title,
        productVariants: [
          {
            name: productData?.title,
            sku: productData?.sku,
            sortOrder: productData?.sortOrder,
            shortName: productData?.shortTitle,
            shortDescription: productData?.description,
            listPrice: Number(productData?.price) * 100,
            taxCategoryId: productData?.taxCategory,
            // erpId: productData?.,
            // vairantCode: '00037',
            // saleUOM: 'PCS',
            ean: productData?.upc,
            hsnCode: productData?.hsn,
            baseUom: productData?.baseUom,
            packSize: productData?.packSize,
            minOrderQty: productData?.minOrderQty,
            maxOrderQty: productData?.maxOrderQty,
            qtyMultiplier: productData?.qtyMultiplier,
            grossWeight: productData?.grossWeight,
            netWeight: productData?.netWeight,
            volume: productData?.volume,
            warrentyInformation: productData?.warranty,
            condition: productData?.condition,
            // facets: facets,
            facets: [],
          },
        ],
        customFields: {},
        productAttributes: [
          {
            baseUom: '01',
            packSize: 10,
          },
        ],
      },
    });
  };

  const productCreation = () => {
    if (isValid) {
      postProductData(selectedPrincipal.sellerId);
      // closeDrawer();
    } else {
      dispatch(
        showToast({
          message: 'Please fill the mandatory fields',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  };

  useEffect(() => {
    if (submitPostProduct?.isSuccess) {
      if (createProduct) {
        dispatch(
          showToast({
            message: 'Product Edited Successfully',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      } else {
        dispatch(
          showToast({
            message: 'Product Created Successfully',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      }
      closeDrawer();
      isValid && setProductData(emptyState);
    }
  }, [submitPostProduct?.isSuccess]);

  useEffect(() => {
    editableView &&
      setTimeout(() => {
        setFacetEdit(true);
      }, 1500);
    const newFacetData = selectedFacetData?.map((x) => ({
      ...x,
      isDisabled: true,
    }));
    setSelectedFacetData(newFacetData);
  }, [editableView]);
  useEffect(() => {
    setIsValid(
      [productData?.title, productData?.sku]?.filter((x) => _.isEmpty(x))
        .length === 0 && productData?.taxCategory !== 0
    );
  }, [productData?.title, productData?.sku, productData?.taxCategory]);
  useEffect(() => {
    let facetDataList: any = [];
    let facetList: any = [];
    let id = 0;
    if (facetEdit) {
      productData?.facets?.forEach((obj) => {
        const facetvaluesList = obj?.values?.map((x) => x?.facetValue);
        const newFacetObj: any = {
          id: id?.toString(),
          name: obj?.name,
          values: facetvaluesList,
          limit: 2,
          isDisabled: true,
        };
        facetDataList?.push(newFacetObj);

        const facetValues = obj?.values?.map((x) => ({
          facetValue: x?.facetValue,
          facetValueCode: x?.facetValueCode?.toString(),
        }));
        const facetStructure = {
          name: obj?.name,
          facetCode: obj.facetCode,
          facetValues: facetValues,
        };
        facetList?.push(facetStructure);
        id += 1;
      });
      setSelectedFacetData(facetDataList);
      setFacets(facetList);
    } else {
      setSelectedFacetData([]);
      setFacets([]);
      facetDataList = [];
      facetList = [];
    }
  }, [facetEdit]);

  useEffect(() => {
    getData(selectedId);
  }, [selectedId, selectedPrincipal]);
  useEffect(() => {
    if (
      submitResponse?.data &&
      submitResponse?.data[0] &&
      submitResponse?.data[0]?.productVariants &&
      submitResponse?.data[0]?.productVariants[0]
    ) {
      setProductDetails({
        title: submitResponse?.data[0]?.productVariants[0]?.name ?? '-',
        shortTitle:
          submitResponse?.data[0]?.productVariants[0]?.shortName ?? '-',
        description:
          submitResponse?.data[0]?.productVariants[0]?.shortDescription ?? '-',
        sku: submitResponse?.data[0]?.productVariants[0]?.sku ?? '-',
        upc: submitResponse?.data[0]?.productVariants[0]?.ean ?? '-',
        hsn: submitResponse?.data[0]?.productVariants[0]?.hsnCode ?? '-',
        price:
          (submitResponse?.data[0]?.productVariants[0]?.price / 100).toFixed(
            2
          ) ?? '-',
        // msrp: 0,
        sortOrder: submitResponse?.data[0]?.productVariants[0]?.sortOrder ?? 0,
        minOrderQty:
          submitResponse?.data[0]?.productVariants[0]?.minOrderQty ?? 0,
        maxOrderQty:
          submitResponse?.data[0]?.productVariants[0]?.maxOrderQty ?? 0,
        qtyMultiplier:
          submitResponse?.data[0]?.productVariants[0]?.qtyMultiplier ?? 0,
        warranty:
          submitResponse?.data[0]?.productVariants[0]?.warrentyInformation ??
          '-',
        condition:
          submitResponse?.data[0]?.productVariants[0]?.condition ?? '-',
        baseUom: submitResponse?.data[0]?.productVariants[0]?.baseUom ?? '-',
        packSize: submitResponse?.data[0]?.productVariants[0]?.packSize ?? 0,
        grossWeight:
          submitResponse?.data[0]?.productVariants[0]?.grossWeight ?? 0,
        netWeight: submitResponse?.data[0]?.productVariants[0]?.netWeight ?? 0,
        volume: submitResponse?.data[0]?.productVariants[0]?.volume ?? 0,
        taxCategory:
          submitResponse?.data[0]?.productVariants[0]?.taxCategory?.id ?? 0,
        taxCategoryName:
          submitResponse?.data[0]?.productVariants[0]?.taxCategory?.name ?? '-',
        facets: submitResponse?.data[0]?.productVariants[0]?.facets ?? [],
      });
      setProductData({
        title: submitResponse?.data[0]?.productVariants[0]?.name ?? '-',
        shortTitle:
          submitResponse?.data[0]?.productVariants[0]?.shortName ?? '-',
        description:
          submitResponse?.data[0]?.productVariants[0]?.shortDescription ?? '-',
        sku: submitResponse?.data[0]?.productVariants[0]?.sku ?? '-',
        upc: submitResponse?.data[0]?.productVariants[0]?.ean ?? '-',
        hsn: submitResponse?.data[0]?.productVariants[0]?.hsnCode ?? '-',
        price:
          (submitResponse?.data[0]?.productVariants[0]?.price / 100).toFixed(
            2
          ) ?? '-',
        // msrp: 0,
        sortOrder: submitResponse?.data[0]?.productVariants[0]?.sortOrder ?? 0,
        minOrderQty:
          submitResponse?.data[0]?.productVariants[0]?.minOrderQty ?? 0,
        maxOrderQty:
          submitResponse?.data[0]?.productVariants[0]?.maxOrderQty ?? 0,
        qtyMultiplier:
          submitResponse?.data[0]?.productVariants[0]?.qtyMultiplier ?? 0,
        warranty:
          submitResponse?.data[0]?.productVariants[0]?.warrentyInformation ??
          '-',
        condition:
          submitResponse?.data[0]?.productVariants[0]?.condition ?? '-',
        baseUom: submitResponse?.data[0]?.productVariants[0]?.baseUom ?? '-',
        packSize: submitResponse?.data[0]?.productVariants[0]?.packSize ?? 0,
        grossWeight:
          submitResponse?.data[0]?.productVariants[0]?.grossWeight ?? 0,
        netWeight: submitResponse?.data[0]?.productVariants[0]?.netWeight ?? 0,
        volume: submitResponse?.data[0]?.productVariants[0]?.volume ?? 0,
        taxCategoryName:
          submitResponse?.data[0]?.productVariants[0]?.taxCategory?.name ?? '-',
        taxCategory:
          submitResponse?.data[0]?.productVariants[0]?.taxCategory?.id ?? 0,
        facets: submitResponse?.data[0]?.productVariants[0]?.facets ?? [],
      });
      setIsCreate(false);
    } else {
      setProductData(emptyState);
      setIsCreate(true);
    }
  }, [submitResponse?.data]);
  const taxCategory = () => {
    if (tax && tax?.data) {
      setTaxResponse(
        tax?.data?.map((item) => {
          return { mainText: item?.name ?? '', id: item?.id.toString() ?? '' };
        })
      );
    }
  };

  const onSelectTaxCategory = (id: string) => {
    const tax = taxResponse?.find((x) => x.id == id)?.mainText;
    setProductData({
      ...productData,
      taxCategory: Number(id),
      taxCategoryName: tax,
    });
    // dispatch(updateSelectedScheme(SCHEMES_LIST[Number(id)]));
  };
  useEffect(() => {
    if (tax.isSuccess && tax.data) taxCategory();
  }, [tax]);

  const FACET_LIST = facetData?.map((item) => {
    return { mainText: item?.name, id: item?.id.toString() };
  });
  const setFacetValues = (value: string) => {
    const facetValue = facetValuesList?.filter((x) => x?.id === value)[0];
    const isIncludes = selectedFacetValues?.some(
      (x) => x?.id === Number(facetValue?.id)
    );

    if (isIncludes) {
      const newFacetValues = selectedFacetValues?.filter(
        (x) => x?.id !== Number(facetValue?.id)
      );
      setSelectedFacetValues(newFacetValues);
    } else if (value) {
      setSelectedFacetValues([
        ...selectedFacetValues,
        { facetValue: facetValue?.mainText ?? '', id: Number(facetValue?.id) },
      ]);
    }
  };

  const setFacetName = (value: string) => {
    const facet = FACET_LIST?.filter((x) => x?.id === value)[0];
    setSelectedFacetName({ name: facet?.mainText, id: Number(facet?.id) });
  };

  const setFacetData = () => {
    setResetValues(true);
    if (selectedFacetName?.name === '' || selectedFacetValues?.length === 0) {
      return;
    }
    const isIncludedName = selectedFacetData?.some(
      (x) => x?.name === selectedFacetName?.name
    );
    const included = facets?.some((x) => x.name === selectedFacetName?.name);

    const valuesList = selectedFacetValues?.map((x) => x?.id);
    const facet = facetData?.filter(
      (x) => x?.id === selectedFacetName?.id
    )?.[0];
    const facetValues = facet?.values?.map(
      (x) => {
        if (valuesList?.includes(x?.id)) {
          return {
            facetValue: x?.facetValue,
            facetValueCode: x?.facetValueCode?.toString(),
          };
        } else {
          return;
        }
      }
      // valuesList?.includes(x?.id)
      //   ? {
      //       facetValue: x?.facetValue??'',
      //       facetValueCode: x?.facetValueCode?.toString()??'',
      //     }
      //   : {}
      // valuesList?.includes(x?.id)
      //   && {
      //       facetValue: x?.facetValue,
      //       facetValueCode: x?.facetValueCode?.toString(),
      //     }
    );
    const facetValuesList = !_.isUndefined(facetValues)
      ? facetValues?.filter((x) => x?.facetValue)
      : [];
    if (included) {
      const newFacets = facets?.map((obj) => {
        if (obj?.name === selectedFacetName?.name) {
          return { ...obj, facetValues: facetValuesList };
        }
        return obj;
      });
      setFacets(newFacets);
    } else {
      const facetStructure = {
        name: selectedFacetName?.name,
        facetCode: facet?.facetCode?.toString(),
        facetValues: facetValuesList,
      };
      setFacets([...facets, facetStructure]);
    }

    const facetvaluesList = selectedFacetValues.map((x) => x.facetValue);

    if (isIncludedName) {
      const newSelectedFacetData = selectedFacetData.map((obj) => {
        if (obj?.name === selectedFacetName?.name) {
          const values = [...facetvaluesList, ...obj.values]?.filter(
            (each, index, array) => array?.indexOf(each) === index
          );
          return { ...obj, values };
        }
        return obj;
      });
      setSelectedFacetData(newSelectedFacetData);
    } else {
      const newFacetObj: any = {
        id: (selectedFacetData?.length + 1).toString(),
        name: selectedFacetName?.name,
        values: facetvaluesList,
        limit: 2,
        isDisabled: true,
      };

      setSelectedFacetData([...selectedFacetData, newFacetObj]);
    }
    setSelectedFacetValues([]);
    setSelectedFacetName({ name: '', id: 0 });
  };

  const viewData = [
    {
      heading: 'Description',
      content: <Text style={styles.text}>{productDetails?.description}</Text>,
    },
    {
      heading: 'Identifiers',
      content: (
        <View style={styles.identifiers}>
          <ProductDetailsItemInfo
            title={'SKU CODE'}
            value={productDetails?.sku}
          />
          <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
          <ProductDetailsItemInfo
            title={'HSN CODE'}
            value={productDetails?.hsn}
          />
        </View>
      ),
    },
    {
      heading: 'Pricing',
      content: (
        <View style={styles.pricing}>
          <ProductDetailsItemInfo
            title={'PRICE'}
            value={`₹${productDetails?.price}`}
          />
          <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
          <ProductDetailsItemInfo
            title={'Tax Code'}
            value={productDetails?.taxCategoryName}
          />
        </View>
      ),
    },
    {
      heading: 'Features',
      content: (
        <View>
          {
            // productDetails?.facets?.length > 0 ? (
            productDetails?.facets?.map((item) => {
              return (
                <ProductFeaturesItem
                  domain={item?.name}
                  domainValue={item?.values
                    ?.map((x) => x?.facetValueCode)
                    .join(', ')}
                />
              );
            })
            // ) : (
            // <ProductFeaturesItem domain={'-'} domainValue={'-'} />
            // )
          }
        </View>
      ),
    },
  ];

  const dummyData = [
    {
      heading: 'Product Information',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Title'}
              initialValue={productData?.title ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, title: text })
              }
              validation={[valueRequired]}
            />
            <ProductDetailsInputItem
              label={'Short Title'}
              initialValue={productData?.shortTitle ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, shortTitle: text })
              }
            />
          </View>
          <View style={styles.MainContainer}>
            <TextInput
              style={[
                styles.TextInputStyleClass,
                {
                  borderColor: inputColor,
                },
              ]}
              onFocus={() => setFocus(true)}
              underlineColorAndroid="transparent"
              label={<Text style={styles.labelStyle}>Enter Description</Text>}
              selectionColor={colors.zonoWhite.color}
              numberOfLines={10}
              multiline={true}
              value={productData?.description ?? '-'}
              onChangeText={(text: any) =>
                setProductData({ ...productData, description: text })
              }
              underlineColor="transparent"
              theme={{
                colors: {
                  primary: 'transparent',
                  text: colors.white.color,
                  accent: 'transparent',
                  background: 'transparent',
                  placeholder: 'rgba(255, 255, 255, 0.5)',
                },

                fonts: {
                  regular: styles.inputFontStyle,
                },
              }}
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Identifiers',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'SKU'}
              initialValue={productData?.sku ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, sku: text })
              }
              disabled={selectedId !== 0}
              validation={[valueRequired]}
            />
            <ProductDetailsInputItem
              label={'UPC'}
              initialValue={productData?.upc ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, upc: text })
              }
            />
          </View>
          <ProductDetailsInputItem
            label={'HSN Code'}
            initialValue={productData?.hsn ?? '-'}
            onChangeText={(text) =>
              setProductData({ ...productData, hsn: text })
            }
          />
        </View>
      ),
    },
    {
      heading: 'Pricing',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Price'}
              initialValue={productData?.price ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, price: text })
              }
            />
            <ProductDetailsInputItem
              label={'MSRP'}
              initialValue={productData?.msrp?.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, msrp: text })
              }
            />
          </View>
          <View style={styles.dropDown}>
            <SelectDropDown
              title={'TAX Code'}
              optionList={taxResponse}
              multiSelect={false}
              initialValue={taxResponse?.filter(
                (x) => x?.id === productData?.taxCategory.toString()
              )}
              onSelect={onSelectTaxCategory}
            />
          </View>
        </View>
      ),
    },
  ];

  const viewListing = [
    {
      heading: 'Product Attributes',
      content: (
        <View style={styles.attribute}>
          <View style={styles.justify}>
            <View style={styles.margin}>
              <ProductDetailsItemInfo
                title={'Sort Order'}
                value={productDetails?.sortOrder}
              />
            </View>
            <ProductDetailsItemInfo
              title={'Min Order Qty'}
              value={productDetails?.minOrderQty}
            />
          </View>
          <View style={styles.justify}>
            <ProductDetailsItemInfo
              title={'Max Order Qty'}
              value={productDetails?.maxOrderQty}
            />
            <ProductDetailsItemInfo
              title={'Qty Multiplier'}
              value={productDetails?.qtyMultiplier}
            />
          </View>
          <View style={styles.justify}>
            <ProductDetailsItemInfo
              title={'Warranty'}
              value={productDetails?.warranty}
            />
            <ProductDetailsItemInfo
              title={'Condition'}
              value={productDetails?.condition}
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Base Unit And Pack Size',
      content: (
        <View style={styles.baseUnit}>
          <ProductDetailsItemInfo
            title={'Base UOM'}
            value={productDetails?.baseUom}
          />
          <ProductDetailsItemInfo
            title={'Pack Size'}
            value={productDetails?.packSize}
          />
          <ProductDetailsItemInfo title={''} value={''} />
        </View>
      ),
    },
    {
      heading: 'Shipping & Sizing',
      content: (
        <View style={styles.shipping}>
          <ProductDetailsItemInfo
            title={'Gross Weight'}
            value={productDetails?.grossWeight}
          />
          <ProductDetailsItemInfo
            title={'Net Weight'}
            value={productDetails?.netWeight}
          />
          <ProductDetailsItemInfo
            title={'Volume'}
            value={productDetails?.volume}
          />
        </View>
      ),
    },
  ];
  const listingData = [
    {
      heading: 'Product Attributes',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Sort Order'}
              initialValue={productData?.sortOrder.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, sortOrder: text })
              }
            />
            <ProductDetailsInputItem
              label={'Min Order Qty'}
              initialValue={productData?.minOrderQty.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, minOrderQty: text })
              }
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Max Order Qty'}
              initialValue={productData?.maxOrderQty.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, maxOrderQty: text })
              }
            />
            <ProductDetailsInputItem
              label={'Qty Multiplier'}
              initialValue={productData?.qtyMultiplier.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, qtyMultiplier: text })
              }
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Warranty Information'}
              initialValue={productData?.warranty ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, warranty: text })
              }
            />
            <ProductDetailsInputItem
              label={'Condition'}
              initialValue={productData?.condition ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, condition: text })
              }
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Base Unit And Pack Size',
      content: (
        <View style={styles.rowStyle}>
          <ProductDetailsInputItem
            label={'Base UOM'}
            initialValue={productData?.baseUom ?? '-'}
            onChangeText={(text: any) =>
              setProductData({ ...productData, baseUom: text })
            }
          />
          <ProductDetailsInputItem
            label={'Pack Size'}
            initialValue={productData?.packSize.toString() ?? '-'}
            onChangeText={(text: any) =>
              setProductData({ ...productData, packSize: text })
            }
          />
        </View>
      ),
    },
    {
      heading: 'Shipping & Sizing',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Gross Weight'}
              initialValue={productData?.grossWeight}
              onChangeText={(text: any) =>
                setProductData({ ...productData, grossWeight: text })
              }
            />
            <ProductDetailsInputItem
              label={'Net Weight'}
              initialValue={productData?.netWeight}
              onChangeText={(text: any) =>
                setProductData({ ...productData, netWeight: text })
              }
            />
          </View>
          <ProductDetailsInputItem
            label={'Volume'}
            initialValue={productData?.volume}
            onChangeText={(text: any) =>
              setProductData({ ...productData, volume: text })
            }
          />
        </View>
      ),
    },
  ];
  // const FacetData = [
  //   {
  //     heading: 'Add Facets',
  //     content: (
  //       <View>
  //         {facetDataVariable?.map((obj) => {
  //           const limit =
  //             selectedFacetData?.filter((x) => x.id === obj.id.toString())[0]
  //               ?.limit ?? 2;
  //           const toggleValues = (id) => {
  //             const limit = selectedFacetData?.filter((x) => x.id === id)[0]
  //               .limit;
  //             if (limit === 2) {
  //               const newFacetData = selectedFacetData?.map((obj) => {
  //                 if (obj.id === id) {
  //                   return { ...obj, limit: obj?.values?.length };
  //                 }
  //                 return obj;
  //               });
  //               setSelectedFacetData(newFacetData);
  //             } else {
  //               const newFacetData = selectedFacetData?.map((obj) => {
  //                 if (obj.id === id) {
  //                   return { ...obj, limit: 2 };
  //                 }
  //                 return obj;
  //               });
  //               setSelectedFacetData(newFacetData);
  //             }
  //           };
  //           const onDeleteFacetValue = (id, value, name) => {
  //             let newFacetValues;
  //             let newFacetData = selectedFacetData?.map((obj) => {
  //               if (obj.id === id) {
  //                 newFacetValues = obj.values?.filter((obj) => obj !== value);
  //                 setSelectedFacetValues(newFacetValues);
  //                 return { ...obj, values: newFacetValues };
  //               }
  //               return obj;
  //             });
  //             if (newFacetValues?.length === 0) {
  //               newFacetData = selectedFacetData?.filter((x) => x.id !== id);
  //               setSelectedFacetData(newFacetData);
  //             }
  //             setSelectedFacetData(newFacetData);
  //             let facetValues;
  //             const newFacets = facets?.map((obj) => {
  //               if (obj.name === name) {
  //                 facetValues = obj.facetValues.filter(
  //                   (x) => x.facetValue !== value
  //                 );
  //                 return { ...obj, facetValues };
  //               }
  //               return obj;
  //             });
  //             setFacets(newFacets);
  //             if (facetValues.length === 0) {
  //               const newFacets = facets?.filter((i) => i.name !== name);
  //               setFacets(newFacets);
  //             }
  //           };
  //           const onDeleteFacet = (id, name) => {
  //             const newFacetData = selectedFacetData?.filter(
  //               (x) => x.id !== id
  //             );
  //             setSelectedFacetData(newFacetData);
  //             const newFacets = facets?.filter((i) => i.name !== name);
  //             setFacets(newFacets);
  //           };
  //           const setVisible = (id) => {
  //             const newSelectedFacetData = selectedFacetData?.map((obj) => {
  //               if (obj.id === id) {
  //                 return { ...obj, isDisabled: false };
  //               }
  //               return obj;
  //             });
  //             setSelectedFacetData(newSelectedFacetData);
  //           };

  //           return (
  //             <View style={styles.rowStyle2}>
  //               <View style={styles.borderStyle}>
  //                 <Text style={styles.text}>Name</Text>
  //                 <Text style={styles.text2}>{obj.name}</Text>
  //               </View>
  //               <View style={styles.borderStyle2}>
  //                 <Text style={styles.text}>Value</Text>
  //                 {
  //                   <View
  //                     style={{
  //                       display: 'flex',
  //                       flexDirection: 'row',
  //                       maxWidth: 265,
  //                       flexWrap: 'wrap',
  //                     }}
  //                   >
  //                     {obj.values.slice(0, limit).map((item) => (
  //                       <View style={styles.facetValue}>
  //                         <Text style={styles.span1}>
  //                           {'  '}
  //                           {!_.isUndefined(item?.facetValue)
  //                             ? titleTruncate(item?.facetValue, 15)
  //                             : item}
  //                           {'  '}
  //                         </Text>
  //                         <Pressable
  //                           style={styles.span2}
  //                           disabled={obj?.isDisabled}
  //                           onPress={() =>
  //                             onDeleteFacetValue(obj.id, item, obj.name)
  //                           }
  //                         >
  //                           <Text style={{ color: '#ffffff' }}>✖</Text>
  //                         </Pressable>
  //                       </View>
  //                     ))}
  //                     {obj?.values?.length > 2 && (
  //                       <Pressable
  //                         style={styles.toggleStyle}
  //                         onPress={() => toggleValues(obj?.id)}
  //                       >
  //                         {limit > 2 ? (
  //                           <Text style={{ color: '#ffffff' }}>-</Text>
  //                         ) : (
  //                           <Text style={{ color: '#ffffff' }}>
  //                             +{obj.values.length - 2}
  //                           </Text>
  //                         )}
  //                       </Pressable>
  //                     )}
  //                   </View>
  //                 }
  //               </View>
  //               <View
  //                 style={{ justifyContent: 'space-between', marginLeft: 10 }}
  //               >
  //                 <View
  //                   style={{
  //                     height: 24,
  //                     width: 24,
  //                     borderRadius: 12,
  //                     backgroundColor: '#9295A51A',
  //                     justifyContent: 'center',
  //                     alignItems: 'center',
  //                     alignSelf: 'center',
  //                   }}
  //                 >
  //                   <Icon
  //                     type={'feather'}
  //                     name={'edit-2'}
  //                     size={11}
  //                     color={'#FFFFFF'}
  //                     onPress={() => setVisible(obj.id)}
  //                     style={{ alignSelf: 'center' }}
  //                   />
  //                 </View>
  //                 <View
  //                   style={{
  //                     height: 24,
  //                     width: 24,
  //                     borderRadius: 12,
  //                     backgroundColor: '#9295A51A',
  //                     justifyContent: 'center',
  //                     alignItems: 'center',
  //                     alignSelf: 'center',
  //                   }}
  //                 >
  //                   <Icon
  //                     type={'antdesign'}
  //                     name={'delete'}
  //                     size={11}
  //                     color={'#FFFFFF'}
  //                     onPress={() => {
  //                       setTimeout(() => {
  //                         onDeleteFacet(obj?.id, obj?.name);
  //                       }, 500);
  //                     }}
  //                     style={{ alignSelf: 'center' }}
  //                   />
  //                 </View>
  //               </View>
  //             </View>
  //           );
  //         })}
  //         <View style={styles.rowStyle}>
  //           {/* {input.map((item) => addProduct)} */}
  //           <View style={{ marginTop: '1%', width: '46%' }}>
  //             <SelectDropDown
  //               title={'Name'}
  //               optionList={FACET_LIST}
  //               multiSelect={false}
  //               selected={selectedFacetName?.name}
  //               resetValues={resetValues}
  //               onSelect={onSelectFacetList}
  //             />
  //           </View>
  //           <View style={{ marginTop: '1%', width: '46%' }}>
  //             <SelectDropDown
  //               title={'Value'}
  //               optionList={facetValuesList}
  //               multiSelect={true}
  //               resetValues={resetValues}
  //               // setSelectedValues={setSelectedValues}
  //               onSelect={onSelectFacetValueList}
  //             />
  //           </View>
  //           <Pressable onPress={setFacetData} style={{ alignSelf: 'center' }}>
  //             <Icon
  //               type={'antdesign'}
  //               name={'pluscircle'}
  //               color={'#2D2F39'}
  //               size={24}
  //               // style={{ marginTop: '1%', }}
  //               // style={{ borderColor: '#2D2F39', borderWidth: 1 }}
  //               // onPress={addProduct}
  //             />
  //           </Pressable>
  //         </View>
  //       </View>
  //     ),
  //   },
  // ];

  const toggleSwitch = (screen: string) => {
    switch (screen) {
      case 'Details':
        return (
          <>
            {editableView ? (
              <View>
                {dummyData.map((item, key) => (
                  <ProductDetailsItem
                    key={key}
                    heading={item.heading}
                    content={item.content}
                  />
                ))}
              </View>
            ) : (
              <View>
                {viewData.map((item, key) => (
                  <ProductDetailsItem
                    key={key}
                    heading={item.heading}
                    content={item.content}
                  />
                ))}
              </View>
            )}
          </>
        );
      case 'Listing & Inventory':
        return (
          <>
            {editableView ? (
              <View>
                {listingData.map((item, key) => (
                  <ProductDetailsItem
                    key={key}
                    heading={item.heading}
                    content={item.content}
                  />
                ))}
              </View>
            ) : (
              <View>
                {viewListing.map((item, key) => (
                  <ProductDetailsItem
                    key={key}
                    heading={item.heading}
                    content={item.content}
                  />
                ))}
              </View>
            )}
          </>
        );
      case 'Facets':
        return (
          <>
            {/* {editableView ? (
                <View>
                  {FacetData.map((item, key) => (
                    <ProductDetailsItem
                      key={key}
                      heading={item.heading}
                      content={item.content}
                    />
                  ))}
                </View>
              ) : (
            <View />
             )}  */}
          </>
        );

      default:
        return (
          <View>
            {viewData.map((item, key) => (
              <ProductDetailsItem
                key={key}
                heading={item.heading}
                content={item.content}
              />
            ))}
          </View>
        );
    }
  };
  return (
    <Drawer
      open={open}
      onClose={closeDrawer}
      direction="right"
      className="bla bla bla"
      style={styles.drawer}
      overlayOpacity={0.2}
    >
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.closeDrawer}
          onPress={() => {
            closeDrawer();
            // setFacetEdit(false);
          }}
        >
          <Image source={{ uri: SVGS.CloseDrawer }} style={styles.arrowIcon} />
        </TouchableOpacity>
        <View style={styles.flex}>
          {editableView ? (
            <CreateProductHeader
              enable={enableIcon}
              create={isCreate}
              createProduct={productCreation}
              setProductData={setProductData}
              // setFacetEdit={setFacetEdit}
              isValid={isValid}
            />
          ) : (
            <ProductDetailsHeader
              closeDrawer={closeDrawer}
              // setFacetEdit={setFacetEdit}
            />
          )}
          <Divider style={styles.divider} />
          {!enableIcon ? (
            <View style={styles.productName}>
              <Text style={styles.regular}>{productDetails?.title}</Text>
            </View>
          ) : (
            <View style={styles.productName}>
              <Text style={styles.regular}></Text>
            </View>
          )}
          <View style={styles.tabView}>
            <TouchableOpacity
              onPress={() => {
                setSelected('Details');
              }}
            >
              <Text
                style={
                  selected === 'Details' ? styles.highlight : styles.medium
                }
              >
                Details
              </Text>
              {selected === 'Details' && (
                <View style={[styles.underline, { width: 43 }]}></View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setSelected('Listing & Inventory');
              }}
            >
              <Text
                style={
                  selected === 'Listing & Inventory'
                    ? styles.highlight
                    : styles.medium
                }
              >
                Listing & Inventory
              </Text>
              {selected === 'Listing & Inventory' && (
                <View style={[styles.underline, { width: 120 }]}></View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setSelected('Facets');
              }}
            >
              <Text
                style={selected === 'Facets' ? styles.highlight : styles.medium}
              >
                Facets
              </Text>
              {selected === 'Facets' && (
                <View style={[styles.underline, { width: 40 }]}></View>
              )}
            </TouchableOpacity>
          </View>
          <div
            style={{
              overflowY: 'scroll',
              overflowX: 'hidden',
              height: '88vh',
            }}
          >
            <View style={{ paddingBottom: 265, height: 'auto' }}>
              {toggleSwitch(selected)}
            </View>
          </div>
        </View>
      </View>
    </Drawer>
  );
};

const styles = StyleSheet.create({
  medium: {
    fontsize: 12,
    ...fontConfig.default.medium,
    color: colors.white.color,
  },
  highlight: {
    fontsize: 12,
    ...fontConfig.default.medium,
    color: colors.mediumAquamarine.color,
  },
  underline: {
    height: 2,
    backgroundColor: colors.mediumAquamarine.color,
    marginTop: '1%',
    borderRadius: 6,
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 13,
    color: colors.manatee.color,
    lineHeight: 18,
  },
  container: {
    diplay: 'flex',
    flexDirection: 'row',
    minHeight: '100vh',
  },
  drawer: {
    width: '35%',
    backgroundColor: colors.darkGunmetal.color,
    zIndex: 999999,
  },
  productName: {
    marginLeft: '6.5%',
    marginRight: '5%',
    marginBottom: '3%',
    marginTop: '1.5%',
  },
  tabView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: '7%',
    marginRight: '6%',
  },
  regular: {
    fontSize: 20,
    ...fontConfig.default.regular,
    color: colors.white.color,
  },
  closeDrawer: {
    alignSelf: 'center',
    flex: 1,
    maxWidth: 60,
    marginLeft: -36,
  },
  arrowIcon: {
    width: 36,
    height: 121,
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
    alignItems: 'flex-start',
  },
  MainContainer: {
    justifyContent: 'flex-start',
    marginVertical: 10,
    borderRadius: 10,
  },

  TextInputStyleClass: {
    // textAlign: 'start',
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: 'transparent',
    height: 152,
  },
  labelStyle: {
    color: colors.labelColor.grey,
    fontSize: 14,
    textAlignVertical: 'top',
  },
  inputFontStyle: {
    ...fontConfig.default.regular,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'left',
    color: colors.zonoWhite.color,
  },
  dropDown: { marginTop: '1%', width: '48%' },
  baseUnit: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#373943',
    paddingHorizontal: '3%',
    alignItems: 'center',
    paddingVertical: '3%',
    paddingRight: '10%',
  },
  shipping: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#373943',
    paddingHorizontal: '3%',
    alignItems: 'center',
    paddingVertical: '3%',
  },
  flex: { flex: 2 },
  attribute: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#373943',
    paddingHorizontal: '3%',
    paddingVertical: '3%',
  },
  identifiers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#373943',
    paddingHorizontal: '3%',
    alignItems: 'center',
    paddingVertical: '3%',
  },
  justify: {
    justifyContent: 'space-between',
  },
  pricing: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#373943',
    paddingHorizontal: '3%',
    alignItems: 'center',
    paddingVertical: '3%',
  },
  margin: { marginBottom: 20 },
});
export default ProductDetailsDrawer;
