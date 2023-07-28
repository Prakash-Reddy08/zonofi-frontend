import {
  ProductVariants,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  ThemeContext,
  getFormattedAmount,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { Image, TextInput, TouchableOpacity } from 'react-native';
import { View, Text } from 'react-native';
import { SVGS, EmptyView } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { StyleSheet } from 'react-native';
import { isEmpty } from 'lodash';
import Icon from 'react-native-easy-icon';
import { OfferTooltip } from '@zonofi/seller-design-system';

interface Props {
  data: any[];
}

const SkuCodeAndProductTitleCell = ({
  skuCode,
  productTitle,
  adjustments,
}: {
  skuCode: string;
  productTitle: string;
  adjustments: any;
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <View style={styles.productTitleContainer}>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity
          onPress={() => {
            // Todo navigation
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

const RecommendedQntyCell = ({
  qnty,
  type,
}: {
  qnty: string;
  type: string;
}) => {
  const [text, setText] = useState(qnty);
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
        onChangeText={(newText) => setText(newText)}
        value={text}
        style={styles.textInput}
      />
    </View>
  );
};

export const RecommendedProductsList = ({ data }: Props) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState('stock');
  const [sortDirection, setSortDirection] = useState('ASC');
  const columnConfig = useAppSelector(
    getConfigByTableKey('recommendedProducts')
  );

  const [isLoading, setIsLoading] = useState(false);

  const { theme } = useContext(ThemeContext);

  const checkBoxCell = (productId: number) => {
    return (
      <TouchableOpacity
        onPress={() => {
          if (selectedIds.includes(productId)) {
            setSelectedIds(selectedIds.filter((id) => id !== productId));
          } else {
            setSelectedIds([...selectedIds, productId]);
          }
        }}
        style={{
          paddingRight: 20,
          paddingLeft: 5,
        }}
      >
        <Image
          source={{
            uri: selectedIds.includes(productId)
              ? SVGS.Checked
              : SVGS.DefaultCheck,
          }}
          style={{
            height: 15,
            width: 15,
          }}
        />
      </TouchableOpacity>
    );
  };

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((product) => {
      return {
        skuCodeAndProductTitle: {
          image: (
            <TouchableOpacity
              onPress={() => {
                if (selectedIds.includes(product?.id)) {
                  setSelectedIds(
                    selectedIds.filter((id) => id !== product?.id)
                  );
                } else {
                  setSelectedIds([...selectedIds, product?.id]);
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri: selectedIds.includes(product?.id)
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
            />
          ),
        },
        savings: getFormattedAmount(Number(245)),
        stock: product.currentStock ?? '-',
        sales: product.sales ?? '-',
        ptr: getFormattedAmount(Number(product.PTR)),
        pts: getFormattedAmount(Number(product.price)),
        margin: product.marginValue ?? '-',
        tax: getFormattedAmount(Number(145)),
        total: getFormattedAmount(Number(12345.56)),
        packSize: product.packSize ?? '1',
        taxCategory: product.taxCategory,
        recommendedQty: (
          <RecommendedQntyCell qnty={product.recommendedQty} type="Pcs" />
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
        setSelectedIds(data.map((product) => product?.id));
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
