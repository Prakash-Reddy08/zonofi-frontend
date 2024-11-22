import React from 'react';
import { View, TouchableOpacity, FlatList } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { AddItemsView, Divider, Text } from '../../common';
import { getCampaignsProduct, useAppSelector } from '@zonofi/seller-rtk-store';
import { CampaignProductItem } from './campaign-product-item';
import { isEmpty } from 'lodash';

interface CreateCompaignProductsProps {
  onAddProducts: () => void;
  showBottomSpace?: boolean;
}

export const CreateCompaignProducts: React.FC<CreateCompaignProductsProps> = ({
  onAddProducts = () => {},
  showBottomSpace=true,
}) => {
  const campaignProducts = useAppSelector(getCampaignsProduct);

  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mB12,
          globalStyles.mT24,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.PRODUCTS_CAMPAIGN}
      </Text>

      <AddItemsView
        onAddItemsViewPress={onAddProducts}
        containerStyle={{
          ...(isEmpty(campaignProducts)
            ? globalStyles.borderRd12
            : globalStyles.borderRdTop12),
        }}
        title={Strings.ADD_PRODUCTS}
        titleStyle={{ color: colors['lightTheme'].brandiesBlue }}
        iconViewStyle={{
          ...globalStyles.p10,
          backgroundColor: colors['lightTheme'].cerulean,
        }}
        titleViewStyle={{ ...globalStyles.mL12 }}
      />

      {!isEmpty(campaignProducts) && (
        <View>
          <Divider
            style={{
              backgroundColor: colors['lightTheme'].cloudedPearl,
              height: 1.5,
            }}
          />
          <FlatList
            data={campaignProducts}
            keyExtractor={(item) => item?.id?.toString()}
            renderItem={({ item, index }) => (
              <CampaignProductItem
                item={item}
                isDisable={true}
                iconRequire={false}
                topSpace={false}
                requireBorder={false}
                isLast={index === campaignProducts.length - 1}
                showBottomSpace={showBottomSpace}
              />
            )}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => (
              <Divider
                style={{
                  backgroundColor: colors['lightTheme'].cloudedPearl,
                  height: 1.5,
                }}
              />
            )}
          />
        </View>
      )}
    </View>
  );
};
