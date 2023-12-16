import {
  RecommendedProducts as Products,
  dispatch,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useUpdateRecommendedProductMutation,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  DropDownOptions,
  ErrorVariants,
  Strings,
  ThemeContext,
  getFormattedAmount,
} from '@zonofi/shared';
import React, {
  Dispatch,
  SetStateAction,
  useContext,
  useState,
  useEffect,
  useMemo,
} from 'react';
import {
  ActivityIndicator,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { View, Text } from 'react-native';
import { SVGS, EmptyView } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { StyleSheet } from 'react-native';
import { cloneDeep, isEmpty, isUndefined } from 'lodash';
import Icon from 'react-native-easy-icon';
import { OfferTooltip } from '@zonofi/seller-design-system';
interface Props {
  data: Products[];
  setData: Dispatch<SetStateAction<Products[]>>;
  setSortBy: Dispatch<SetStateAction<string>>;
  isLoading: boolean;
  isError: boolean;
  isUninitialized: boolean;
  isProductsReset: boolean;
  selectedIds: number[];
  setSelectedIds: Dispatch<SetStateAction<number[]>>;
  onOpenDrawer: (productId: number) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  error: any;
  selectedCfa: DropDownOptions | undefined;
  sortDirection: string;
  setSortDirection: Dispatch<SetStateAction<string>>;
}

const getErrorMessage = (errorMessage: string | undefined) => {
  if (errorMessage === 'skuCodes are required') {
    return 'Products are not found';
  }

  return  'Error occured';
};

const SkuCodeAndProductTitleCell = ({
  skuCode,
  productTitle,
  adjustments,
  navigate,
}: {
  skuCode: string;
  productTitle: string;
  adjustments: any;
  navigate: () => void;
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <View style={styles.productTitleContainer}>
      <View style={{ flexDirection: 'row' }}>
        {/* <TouchableOpacity
          onPress={() => {
            navigate();
          }}
        > */}
        <View>
          <Text
            style={{
              color: theme.table.underline,
              // textDecorationLine: 'underline',
            }}
          >
            {skuCode}
          </Text>
        </View>
        {/* </TouchableOpacity> */}
        {adjustments && (
          <OfferTooltip
            promotionId={adjustments?.[0]?.promotionId}
            variant={'Offer Applied'}
          />
        )}
      </View>
      <Text
        style={{
          fontSize: 16,
          color: theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        {productTitle}
      </Text>
    </View>
  );
};

export const RecommendedProductsList: React.FC<Props> = ({
  data,
  setData,
  isLoading,
  isError,
  isUninitialized,
  isProductsReset,
  onOpenDrawer,
  columnConfig,
  error,
  selectedCfa,
  selectedIds,
  setSelectedIds,
  setSortBy,
  sortDirection,
  setSortDirection,
}) => {
  const { theme } = useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const RecommendedQntyCell = ({
    type,
    product,
  }: {
    type: string;
    product: Products;
  }) => {
    const [text, setText] = useState(product.recommendedQty);
    const [isEdit, setIsEdit] = useState(false);
    const [updateRecProduct, updatedRecProductRes] =
      useUpdateRecommendedProductMutation();
    const getDefaultValueIfNotExists = (
      value: number | undefined,
      defaultValue: number
    ) => {
      return isUndefined(value) || value === 0 ? defaultValue : value;
    };

    const qtyMultiplier = useMemo(
      () => getDefaultValueIfNotExists(product?.packSize, 1),
      [product]
    );
    const updateHandler = () => {
      updateRecProduct({
        workspaceId: selectedPrincipal?.sellerId,
        body: {
          sku: product.skuCode,
          quantity: Math.ceil(text / qtyMultiplier) * qtyMultiplier,
          fulFillmentLocationId: selectedCfa?.id || '',
          stock: product.currentStock,
          sales: product.sales,
        },
      });
    };

    useEffect(() => {
      if (updatedRecProductRes.isSuccess) {
        const indexToUpdate = data.findIndex(
          (product) => product.skuCode === updatedRecProductRes.data.skuCode
        );

        if (indexToUpdate !== -1) {
          const updatedInputData = [...data];
          updatedInputData[indexToUpdate] = updatedRecProductRes.data;

          setData(updatedInputData);
          setIsEdit(false);
        }
      } else if (updatedRecProductRes.isError) {
        setIsEdit(false);
        dispatch(
          showToast({
            canDisplay: true,
            message: `${
              (updatedRecProductRes?.error as any)?.data?.message?.stack ?? 'Error!'
            }`,
            responseStatus: 'WARNING',
            type: ErrorVariants.WARNING,
          })
        );
      }
    }, [updatedRecProductRes]);

    return (
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          width: 80,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {updatedRecProductRes.isLoading ? (
          <ActivityIndicator color={theme?.text.primary} size={20} />
        ) : (
          <Text
            style={{
              color: '#BFC0C2',
            }}
          >
            {type}
          </Text>
        )}
        <TextInput
          value={isEdit ? String(text) : String(product.recommendedQty)}
          onChangeText={(newText) => {
            setIsEdit(true);
            if (Number.isInteger(Number(newText))) {
              setText(Number(newText));
            }
          }}
          onKeyPress={(e: any) => {
            if (e.nativeEvent.key === 'Enter') {
              updateHandler();
            }
          }}
          keyboardType="numeric"
          style={styles.textInput}
          onBlur={() => {
            updateHandler();
          }}
        />
      </View>
    );
  };

  const getRowCellDataMap = (data: Products[]) => {
    return data?.map((product) => {
      return {
        skuCodeAndProductTitle: {

          image: (
            <TouchableOpacity
              onPress={() => {
                if (selectedIds.includes(product.productVariantId)) {
                  setSelectedIds(
                    selectedIds.filter((id) => id !== product.productVariantId)
                  );
                } else {
                  setSelectedIds([...selectedIds, product.productVariantId]);
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri: selectedIds.includes(product.productVariantId)
                    ? SVGS.Checked
                    : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </TouchableOpacity>
          ),
          title: (
            <SkuCodeAndProductTitleCell
              skuCode={product.skuCode}
              productTitle={product.productTitle}
              adjustments={product.adjustments}
              navigate={() => {
                // onOpenDrawer(product.productVariantId);
              }}
            />
          ),
        },
        
        savings: product?.adjustments ? (
          <View>
            <Text style={{ color: '#4F9E52', textAlign: 'right' }}>
              {getFormattedAmount(
                Number(product?.adjustments?.[0]?.lineDiscount) / 100
              )}
            </Text>
            <Text
              style={[
                styles.notStrikedText,
                {
                  color: theme.details.subheader,
                },
              ]}
            >
              {product.adjustments?.[0]?.promotionType === 'product_discount'
                ? `${product.adjustments?.[0]?.discountConfigured}% Discount`
                : `${product.adjustments?.[0]?.minQty} + ${product.adjustments?.[0]?.freeQty} Free`}
            </Text>
          </View>
        ) : (
          getFormattedAmount(0)
        ),
        stock: product.currentStock ?? '-',
        sales: product.sales ?? '-',
        ptr: getFormattedAmount(Number(product.unitSalePrice)),
        pts: getFormattedAmount(Number(product.unitPrice)),
        margin: product.marginValue ? (
          <View>
            <Text style={styles.marginWrapper}>
              {product.marginPercentage + '%'}
            </Text>
            <Text
              style={[
                styles.notStrikedText,
                {
                  color: theme.details.subheader,
                },
              ]}
            >
              {getFormattedAmount(Number(product.marginValue))}
            </Text>
          </View>
        ) : (
          '-'
        ),
        tax: getFormattedAmount(Number(product.taxApplied)),
        total: getFormattedAmount(Number(product.linePriceWithTax)),
        packSize: product.packSize,
        taxCategory: product.taxCategory,
        recommendedQty: <RecommendedQntyCell product={product} type="Qty" />,
      };
    });
  };

  const handleNavigate = () => {
    //  Todo Navigation
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === data?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if (selectedIds?.length === data?.length) {
        setSelectedIds([]);
      } else {
        setSelectedIds(data.map((product) => product.productVariantId));
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate,
    checkboxData
  );

  return (
    <>
      <AllInclusiveTable
        data={getRowCellDataMap(data) ?? []}
        columns={columns}
      />
      {!isError &&
        !isLoading &&
        !isUninitialized &&
        !isProductsReset &&
        isEmpty(data) && (
          <EmptyView
            image={SVGS.NoProducts}
            header={'No Recommended Products Found'}
          />
        )}
      {isLoading && isEmpty(data) && (
        <EmptyView
          icon={
            <Icon
              type="ionicon"
              name="sync-circle-outline"
              size={64}
              style={{
                color: '#BFC0C2',
              }}
            />
          }
          header={'Fetching Products...'}
          headerStyle={{
            ...theme.fontConfig.italic,
          }}
        />
      )}
      {isError && isEmpty(data) && !isProductsReset && (
        <EmptyView
          image={SVGS.NoProducts}
          header={getErrorMessage(error?.data?.message?.stack)}
        />
      )}{' '}
      {(isUninitialized || isProductsReset) && (
        <EmptyView
          image={SVGS.OtherNoProducts}
          header={Strings.RECOMMENDED_PRODUCTS_TEXT}
        />
      )}
    </>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  productTitleContainer: {
    flexDirection: 'column',
  },
  textInput: {
    textAlign: 'center',
    width: 60,
    height: 30,
    backgroundColor: '#FFFFFF',
    borderColor: '#29346240',
    borderWidth: 1,
    borderRadius: 4,
  },
  notStrikedText: {
    fontSize: 12,
    textAlign: 'right',
    opacity: 0.7,
  },
  marginWrapper: {
    color: '#24118A',
  },
});
