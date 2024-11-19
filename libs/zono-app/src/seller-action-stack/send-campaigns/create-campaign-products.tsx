import React from 'react';
import { View, TouchableOpacity, FlatList } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { Divider, Text } from '../../common';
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

      <TouchableOpacity
        onPress={onAddProducts}
        activeOpacity={0.7}
        style={[
          isEmpty(campaignProducts)
            ? globalStyles.borderRd12
            : globalStyles.borderRdTop12,
          globalStyles.p16,
          globalStyles.flexRowAlCenter,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <View
          style={[
            globalStyles.p12,
            globalStyles.borderRd100,
            {
              backgroundColor: colors['lightTheme'].cerulean,
            },
          ]}
        >
          <Icon
            type={'feather'}
            name={'plus'}
            size={18}
            color={colors['lightTheme'].brandiesBlue}
          />
        </View>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            globalStyles.mL12,
            {
              color: colors['lightTheme'].brandiesBlue,
            },
          ]}
        >
          {Strings.ADD_PRODUCTS}
        </Text>
      </TouchableOpacity>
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
