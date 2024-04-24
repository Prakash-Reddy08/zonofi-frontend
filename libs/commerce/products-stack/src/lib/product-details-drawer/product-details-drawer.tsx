import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  facetDataObj,
  FacetListObj,
  FacetName,
  getFacetsData,
  getPrincipalWorkspaceDetails,
  ProductDetailsInputData,
  ProductsFacetValue,
  showToast,
  useAppSelector,
  useGetProductsBySKUIdsMutation,
  useLazyGetTaxCategoryQuery,
  usePostProductDetailsMutation,
  useLazyGetDivisionsQuery,
  useAddDivisionsToProductMutation,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  DropDownOptions,
  ErrorVariants,
  TabNavigator,
  SelectDropDown,
  ThemeContext,
  titleTruncate,
  DrawerTab,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { StyleSheet, TouchableOpacity, View, Text, Modal } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import CreateProductHeader from '../create-product-header/create-product-header';
import ProductDetailsHeader from '../product-details-header/product-details-header';
import ProductDetails from '../product-details/product-details';
import ProductInventory from '../product-inventory/product-inventory';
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
  MRP: '',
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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [productDetails, setProductDetails] =
    useState<ProductDetailsInputData>(emptyState);
  const [productData, setProductData] =
    useState<ProductDetailsInputData>(emptyState);
  const [isCreate, setIsCreate] = useState(false);
  const [postProduct, submitPostProduct] = usePostProductDetailsMutation();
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
  const [facetId, setFacetId] = useState(0);
  const [facetValueId, setFacetValueId] = useState(0);
  const [fetchTaxCategories, tax] = useLazyGetTaxCategoryQuery();
  const [post, submitResponse] = useGetProductsBySKUIdsMutation();
  const [isValid, setIsValid] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const facetData = useAppSelector(getFacetsData);
  const [postDivisionsToProduct, addDivisionsToProductResponse] =
    useAddDivisionsToProductMutation();
  const [fetchDivisions] = useLazyGetDivisionsQuery();
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [initialDivisions, setInitialDivisions] = useState<DropDownOptions[]>(
    []
  );

  useEffect(() => {
    fetchTaxCategories(selectedPrincipal?.sellerId ?? workspaceId);
  }, []);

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
          // {
          //   ...productData,
          //   name: productData?.title,
          //   sku: productData?.sku,
          //   shortName: productData?.shortTitle,
          //   shortDescription: productData?.description,
          //   listPrice: Number(productData?.price) * 100,
          //   taxCategoryId: productData?.taxCategory,
          //   ean: productData?.upc,
          //   hsnCode: productData?.hsn,
          //   warrentyInformation: productData?.warranty,
          //   facets: facets,
          // },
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
    fetchDivisions({ workspaceId: selectedPrincipal.sellerId });
  }, []);

  useEffect(() => {
    if (submitPostProduct?.isSuccess && submitPostProduct?.data) {
      selectedDivisions?.length > 0 &&
        postDivisionsToProduct({
          body: {
            divisionIds: selectedDivisions,
            productVariantIds:
              submitPostProduct?.data?.product?.variants?.map((x) => x?.id) ??
              [],
          },
          workspaceId: selectedPrincipal.sellerId,
        });
    }
  }, [submitPostProduct?.isSuccess]);

  useEffect(() => {
    if (
      (submitPostProduct?.isSuccess &&
        addDivisionsToProductResponse.isUninitialized) ||
      addDivisionsToProductResponse.isSuccess
    ) {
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
      setFacetEdit(false);
      isValid && setProductData(emptyState);
    } else {
      setFacetEdit(true);
    }
  }, [addDivisionsToProductResponse, submitPostProduct]);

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
        MRP: (data?.MRP / 100).toFixed(2) ?? '-',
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
        tax?.data?.taxCategory?.map((item) => {
          return { mainText: item?.name ?? '', id: item?.id.toString() ?? '' };
        })
      );
    }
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

  useEffect(() => {
    if (selectedId === 0) {
      setProductData(emptyState);
    }
  }, [selectedId]);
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
            selectedId={selectedId}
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
              <Icon
                name="inbox"
                type="antdesign"
                color={colors.mediumAquamarine.color}
                size={24}
              />
            ) : (
              <Icon
                name="inbox"
                type="antdesign"
                color={theme.text.primary}
                size={24}
              />
            )
          }
        />
      ),
      tabView: (
        <View style={styles.margin}>
          {facetDataVariable?.map((obj) => {
            const limit =
              selectedFacetData?.filter((x) => x.id === obj.id.toString())[0]
                ?.limit ?? 2;
            return (
              <View style={styles.rowStyle2}>
                <View style={styles.borderStyle}>
                  <Text style={styles.text}>Name</Text>
                  <Text
                    style={[
                      styles.text2,
                      {
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    {obj.name}
                  </Text>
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
                <View style={styles.subContainer}>
                  <View style={styles.icon}>
                    <Icon
                      type={'feather'}
                      name={'edit-2'}
                      size={11}
                      color={theme.text.primary}
                      onPress={() => setVisible(obj.id.toString())}
                      style={{ alignSelf: 'center' }}
                    />
                  </View>
                  <View style={styles.icon}>
                    <Icon
                      type={'antdesign'}
                      name={'delete'}
                      size={11}
                      color={theme.text.primary}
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
            <View style={[styles.dropDown, { marginRight: '2%' }]}>
              <SelectDropDown
                title={'Name'}
                optionList={FACET_LIST}
                multiSelect={false}
                enableSearch={true}
                onSelect={onSelectFacetList}
                initialValue={resetValues}
              />
            </View>
            <View style={styles.dropDown}>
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
              style={{ alignSelf: 'center', marginLeft: '2%' }}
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
  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          closeDrawer();
          setFacetEdit(false);
          setProductData(emptyState);
        }}
        direction="right"
        style={
          // styles.drawer,
          {
            backgroundColor: theme.drawer.background,
            width: '35%',
            // backgroundColor: colors.darkGunmetal.color,
            zIndex: 999999,
            // paddingHorizontal: '3%',
          }
        }
        overlayOpacity={0.2}
      >
        <View style={[styles.flex, { backgroundColor: theme.drawer.header }]}>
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
              <Text
                style={[
                  styles.regular,
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                {productDetails?.title}
              </Text>
            </View>
          ) : (
            <>
              {!editableView ? (
                <View style={styles.productName}>
                  <Text
                    style={[
                      styles.regular,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    {productDetails?.title}
                  </Text>
                </View>
              ) : (
                <View style={styles.productName}>
                  <Text
                    style={[
                      styles.regular,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    {productDetails?.title}
                  </Text>
                </View>
              )}
            </>
          )}
        </View>
        <View
          style={[
            styles.container,
            { backgroundColor: theme.drawer.background },
          ]}
        >
          <TabNavigator TabList={editableView ? tabs : tabs.slice(0, 2)} />
        </View>
      </Drawer>
    </Modal>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  text: {
    // ...fontConfig.default.regular,
    fontSize: 13,
    color: colors.manatee.color,
    lineHeight: 18,
  },
  container: {
    height: '78%',
    width: '92%',
    marginLeft: '2.5%',
    marginTop: '2%',
  },
  drawer: {
    width: '35%',
    // backgroundColor: colors.darkGunmetal.color,
    zIndex: 999999,
    paddingHorizontal: '3%',
  },
  productName: {
    marginLeft: '6.5%',
    marginRight: '5%',
    marginBottom: '3%',
    marginTop: '1.5%',
  },
  regular: {
    fontSize: 20,
    // ...fontConfig.default.regular,
    // color: colors.white.color,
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
    // borderType: 'solid',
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
    // color: colors.white.color,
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
    // ...fontConfig.default.regular,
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
export default ProductDetailsDrawer;
