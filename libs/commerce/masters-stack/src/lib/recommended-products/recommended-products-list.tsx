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
import { SVGS } from '@zonofi/commerce-design-system';
import { mockProductsData } from './mock-products-data';
import { useReactTableCell} from '@zonofi/seller-utilities';
import { StyleSheet } from 'react-native';

const SkuCodeAndProductTitleCell = ({
  skuCode,
  productTitle,
}: {
  skuCode: string;
  productTitle: string;
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <View style={styles.productTitleContainer}>
      <View>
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
        {/* Todo Offer Tooltip */}
      </View>
      <Text>{productTitle}</Text>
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

export const RecommendedProductsList = () => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState('stock');
  const [sortDirection, setSortDirection] = useState('ASC');
  const columnConfig = useAppSelector(
    getConfigByTableKey('recommendedProducts')
  );
  console.log('columnConfig ', columnConfig);

  const checkBoxCell = (productId: number) => {
    return(
      <TouchableOpacity
        onPress={() => {
        if(selectedIds.includes(productId)) {
          setSelectedIds(selectedIds.filter(id => id !== productId));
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
                  : SVGS.DefaultCheck
          }}
          style={{
            height: 15,
            width: 15,
          }}
        />
      </TouchableOpacity>
    );
  }

  const getRowCellDataMap = (data: ProductVariants[]) => {
    return data?.map((product) => {
      return {
        checkbox:  checkBoxCell(product?.id),
        skuCodeAndProductTitle: (
          <SkuCodeAndProductTitleCell
            skuCode={product.sku}
            productTitle={product.name}
          />
        ),
        savings: getFormattedAmount(Number(245)),
        stock: product.stock ?? '-',
        sales: product.sales ?? '-',
        ptr: getFormattedAmount(Number(product.PTR)),
        pts: getFormattedAmount(Number(product.price)),
        margin: product.margin ?? '-',
        tax: getFormattedAmount(Number(145)),
        total: getFormattedAmount(Number(12345.56)),
        packSize: product.packSize ?? '1',
        taxCategory: product.taxCategory.name,
        recommendedQty: <RecommendedQntyCell qnty="234" type="Pcs" />,
      };
    });
  };

  const handleNavigate = () => {
    //  Todo Navigation
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === mockProductsData?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if(selectedIds?.length === mockProductsData?.length) {
        setSelectedIds([]);
      } else {
        setSelectedIds(mockProductsData.map(product => product?.id));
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
    <View style={{ height: '100vh' }}>
      <AllInclusiveTable
        data={getRowCellDataMap(mockProductsData) ?? []}
        columns={columns}
      />
      {/* Todo Recommended Product DetailModal */}
    </View>
  );
};

const styles = StyleSheet.create({
  productTitleContainer: {
    flexDirection: 'column',
  },
  textInput: {
    textAlign:'center',
    width: 48,
    height: 30,
    backgroundColor: '#FFFFFF',
    borderColor: '#29346240',
    borderWidth: 1,
    borderRadius: 4,
  },
});
