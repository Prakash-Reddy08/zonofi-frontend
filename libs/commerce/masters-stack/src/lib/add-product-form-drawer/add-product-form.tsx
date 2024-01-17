import React, { useContext, useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from '@mui/material';
import { StyleSheet } from 'react-native';
import {
  Button,
  ErrorVariants,
  Modal,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Text } from 'react-native';
import {
  Product,
  ProductVariantList,
  dispatch,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  usePostProductDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { DrawerTab, SVGS, TabNavigator } from '@zonofi/commerce-design-system';
import { WarningModal } from './warning-modal';

interface TextInputProps {
  label: string;
  name: string;
  value: string;
  required?: boolean;
}

interface SelectInputProps {
  label: string;
  name: string;
  value: string;
  items: Item[];
  required?: boolean;
}

interface Item {
  label: string;
  value: any;
}

interface ProductDetails {
  id?: number;
  productId?: number;
  productVariantId?: number;
  title: string;
  sku: string;
  description: string;
  upc: string;
  hsn: string;
  division: string;
  collection: string;
  pts: string;
  ptr: string;
  mrp: string;
  tax: string;
  uom: string;
  packSize: string;
  boxQty: string;
  currentStock: string;
  cfaInventory: string;
  sales: string;
  inventoryDays: string;
  sortOrder: string;
  minOrderQty: string;
  maxOrderQty: string;
  qtyMultiplier: string;
  expiry: string;
  conditions: string;
  zins: boolean;
  shelfLife: string;
  grossWeight: string;
  netWeight: string;
  volume: string;
}

interface AddProductFormProps {
  setFormEdited: (val: boolean) => any;
  closeDrawer: (refreshList: boolean) => void;
  selectedProductDetails: Product | undefined | null;
}

export const AddProductForm: React.FC<AddProductFormProps> = ({
  setFormEdited,
  closeDrawer,
  selectedProductDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [productDetails, setProductDetails] = useState<ProductDetails>({
    id: 0,
    productId: 0,
    productVariantId: 0,
    title: '',
    sku: '',
    description: '',
    upc: '',
    hsn: '',
    division: '',
    collection: '',
    pts: '',
    ptr: '',
    mrp: '',
    tax: '',
    uom: '',
    packSize: '',
    boxQty: '',
    currentStock: '',
    cfaInventory: '',
    sales: '',
    inventoryDays: '',
    sortOrder: '',
    minOrderQty: '',
    maxOrderQty: '',
    qtyMultiplier: '',
    expiry: '',
    conditions: '',
    zins: false,
    shelfLife: '',
    grossWeight: '',
    netWeight: '',
    volume: '',
  });
  const [isFormValid, setIsFormValid] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [createProduct, createProductResponse] =
    usePostProductDetailsMutation();

  const onChangeText = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited(true);
    setProductDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const onSelect = (e: SelectChangeEvent<string>, name: string) => {
    setFormEdited(true);
    setProductDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const textInput = ({
    label,
    name,
    value,
    required = false,
  }: TextInputProps) => {
    return (
      <TextField
        variant="outlined"
        inputProps={{ style: { fontSize: 13 } }}
        InputLabelProps={{ style: { fontSize: 13 } }}
        label={label}
        name={name}
        value={value}
        id={name}
        key={name}
        required={required}
        onChange={(e) => onChangeText(e, name)}
        style={{
          ...styles.textInput,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      />
    );
  };

  const dropDownInput = ({
    label,
    value,
    name,
    items = [],
    required,
  }: SelectInputProps) => {
    return (
      <FormControl
        style={{
          ...styles.dropdownInput,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        <InputLabel id="dropdown-label" style={{ fontSize: 13 }}>
          {label}
        </InputLabel>
        <Select
          labelId="dropdown-label"
          label={label}
          value={value}
          name={name}
          id={name}
          key={name}
          required={required}
          onChange={(e) => onSelect(e, name)}
          inputProps={{ style: { fontSize: 13 } }}
          MenuProps={{
            style: { zIndex: 99999 },
          }}
        >
          {items?.map((item) => {
            return (
              <MenuItem value={item?.value} style={{ fontSize: 13 }}>
                {item?.label}
              </MenuItem>
            );
          })}
        </Select>
      </FormControl>
    );
  };

  const blockTitle = (title: string) => {
    return (
      <Text style={{ ...styles.blockTitle, ...theme.fontConfig.bold }}>
        {title}
      </Text>
    );
  };

  const formOne = () => {
    return (
      <ScrollView style={styles.container}>
        <View style={{ ...styles.block }}>
          {blockTitle('Product Details')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'title',
              label: 'Product Title',
              value: productDetails?.title,
              required: true,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'sku',
              label: 'SKU',
              value: productDetails?.sku,
              required: true,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'description',
              label: 'Description',
              value: productDetails?.description,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'upc',
              label: 'UPC',
              value: productDetails?.upc,
            })}
            {textInput({
              name: 'hsn',
              label: 'HSN Code',
              value: productDetails?.hsn,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'division',
              label: 'Division',
              value: productDetails?.division,
            })}
            {/* {dropDownInput({
              name: 'collection',
              label: 'Collection',
              value: productDetails?.collection,
              items: [
                { label: 'Item 1', value: 'item 1' },
                { label: 'Item 2', value: 'item 2' },
                { label: 'Item 3', value: 'item 3' },
              ],
            })} */}
          </View>
        </View>
        <View style={{ ...styles.block }}>
          {blockTitle('Pricing & Tax')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'pts',
              label: 'PTS',
              value: productDetails?.pts,
              required: true,
            })}
            {textInput({
              name: 'ptr',
              label: 'PTR',
              value: productDetails?.ptr,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'mrp',
              label: 'MRP',
              value: productDetails?.mrp,
            })}
            {textInput({
              name: 'tax',
              label: 'Tax Category',
              value: productDetails?.tax,
            })}
          </View>
        </View>
        <View style={{ ...styles.block }}>
          {blockTitle('Base Unit & Pack Size')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'uom',
              label: 'Base UoM',
              value: productDetails?.uom,
            })}
            {textInput({
              name: 'packSize',
              label: 'Pack Size',
              value: productDetails?.packSize,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'boxQty',
              label: 'Box Qty',
              value: productDetails?.boxQty,
            })}
          </View>
        </View>
      </ScrollView>
    );
  };

  const formTwo = () => {
    return (
      <ScrollView style={styles.container}>
        <View style={{ ...styles.block }}>
          {blockTitle('Stock and Sales')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'currentStock',
              label: 'Current Stock',
              value: productDetails?.currentStock,
            })}

            {textInput({
              name: 'cfaInventory',
              label: 'CFA Inventory',
              value: productDetails?.cfaInventory,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'sales',
              label: 'Sales',
              value: productDetails?.sales,
            })}
            {textInput({
              name: 'inventoryDays',
              label: 'Inventory Days',
              value: productDetails?.inventoryDays,
            })}
          </View>
        </View>
        <View style={{ ...styles.block }}>
          {blockTitle('Product Attributes')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'sortOrder',
              label: 'Sort Order',
              value: productDetails?.sortOrder,
            })}
            {textInput({
              name: 'minOrderQty',
              label: 'Min Order Qty',
              value: productDetails?.minOrderQty,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'maxOrderQty',
              label: 'Max Order Qty',
              value: productDetails?.maxOrderQty,
            })}
            {textInput({
              name: 'qtyMultiplier',
              label: 'Qty Multiplier',
              value: productDetails?.qtyMultiplier,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'expiry',
              label: 'Product Expiry',
              value: productDetails?.expiry,
            })}
            {textInput({
              name: 'conditions',
              label: 'Conditions',
              value: productDetails?.conditions,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {/* {textInput({
              name: 'zins',
              label: 'ZINS',
              value: productDetails?.zins,
            })} */}
            {textInput({
              name: 'shelfLife',
              label: 'Shelf Life',
              value: productDetails?.shelfLife,
            })}
          </View>
        </View>
        <View style={{ ...styles.block }}>
          {blockTitle('Shipping & Size')}
          <View style={{ ...styles.section }}>
            {textInput({
              name: 'grossWeight',
              label: 'Gross Weight',
              value: productDetails?.grossWeight,
            })}
            {textInput({
              name: 'netWeight',
              label: 'Net Weight',
              value: productDetails?.netWeight,
            })}
          </View>

          <View style={{ ...styles.section }}>
            {textInput({
              name: 'volume',
              label: 'Volume',
              value: productDetails?.volume,
            })}
          </View>
        </View>
      </ScrollView>
    );
  };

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
      tabView: formOne(),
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
      tabView: formTwo(),
    },
  ];

  const onSubmit = () => {
    let productVariant: ProductVariantList = {
      name: productDetails?.title,
      sku: productDetails?.sku,
      sortOrder: 0,
      shortName: productDetails?.title,
      shortDescription: productDetails?.description,
      taxCategoryId: Number(productDetails?.tax),
      ean: '',
      hsnCode: productDetails?.hsn,
      baseUom: productDetails?.uom,
      packSize: Number(productDetails?.packSize),
      minOrderQty: Number(productDetails?.minOrderQty),
      maxOrderQty: Number(productDetails?.maxOrderQty),
      qtyMultiplier: Number(productDetails?.qtyMultiplier),
      grossWeight: Number(productDetails?.grossWeight),
      netWeight: Number(productDetails?.netWeight),
      volume: Number(productDetails?.volume),
      warrentyInformation: '',
      condition: '',
      facets: [],
      MRP: Number(productDetails?.mrp) * 100,
      PTR: Number(productDetails?.ptr) * 100,
      price: Number(productDetails?.pts) * 100,
      upcCode: productDetails?.upc,
      stock: Number(productDetails?.currentStock),
      ZINS: productDetails?.zins,
      listPrice: 0,
      sales: Number(productDetails?.sales),
      minRemShelfLife: Number(productDetails?.shelfLife),
    };
    if (productDetails?.id !== 0) {
      productVariant = {
        ...productVariant,
        id: productDetails?.id,
        productId: productDetails?.productId,
        productVariantId: productDetails?.productVariantId,
      };
    }
    createProduct({
      workspaceId: selectedPrincipal?.sellerId,
      body: {
        parentSku: productDetails?.sku,
        name: productDetails?.title,
        productVariants: [productVariant],
        customFields: {},
        productAttributes: [
          {
            baseUom: productDetails?.uom ?? '0',
            packSize: Number(productDetails?.packSize),
          },
        ],
      },
    });
  };

  const isBtnDisabled = useMemo(() => {
    return createProductResponse?.isLoading || !isFormValid;
  }, [createProductResponse, isFormValid]);

  useEffect(() => {
    const { title, sku, pts, collection } = productDetails;
    if (title && sku && pts) {
      setIsFormValid(true);
    } else {
      setIsFormValid(false);
    }
  }, [productDetails]);

  useEffect(() => {
    if (createProductResponse?.isSuccess) {
      if (createProductResponse?.data?.message === 'success') {
        closeDrawer(true);
        setFormEdited(false);
        if (selectedProductDetails) {
          dispatch(
            showToast({
              message: 'Product details updated!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        } else {
          dispatch(
            showToast({
              message: 'Product created successfully!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        }
      }
    } else if (createProductResponse?.isError) {
      setErrorModal({
        show: true,
        message: (createProductResponse?.error as any)?.data?.message,
      });
    }
  }, [createProductResponse]);

  useEffect(() => {
    if (selectedProductDetails) {
      const details = selectedProductDetails?.productVariants[0];
      setProductDetails({
        id: details?.id,
        productId: details?.productId,
        productVariantId: details?.productVariantId,
        title: details?.name,
        sku: details?.sku,
        description: details?.shortDescription ?? '',
        upc: details?.upcCode?.toString() ?? '',
        hsn: details?.hsnCode?.toString() ?? '',
        division: '',
        collection: '',
        pts: (details?.price / 100).toFixed(2),
        ptr: details?.PTR ? (details?.PTR / 100).toFixed(2) : '',
        mrp: (details?.MRP / 100).toFixed(2),
        tax: details?.taxCategory?.name?.toString(),
        uom: details?.baseUom?.toString() ?? '',
        packSize: details?.packSize?.toString(),
        boxQty: '',
        currentStock: details?.stock?.toString() ?? '',
        cfaInventory: '',
        sales: details?.sales?.toString() ?? '',
        inventoryDays: '',
        sortOrder: details?.sortOrder?.toString(),
        minOrderQty: details?.minOrderQty?.toString(),
        maxOrderQty: details?.maxOrderQty?.toString(),
        qtyMultiplier: details?.qtyMultiplier?.toString(),
        expiry: '',
        conditions: details?.condition,
        zins: false,
        shelfLife: details?.minRemShelfLife?.toString() ?? '',
        grossWeight: details?.grossWeight?.toString(),
        netWeight: details?.netWeight?.toString(),
        volume: details?.volume?.toString(),
      });
    }
  }, [selectedProductDetails]);

  return (
    <>
      <TabNavigator TabList={tabs} />
      <Button
        text={createProductResponse.isLoading ? 'Please Wait...' : 'Save'}
        variant={!isBtnDisabled ? 'gradient' : 'plain'}
        plainColor={colors.chineseWhite.primary}
        gradientColors={Object.values(theme.gradientButton)}
        onPress={onSubmit}
        disabled={isBtnDisabled}
        textStyle={{
          ...theme.fontConfig.regular,
          textAlign: 'center',
          fontSize: 16,
          color: colors.white.color,
        }}
        outerStyle={{
          ...styles.btnOuter,
        }}
      />
      <Modal
        open={errorModal.show}
        onClickClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        modalContent={
          <WarningModal
            title={
              selectedProductDetails
                ? 'Product Update Failed!'
                : 'Product Creation Failed!'
            }
            description={errorModal.message}
            btnLeftText={'Discard'}
            btnLeftOnClick={() => {
              setErrorModal({
                show: false,
                message: '',
              });
              closeDrawer(false);
              setFormEdited(false);
            }}
            btnRightText={'Continue Editing'}
            btnRightOnClick={() =>
              setErrorModal({
                show: false,
                message: '',
              })
            }
          />
        }
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 20,
    flex: 1,
  },
  block: {
    borderBottomWidth: 1,
    borderBottomColor: colors.grey.color,
    paddingBottom: 25,
    marginBottom: 25,
  },
  blockTitle: {
    fontSize: 16,
    marginBottom: 25,
    marginLeft: 5,
  },
  section: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 15,
  },
  textInput: {
    flex: 1,
    marginLeft: 5,
    marginRight: 5,
  },
  dropdownInput: {
    flex: 1,
    marginLeft: 5,
    marginRight: 5,
    fontSize: 13,
  },
  btnOuter: {
    paddingHorizontal: 15,
    marginVertical: 10,
    paddingTop: 10,
    shadowColor: '#000000',
    shadowOffset: { height: -6, width: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
});
