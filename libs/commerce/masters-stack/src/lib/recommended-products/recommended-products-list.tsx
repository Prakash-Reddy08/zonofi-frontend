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
import { isEmpty, isUndefined } from 'lodash';
import Icon from 'react-native-easy-icon';
import { OfferTooltip } from '@zonofi/seller-design-system';
interface Props {
  data: Products[];
  setData: Dispatch<SetStateAction<Products[]>>;
  isLoading: boolean;
  isError: boolean;
  isUninitialized: boolean;
  selectedProducts: Products[];
  setSelectedProducts: Dispatch<SetStateAction<Products[]>>;
  onOpenDrawer: (productId: number) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  error: any;
  selectedCfa: DropDownOptions | undefined;
}

const getErrorMessage = (errorMessage: string | undefined) => {
  if (!errorMessage) {
    return 'Error occured';
  }

  if (errorMessage === 'skuCodes are required') {
    return 'Products are not found';
  }

  return errorMessage;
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
        <TouchableOpacity
          onPress={() => {
            navigate();
          }}
        >
          <Text
            style={{
              color: theme.table.underline,
              textDecorationLine: 'underline',
            }}
          >
            {skuCode}
          </Text>
        </TouchableOpacity>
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
  selectedProducts,
  setSelectedProducts,
  isLoading,
  isError,
  isUninitialized,
  onOpenDrawer,
  columnConfig,
  error,
  selectedCfa,
}) => {
  const [sortBy, setSortBy] = useState('stock');
  const [sortDirection, setSortDirection] = useState('ASC');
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
              (updatedRecProductRes?.error as any)?.data?.message ?? 'Error!'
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
                if (selectedProducts.includes(product)) {
                  setSelectedProducts(
                    selectedProducts.filter(
                      (currProduct) => currProduct !== product
                    )
                  );
                } else {
                  setSelectedProducts([...selectedProducts, product]);
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri: selectedProducts.includes(product)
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
                onOpenDrawer(product.productVariantId);
              }}
            />
          ),
        },
        savings: getFormattedAmount(
          Number(product?.adjustments?.[0]?.lineDiscount)
        ),
        stock: product.currentStock ?? '-',
        sales: getFormattedAmount(Number(product.linePrice)),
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
      selectedProducts?.length > 0
        ? selectedProducts?.length === data?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if (selectedProducts?.length === data?.length) {
        setSelectedProducts([]);
      } else {
        setSelectedProducts(data);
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
      {!isError && !isLoading && !isUninitialized && isEmpty(data) && (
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
      {isError && isEmpty(data) && (
        <EmptyView
          image={SVGS.NoProducts}
          header={getErrorMessage(error?.data?.message)}
        />
      )}{' '}
      {isUninitialized && (
        <EmptyView
          image={SVGS.OtherNoProducts}
          header={Strings.RECOMMENDED_PRODUCTS_TEXT}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  productTitleContainer: {
    flexDirection: 'column',
  },
  textInput: {
    textAlign: 'center',
    width: 48,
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
