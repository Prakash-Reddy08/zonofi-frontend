import {
  DrawerHeader,
  DrawerTab,
  SVGS,
  TabNavigator,
} from '@zonofi/commerce-design-system';
import {
  dispatch,
  facetDataObj,
  FacetListObj,
  FacetName,
  Facets,
  getFacetsData,
  getPrincipalWorkspaceDetails,
  ProductDetailsInputData,
  ProductsFacetValue,
  showToast,
  useAppSelector,
  useGetProductsBySKUIdsMutation,
  useGetTaxCategoryQuery,
  usePostProductDetailsMutation,
  useLazyGetDivisionsQuery,
  getDivisionsList,
  useAddDivisionsToProductMutation,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  DropDownOptions,
  ErrorVariants,
  fontConfig,
  SelectDropDown,
  titleTruncate,
  valueRequired,
  DropDownSearch,
  Strings,
  Button,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Image,
  Modal,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider, TextInput } from 'react-native-paper';
import CreateProductHeader from '../create-product-header/create-product-header';
import ProductDetailsHeader from '../product-details-header/product-details-header';
import ProductDetailsItemInfo from '../product-details-info-item/product-details-info-item';
import ProductDetailsInputItem from '../product-details-input-item/product-details-input-item';
import ProductDetailsItem from '../product-details-item/product-details-item';
import ProductDetails from '../product-details/product-details';
import ProductFeaturesItem from '../product-features-item/product-features-item';
import ProductInventory from '../product-inventory/product-inventory';
import ProductListing from '../product-listing/product-listing';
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

const BASEUOM: DropDownOptions[] = [
  { id: '1', mainText: 'DZ' },
  { id: '2', mainText: 'PC' },
  { id: '3', mainText: 'CSE' },
  { id: '4', mainText: 'KG' },
  { id: '5', mainText: 'GM' },
  { id: '6', mainText: 'M' },
  { id: '7', mainText: 'CM' },
  { id: '8', mainText: 'PU' },
  { id: '9', mainText: 'PCK' },
  { id: '10', mainText: 'PH' },
];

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
  const [resetValues, setResetValues] = useState<DropDownOptions[]>([]);
  const [taxResponse, setTaxResponse] = useState<DropDownOptions[]>([]);
  const [facetValuesList, setFacetValuesList] = useState<DropDownOptions[]>([]);
  const [facets, setFacets] = useState<FacetListObj[]>([]);
  const [facetEdit, setFacetEdit] = useState(false);
  const [facetList, setFacetList] = useState<Facets[]>();
  const [facetId, setFacetId] = useState(0);
  const [facetValueId, setFacetValueId] = useState(0);
  const tax = useGetTaxCategoryQuery();
  const [post, submitResponse] = useGetProductsBySKUIdsMutation();
  const [isValid, setIsValid] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const facetData = useAppSelector(getFacetsData);
  console.log(facetData, 'facetData');
  const [postDivisionsToProduct] = useAddDivisionsToProductMutation();
  const [fetchDivisions] = useLazyGetDivisionsQuery();
  const getDivisionList = useAppSelector(getDivisionsList);
  const divisionsList = getDivisionList?.map((x) => {
    return { mainText: x.name, id: x.id };
  });
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>([]);
  const [initialDivisions, setInitialDivisions] = useState<DropDownOptions[]>(
    []
  );
  const getData = (id: number) => {
    if (id !== 0) {
      post({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          productVariantIds: [id],
          includeDivisions: true,
        },
      });
    } else {
      setProductDetails(emptyState);
    }
  };
  const postProductData = (id: string) => {
    postProduct({
      workspaceId: id,
      body: {
        parentSku: productData?.sku,
        name: productData?.title,
        productVariants: [
          {
            ...productData,
            name: productData?.title,
            // sku: productData?.sku,
            // sortOrder: productData?.sortOrder,
            shortName: productData?.shortTitle,
            shortDescription: productData?.description,
            listPrice: Number(productData?.price) * 100,
            taxCategoryId: productData?.taxCategory,
            // erpId: productData?.,
            // vairantCode: '00037',
            // saleUOM: 'PCS',
            ean: productData?.upc,
            hsnCode: productData?.hsn,
            // baseUom: productData?.baseUom,
            // packSize: productData?.packSize,
            // minOrderQty: productData?.minOrderQty,
            // maxOrderQty: productData?.maxOrderQty,
            // qtyMultiplier: productData?.qtyMultiplier,
            // grossWeight: productData?.grossWeight,
            // netWeight: productData?.netWeight,
            // volume: productData?.volume,
            warrentyInformation: productData?.warranty,
            // condition: productData?.condition,
            facets: facets,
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
    selectedDivisions?.length > 0 &&
      postDivisionsToProduct({
        body: {
          divisionIds: selectedDivisions,
          productVariantIds: [selectedId],
        },
        workspaceId: selectedPrincipal.sellerId,
      });
  };

  const productCreation = () => {
    if (isValid) {
      postProductData(selectedPrincipal.sellerId);
      // closeDrawer();
    } else {
      console.log('mandatory fields');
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
    fetchDivisions({ workspaceId: selectedPrincipal.sellerId });
  }, []);

  useEffect(() => {
    if (submitPostProduct?.isSuccess) {
      if (createProduct) {
        dispatch(
          showToast({
            message: 'Product Created Successfully',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      } else {
        dispatch(
          showToast({
            message: 'Product Edited Successfully',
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
      const data = submitResponse?.data[0]?.productVariants[0];
      setProductDetails({
        title: data?.name ?? '-',
        shortTitle: data?.shortName ?? '-',
        description: data?.shortDescription ?? '-',
        sku: data?.sku ?? '-',
        upc: data?.ean ?? '-',
        hsn: data?.hsnCode ?? '-',
        price: (data?.price / 100).toFixed(2) ?? '-',
        // msrp: 0,
        sortOrder: data?.sortOrder ?? 0,
        minOrderQty: data?.minOrderQty ?? 0,
        maxOrderQty: data?.maxOrderQty ?? 0,
        qtyMultiplier: data?.qtyMultiplier ?? 0,
        warranty: data?.warrentyInformation ?? '-',
        condition: data?.condition ?? '-',
        baseUom: data?.baseUom ?? '-',
        packSize: data?.packSize ?? 0,
        grossWeight: data?.grossWeight ?? 0,
        netWeight: data?.netWeight ?? 0,
        volume: data?.volume ?? 0,
        taxCategory: data?.taxCategory?.id ?? 0,
        taxCategoryName: data?.taxCategory?.name ?? '-',
        facets: data?.facets ?? [],
      });
      setProductData({
        title: data?.name ?? '-',
        shortTitle: data?.shortName ?? '-',
        description: data?.shortDescription ?? '-',
        sku: data?.sku ?? '-',
        upc: data?.ean ?? '-',
        hsn: data?.hsnCode ?? '-',
        price: (data?.price / 100).toFixed(2) ?? '-',
        // msrp: 0,
        sortOrder: data?.sortOrder ?? 0,
        minOrderQty: data?.minOrderQty ?? 0,
        maxOrderQty: data?.maxOrderQty ?? 0,
        qtyMultiplier: data?.qtyMultiplier ?? 0,
        warranty: data?.warrentyInformation ?? '-',
        condition: data?.condition ?? '-',
        baseUom: data?.baseUom ?? '-',
        packSize: data?.packSize ?? 0,
        grossWeight: data?.grossWeight ?? 0,
        netWeight: data?.netWeight ?? 0,
        volume: data?.volume ?? 0,
        taxCategoryName: data?.taxCategory?.name ?? '-',
        taxCategory: data?.taxCategory?.id ?? 0,
        facets: data?.facets ?? [],
      });
      if (data?.division) {
        const division = data?.division ?? [];
        const ids = division?.map((x) => x.id);
        setSelectedDivisions(ids);
        setInitialDivisions(
          division?.map((x) => {
            return { mainText: x.name, id: x.id };
          })
        );
      }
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

  const onSelectBaseUOM = (id: string) => {
    const val = BASEUOM?.find((x) => x.id == id)?.mainText;
    setProductData({
      ...productData,
      baseUom: val ?? '',
    });
  };

  const onSelectTaxCategory = (id: string) => {
    const tax = taxResponse?.find((x) => x.id == id)?.mainText;
    setProductData({
      ...productData,
      taxCategory: Number(id),
      taxCategoryName: tax,
    });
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
    setResetValues([]);
    if (selectedFacetName?.name === '' || selectedFacetValues?.length === 0) {
      return;
    }
    const isIncludedName = selectedFacetData?.some(
      (x) => x?.name === selectedFacetName?.name
    );
    const included = facets?.some((x) => x.name === selectedFacetName?.name);
    const valuesList = selectedFacetValues.map((x) => x.id);
    const facet = facetData?.filter((x) => x.id === selectedFacetName?.id)?.[0];
    const facetValues = facet?.values
      ?.filter((x) => valuesList?.includes(x.id))
      .map((y) => {
        return {
          facetValue: y?.facetValue ?? '',
          facetValueCode: y?.facetValueCode?.toString() ?? '',
        };
      });
    if (included) {
      const newFacets = facets?.map((obj) => {
        if (obj?.name === selectedFacetName?.name) {
          return {
            ...obj,
            facetValues: [...obj.facetValues, ...facetValues],
          };
        }
        return obj;
      });
      setFacets(newFacets);
    } else {
      const facetStructure = {
        name: selectedFacetName?.name ?? '',
        facetCode: facet?.facetCode?.toString() ?? '',
        facetValues: facetValues,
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
      const newFacetObj: facetDataObj = {
        id: (selectedFacetData?.length + 1).toString(),
        name: selectedFacetName?.name ?? '',
        values: facetvaluesList,
        limit: 2,
        isDisabled: true,
      };

      setSelectedFacetData([...selectedFacetData, newFacetObj]);
    }
    setSelectedFacetValues([]);
    setSelectedFacetName({ name: '', id: 0 });
  };

  useEffect(() => {
    editableView &&
      setTimeout(() => {
        setFacetEdit(true);
      }, 1500);
  }, [editableView]);

  const onSelectFacetList = (id: string) => {
    setFacetId(Number(id));
    const facet = facetData?.find((x) => x?.id.toString() === id);
    if (facet) {
      setFacetValuesList(
        facet?.values?.map((item) => {
          return { mainText: item?.facetValue ?? '', id: item?.id?.toString() };
        })
      );
    }
    setResetValues([]);
    setFacetName(`${facet?.id ?? 0}`);
    setResetValues([
      {
        id: id,
        mainText:
          facetData?.find((x) => x?.id.toString() === id)?.values[0]
            .facetValue ?? '',
      },
    ]);
    setSelectedFacetValues([]);
  };

  const onSelectFacetValueList = (id: string) => {
    setFacetValueId(Number(id));
    const facetValue = facetValuesList?.find((x) => x?.id.toString() === id);
    setFacetValues(`${facetValue?.id}`);
  };

  const onSelectDivisionList = (id: string) => {
    setSelectedDivisions(
      selectedDivisions?.includes(id)
        ? selectedDivisions?.filter((x) => x !== id)
        : [...selectedDivisions, id]
    );
  };

  const facetDataVariable = facetEdit ? selectedFacetData : productData?.facets;

  const toggleValues = (id: string) => {
    const limit = selectedFacetData?.filter((x) => x.id === id)[0].limit;
    if (limit === 2) {
      const newFacetData = selectedFacetData?.map((obj) => {
        if (obj.id === id) {
          return { ...obj, limit: obj?.values?.length };
        }
        return obj;
      });
      setSelectedFacetData(newFacetData);
    } else {
      const newFacetData = selectedFacetData?.map((obj) => {
        if (obj.id === id) {
          return { ...obj, limit: 2 };
        }
        return obj;
      });
      setSelectedFacetData(newFacetData);
    }
  };

  const onDeleteFacetValue = (id: string, value: string, name: string) => {
    let newFacetValues;
    let newFacetData = selectedFacetData?.map((obj) => {
      if (obj.id === id) {
        newFacetValues = obj.values?.filter((obj) => obj !== value);
        //@ts-ignore
        setSelectedFacetValues(newFacetValues);
        return { ...obj, values: newFacetValues };
      }
      return obj;
    });
    //@ts-ignore
    if (newFacetValues?.length === 0) {
      newFacetData = selectedFacetData?.filter((x) => x.id !== id);
      setSelectedFacetData(newFacetData);
    }
    setSelectedFacetData(newFacetData);
    let facetValues;
    const newFacets = facets?.map((obj) => {
      if (obj.name === name) {
        facetValues = obj.facetValues.filter((x) => x.facetValue !== value);
        return { ...obj, facetValues };
      }
      return obj;
    });
    setFacets(newFacets);
    //@ts-ignore
    if (facetValues?.length === 0) {
      const newFacets = facets?.filter((i) => i.name !== name);
      setFacets(newFacets);
    }
  };

  const onDeleteFacet = (id: string, name: string) => {
    const newFacetData = selectedFacetData?.filter((x) => x.id !== id);
    setSelectedFacetData(newFacetData);
    const newFacets = facets?.filter((i) => i.name !== name);
    setFacets(newFacets);
  };
  const setVisible = (id: string) => {
    const newSelectedFacetData = selectedFacetData?.map((obj) => {
      if (obj.id === id) {
        return { ...obj, isDisabled: false };
      }
      return obj;
    });
    setSelectedFacetData(newSelectedFacetData);
  };

  const FacetData = [
    {
      heading: 'Add Facets',
      content: (
        <View>
          {facetDataVariable?.map((obj) => {
            const limit =
              selectedFacetData?.filter((x) => x.id === obj.id.toString())[0]
                ?.limit ?? 2;
            return (
              <View style={styles.rowStyle2}>
                <View style={styles.borderStyle}>
                  <Text style={styles.text}>Name</Text>
                  <Text style={styles.text2}>{obj.name}</Text>
                </View>
                <View style={styles.borderStyle2}>
                  <Text style={styles.text}>Value</Text>
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      maxWidth: 265,
                      flexWrap: 'wrap',
                    }}
                  >
                    {obj.values.slice(0, limit).map((item) => {
                      return (
                        <View style={styles.facetValue}>
                          <Text style={styles.span1}>
                            {_.isString(item)
                              ? item
                              : titleTruncate(item?.facetValue ?? '', 15)}
                          </Text>
                          <TouchableOpacity
                            style={styles.span2}
                            //@ts-ignore
                            disabled={obj?.isDisabled}
                            onPress={() =>
                              onDeleteFacetValue(
                                obj.id?.toString(),
                                //@ts-ignore
                                item,
                                obj.name
                              )
                            }
                          >
                            <Text style={styles.white}>✖</Text>
                          </TouchableOpacity>
                        </View>
                      );
                    })}
                    {obj?.values?.length > 2 && (
                      <TouchableOpacity
                        style={styles.toggleStyle}
                        onPress={() => toggleValues(obj?.id?.toString())}
                      >
                        {limit > 2 ? (
                          <Text style={styles.white}>-</Text>
                        ) : (
                          <Text style={styles.white}>
                            +{obj.values.length - 2}
                          </Text>
                        )}
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
                <View
                  style={{ justifyContent: 'space-between', marginLeft: 10 }}
                >
                  <View
                    style={{
                      height: 24,
                      width: 24,
                      borderRadius: 12,
                      backgroundColor: '#9295A51A',
                      justifyContent: 'center',
                      alignItems: 'center',
                      alignSelf: 'center',
                    }}
                  >
                    <Icon
                      type={'feather'}
                      name={'edit-2'}
                      size={11}
                      color={'#FFFFFF'}
                      onPress={() => setVisible(obj.id.toString())}
                      style={{ alignSelf: 'center' }}
                    />
                  </View>
                  <View
                    style={{
                      height: 24,
                      width: 24,
                      borderRadius: 12,
                      backgroundColor: '#9295A51A',
                      justifyContent: 'center',
                      alignItems: 'center',
                      alignSelf: 'center',
                    }}
                  >
                    <Icon
                      type={'antdesign'}
                      name={'delete'}
                      size={11}
                      color={'#FFFFFF'}
                      onPress={() => {
                        setTimeout(() => {
                          onDeleteFacet(obj?.id?.toString(), obj?.name);
                        }, 500);
                      }}
                      style={{ alignSelf: 'center' }}
                    />
                  </View>
                </View>
              </View>
            );
          })}
          <View style={styles.rowStyle}>
            <View style={{ marginTop: '1%', width: '46%' }}>
              <SelectDropDown
                title={'Name'}
                optionList={FACET_LIST}
                multiSelect={false}
                enableSearch={true}
                onSelect={onSelectFacetList}
                initialValue={resetValues}
              />
            </View>
            <View style={{ marginTop: '1%', width: '46%' }}>
              <SelectDropDown
                color={'#2D7D9A'}
                title={'Value'}
                optionList={facetValuesList}
                multiSelect={true}
                initialValue={resetValues}
                enableSearch={true}
                onSelect={onSelectFacetValueList}
              />
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={setFacetData}
              style={{ alignSelf: 'center' }}
            >
              <Icon
                type={'antdesign'}
                name={'pluscircle'}
                color={'#2D2F39'}
                size={24}
              />
            </TouchableOpacity>
          </View>
        </View>
      ),
    },
  ];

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
          {productDetails?.facets?.map((item) => {
            return (
              <ProductFeaturesItem
                domain={item?.name}
                domainValue={item?.values?.map((x) => x?.facetValue).join(', ')}
              />
            );
          })}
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
        <View style={[styles.rowStyle, { alignItems: 'center' }]}>
          <View style={{ width: '46%' }}>
            <SelectDropDown
              title={'Base UOM'}
              optionList={BASEUOM}
              initialValue={BASEUOM?.filter(
                (x) => x?.mainText === productData?.baseUom
              )}
              onSelect={onSelectBaseUOM}
            />
          </View>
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
              initialValue={productData?.grossWeight?.toString()}
              onChangeText={(text: any) =>
                setProductData({ ...productData, grossWeight: text })
              }
            />
            <ProductDetailsInputItem
              label={'Net Weight'}
              initialValue={productData?.netWeight?.toString()}
              onChangeText={(text: any) =>
                setProductData({ ...productData, netWeight: text })
              }
            />
          </View>
          <ProductDetailsInputItem
            label={'Volume'}
            initialValue={productData?.volume?.toString()}
            onChangeText={(text: any) =>
              setProductData({ ...productData, volume: text })
            }
          />
        </View>
      ),
    },
    {
      heading: 'Divisions',
      content: (
        <View style={{ marginTop: '1%', width: '100%' }}>
          <DropDownSearch
            color={'#2D7D9A'}
            optionList={divisionsList}
            initialValue={initialDivisions ?? []}
            onSelect={onSelectDivisionList}
            resetSelectedItems={() => setSelectedDivisions([])}
          />
        </View>
      ),
    },
  ];

  console.log(enableIcon, 'enableIcon');
  // const toggleSwitch = (screen: string) => {
  //   switch (screen) {
  //     case 'Details':
  //       return (
  //         <>
  //           {editableView ? (
  //             <View>
  //               {dummyData.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           ) : (
  //             <View>
  //               {viewData.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           )}
  //         </>
  //       );
  //     case 'Listing & Inventory':
  //       return (
  //         <>
  //           {editableView ? (
  //             <View>
  //               {listingData.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           ) : (
  //             <View>
  //               {viewListing.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           )}
  //         </>
  //       );
  //     case 'Facets':
  //       return (
  //         <>
  //           {editableView ? (
  //             <View>
  //               {FacetData.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           ) : (
  //             <View />
  //           )}
  //         </>
  //       );

  //     default:
  //       return (
  //         <View>
  //           {viewData.map((item, key) => (
  //             <ProductDetailsItem
  //               key={key}
  //               heading={item.heading}
  //               content={item.content}
  //             />
  //           ))}
  //         </View>
  //       );
  //   }
  // };

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={focus ? <img src={SVGS.FileGreen} /> : <img src={SVGS.File} />}
        />
      ),
      tabView: (
        <View style={{ width: '101%', marginLeft: '1%' }}>
          <ProductDetails
            productDetails={productDetails}
            editableView={editableView}
            setProductData={setProductData}
            productData={productData}
            taxResponse={taxResponse}
          />
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Listing & Inventory"
          icon={
            focus ? <img src={SVGS.AtSignGreen} /> : <img src={SVGS.AtSign} />
          }
        />
      ),
      tabView: (
        <View>
          <ProductInventory
            productDetails={productDetails}
            editableView={editableView}
            setProductData={setProductData}
            productData={productData}
            initialDivisions={initialDivisions}
            selectedDivisions={selectedDivisions}
            setSelectedDivisions={setSelectedDivisions}
          />
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Facets"
          icon={
            focus ? (
              <img src={SVGS.UserOutlineGreen} />
            ) : (
              <img src={SVGS.UserOutline} />
            )
          }
        />
      ),
      tabView: <ProductListing />,
    },
  ];
  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={styles.drawer}
        overlayOpacity={0.2}
      >
        <DrawerHeader
          header={Strings.PRODUCT_DETAILS}
          subHeader={!_.isEmpty(productDetails) ? productDetails?.title : ''}
          onClose={closeDrawer}
        />
        <View style={styles.container}>
          <TabNavigator TabList={editableView ? tabs : tabs.slice(0, 2)} />
          {/* <View>{enableIcon ? <TabNavigator TabList={tabs} /> : <View />}</View> */}
          {/* <TouchableOpacity
            style={styles.closeDrawer}
            onPress={() => {
              closeDrawer();
              setFacetEdit(false);
              setSelectedFacetName({ name: '', id: 0 });
            }}
          >
            <Image
              source={{ uri: SVGS.CloseDrawer }}
              style={styles.arrowIcon}
            />
          </TouchableOpacity> */}
          {/* <View style={styles.flex}>
            {editableView ? (
              <CreateProductHeader
                enable={enableIcon}
                create={isCreate}
                createProduct={productCreation}
                setProductData={setProductData}
                setFacetEdit={setFacetEdit}
                isValid={isValid}
              />
            ) : (
              <ProductDetailsHeader
                closeDrawer={closeDrawer}
                setFacetEdit={setFacetEdit}
                setSelectedFacetName={setSelectedFacetName}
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
                  style={
                    selected === 'Facets' ? styles.highlight : styles.medium
                  }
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
          </View> */}
        </View>
        {editableView && (
          <View style={styles.button}>
            <Button
              variant={'gradient'}
              text={Strings.EDIT_DETAILS}
              onPress={() => {}}
              gradientColors={Object.values(colors.blueGreenLinearGradient)}
              textStyle={styles.buttonText}
            />
          </View>
        )}
      </Drawer>
    </Modal>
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
    // paddingLeft: '3%',
    height: '78%',
    width: '92%',
    marginLeft: '2.5%',
    marginTop: '2%',
  },
  drawer: {
    width: '35%',
    backgroundColor: colors.darkGunmetal.color,
    zIndex: 999999,
    paddingHorizontal: '3%',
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
    borderColor: colors.onyx.primary,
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
    borderColor: colors.onyx.primary,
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
    borderColor: colors.onyx.primary,
    paddingHorizontal: '3%',
    paddingVertical: '3%',
  },
  identifiers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: colors.onyx.primary,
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
  span2: {
    borderLeftWidth: 1,
    borderColor: colors.white.color,
    borderType: 'solid',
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
    color: colors.white.color,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowStyle2: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 20,
  },
  borderStyle: {
    border: '1px solid #34353E',
    borderRadius: 4,
    width: 144,
    height: 'auto',
    minHeight: 50,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    marginRight: 12,
  },
  borderStyle2: {
    border: '1px solid #34353E',
    borderRadius: 4,
    minWidth: '66%',
    minHeight: 50,
    height: 'auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    flexWrap: 'wrap',
  },
  text2: {
    color: colors.white.color,
    fontSize: 18,
    ...fontConfig.default.regular,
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
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: '3%',
    paddingVertical: '1%',
    marginBottom: '2%',
  },
});
export default ProductDetailsDrawer;
