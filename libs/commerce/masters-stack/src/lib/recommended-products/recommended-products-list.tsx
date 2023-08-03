import {
  RecommendedProductsResponse as Products,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  DropDownOptions,
  InputField,
  ThemeContext,
  getFormattedAmount,
} from '@zonofi/shared';
import React, {
  Dispatch,
  SetStateAction,
  useContext,
  useState,
  useEffect,
} from 'react';
import { Image, TextInput, TouchableOpacity } from 'react-native';
import { View, Text } from 'react-native';
import { SVGS, EmptyView } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { StyleSheet } from 'react-native';
import { isEmpty, isEqual } from 'lodash';
import Icon from 'react-native-easy-icon';
import { OfferTooltip } from '@zonofi/seller-design-system';
import { IProductsWithQnty } from './recommended-products';

interface Props {
  data: Products[];
  isLoading: boolean;
  isError: boolean;
  selectedIds: number[];
  setSelectedIds: Dispatch<SetStateAction<number[]>>;
  onOpenDrawer: (productId: number) => void;
  updateRecommendedQnty: (productVariantId: number, quantity: number) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  error: any;
  updateProduct: any;
  selectedCfa: DropDownOptions | undefined;
}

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
            promotionId={adjustments.promotionId}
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
  selectedIds,
  setSelectedIds,
  isLoading,
  isError,
  onOpenDrawer,
  updateRecommendedQnty,
  columnConfig,
  error,
  updateProduct,
  selectedCfa,
}) => {
  const [sortBy, setSortBy] = useState('stock');
  const [sortDirection, setSortDirection] = useState('ASC');
  const { theme } = useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const RecommendedQntyCell = React.memo(
    ({
      type,
      product,
      updateRecommendedQnty,
    }: {
      type: string;
      product: Products;
      updateRecommendedQnty: (
        productVariantId: number,
        quantity: number
      ) => void;
    }) => {
      const [text, setText] = useState(product.recommendedQty ?? 0);
      const updateHandler = () => {
        updateProduct({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            fulFillmentLocationId: selectedCfa?.id,
          },
          body: {
            sku: product.skuCode,
            quantity: Number(text),
            fulFillmentLocationId: selectedCfa?.id,
            stock: product.currentStock,
            sales: product.sales,
          },
        });
      };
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
          <Text
            style={{
              color: '#BFC0C2',
            }}
          >
            {type}
          </Text>
          <TextInput
            value={String(text)}
            onChangeText={(newText) => {

              if (Number.isInteger(Number(newText))) {
                setText(Number(newText));
                updateRecommendedQnty(
                  product?.productVariantId,
                  Number(newText)
                );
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
    },
    arePropsEqual
  );
  const getRowCellDataMap = (data: Products[]) => {
    return data?.map((product) => {
      return {
        skuCodeAndProductTitle: {
          image: (
            <TouchableOpacity
              onPress={() => {
                if (selectedIds.includes(product?.productVariantId)) {
                  setSelectedIds(
                    selectedIds.filter((id) => id !== product?.productVariantId)
                  );
                } else {
                  setSelectedIds([...selectedIds, product?.productVariantId]);
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri: selectedIds.includes(product?.productVariantId)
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
                onOpenDrawer(Number(product?.productVariantId));
              }}
            />
          ),
        },
        savings: getFormattedAmount(
          Number(product?.adjustments?.[0]?.lineDiscount)
        ),
        stock: product.currentStock ?? '-',
        sales: getFormattedAmount(Number(product.unitSalePrice)),
        ptr: getFormattedAmount(Number(product.linePrice)),
        pts: getFormattedAmount(Number(product.unitSalePrice)),
        margin: product.marginValue ?? '-',
        tax: getFormattedAmount(Number(product.taxApplied)),
        total: getFormattedAmount(Number(product.unitPriceWithTax)),
        packSize: product.packSize ?? '1',
        taxCategory: product.taxCategory,
        recommendedQty: (
          <RecommendedQntyCell
            product={product}
            type="Qty"
            updateRecommendedQnty={updateRecommendedQnty}
          />
        ),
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
        setSelectedIds(data.map((product) => product?.productVariantId));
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

  return isLoading ? (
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
  ) : isError ? (
    <EmptyView
      image={SVGS.NoProducts}
      header={error?.data?.message ?? 'Error occured'}
    />
  ) : isEmpty(data) ? (
    <EmptyView
      image={SVGS.NoProducts}
      header={`Please provide the necessary information for Sales days and Qty multiplier,
       then select "Generate Order" to view the list of products.`}
    />
  ) : (
    <AllInclusiveTable data={getRowCellDataMap(data) ?? []} columns={columns} />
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
});
