import React, { useContext, useEffect, useState } from 'react';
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
import { Button, ThemeContext, colors } from '@zonofi/shared';
import { Text } from 'react-native';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  usePostProductDetailsMutation,
} from '@zonofi/seller-rtk-store';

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
}

export const AddProductForm: React.FC<any> = ({
  setFormEdited,
}: {
  setFormEdited: () => any;
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [productDetails, setProductDetails] = useState<ProductDetails>({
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
  });
  const [isFormValid, setIsFormValid] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [createProduct, createProductResponse] =
    usePostProductDetailsMutation();

  const onChangeText = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited();
    setProductDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const onSelect = (e: SelectChangeEvent<string>, name: string) => {
    setFormEdited();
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

  const onSubmit = () => {
    console.log('submitting: ', productDetails);
    // createProduct({
    //   workspaceId: selectedPrincipal?.sellerId,
    //   body: {
    //     parentSku: '',
    //     name: '',
    //     productVariants: [],
    //     customFields: undefined,
    //     productAttributes: [],
    //   },
    // });
  };

  useEffect(() => {
    const { title, sku, pts, collection } = productDetails;
    if (title && sku && pts) {
      setIsFormValid(true);
    } else {
      setIsFormValid(false);
    }
  }, [productDetails]);

  console.log('productDetails: ', productDetails);

  return (
    <>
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
            {dropDownInput({
              name: 'collection',
              label: 'Collection',
              value: productDetails?.collection,
              items: [
                { label: 'Item 1', value: 'item 1' },
                { label: 'Item 2', value: 'item 2' },
                { label: 'Item 3', value: 'item 3' },
              ],
            })}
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
      <Button
        text="Save"
        variant={isFormValid ? 'gradient' : 'plain'}
        plainColor={colors.chineseWhite.primary}
        gradientColors={Object.values(theme.gradientButton)}
        onPress={onSubmit}
        disabled={!isFormValid}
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
    paddingBottom: 15,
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
    marginHorizontal: 15,
    marginVertical: 10,
    paddingTop: 10,
    shadowColor: '#000000',
    shadowOffset: { height: -6, width: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
});
