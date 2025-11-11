import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  EmptyStateView,
  ListShimmerLoader,
  Text,
  TouchableEvent,
} from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';
import { ActivityIndicator } from 'react-native-paper';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';
import { useCampaignProduct } from '../../campiagn-hooks';
import { AddCampaignProductsModal } from '../add-campaign-products-modal';
import { CampaignProductCard } from '../campaign-product-card';
import { CampaignAudienceType } from '@zonofi/seller-rtk-store';

interface CampaignProductViewProps {
  campaignId: string;
}

export const CampaignProductView: React.FC<CampaignProductViewProps> = ({
  campaignId,
}) => {
  const {
    audienceType,
    campaignProduct,
    isSelectedAll,
    onSelectAllPress,
    handleEndReached,
    onDeletePress,
    onClearAllPress,
    isLoading,
    pageLoading,
    deleteLoader,
    onAddProductPress,
    addProductModalRef,
    localSelectedProductIds,
    setLocalSelectedProductIds,
    handleProductSelection,
    addCampaignProducts,
    addLoader,
  } = useCampaignProduct(campaignId);

  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      const timeout = setTimeout(() => setInitialLoad(false), 100);
      return () => clearTimeout(timeout);
    }
  }, [isLoading]);

  const showLoading = isLoading || initialLoad;

  return (
    <>
      <View style={[globalStyles.flex1]}>
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pV12,
            globalStyles.pH16,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.LATEST_PRODUCT_WISE_SUMMARY}
          </Text>

          {audienceType === CampaignAudienceType.CUSTOMER && (
            <TouchableEvent onPress={onAddProductPress}>
              <SVGS.AddBlackBackground />
            </TouchableEvent>
          )}
        </View>

        <View style={[globalStyles.flex1]}>
          {showLoading ? (
            <ListShimmerLoader
              height={ACTUAL_HEIGHT * 0.14}
              width={ACTUAL_WIDTH * 0.95}
            />
          ) : campaignProduct.length > 0 ? (
            <>
              <View
                style={[
                  globalStyles.mH10,
                  globalStyles.borderRd12,
                  globalStyles.pL20,
                  globalStyles.pR16,
                  globalStyles.pV20,
                  globalStyles.mB8,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
              >
                <View>
                  <View style={[isSelectedAll && globalStyles.flexRowAlCenter]}>
                    <TouchableEvent
                      style={[globalStyles.flexRowAlCenter]}
                      onPress={onSelectAllPress}
                    >
                      {isSelectedAll ? (
                        <SVGS.SelectedMinusBox />
                      ) : (
                        <SVGS.SquareUnselected />
                      )}

                      {!isSelectedAll && (
                        <Text
                          style={[
                            globalStyles.ttHovesMedium14,
                            globalStyles.mL16,
                            { color: colors['lightTheme'].black },
                          ]}
                        >
                          {Strings.SELECT_ALL}
                        </Text>
                      )}
                    </TouchableEvent>
                    {isSelectedAll && (
                      <View
                        style={[
                          globalStyles.flexRowAlCenter,
                          globalStyles.mL16,
                          globalStyles.gap4,
                        ]}
                      >
                        <Text
                          style={[
                            globalStyles.ttHovesMedium14,
                            { color: colors['lightTheme'].black },
                          ]}
                        >{`${Strings.SELECTED_U} ${Strings.DOT_SEPERATOR_M}`}</Text>
                        <TouchableEvent onPress={onClearAllPress}>
                          <Text
                            style={[
                              globalStyles.ttHovesMedium14,
                              { color: colors['lightTheme'].red70Opacity },
                            ]}
                          >
                            {Strings.CLEAR_ALL}
                          </Text>
                        </TouchableEvent>
                      </View>
                    )}
                  </View>
                </View>
              </View>

              <FlatList
                data={campaignProduct}
                renderItem={({ item }) => (
                  <CampaignProductCard
                    key={item.productVariantId}
                    item={item}
                    onProductCardPress={() =>
                      handleProductSelection(Number(item.productVariantId))
                    }
                    removeIconFill={
                      isSelectedAll
                        ? colors['lightTheme'].ashGray
                        : colors['lightTheme'].red70Opacity
                    }
                    productIds={localSelectedProductIds}
                    onRemovePress={() => onDeletePress('single', item)}
                  />
                )}
                keyExtractor={(item, index) =>
                  item?.productVariantId?.toString() ?? index.toString()
                }
                onEndReached={handleEndReached}
                onEndReachedThreshold={0.3}
                contentContainerStyle={{
                  ...globalStyles.pH10,
                  ...globalStyles.pB100,
                }}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={
                  pageLoading ? (
                    <ActivityIndicator
                      size={'small'}
                      color={colors['lightTheme'].secondaryBlack}
                      style={[globalStyles.mV10]}
                    />
                  ) : null
                }
              />
            </>
          ) : (
            <EmptyStateView
              headerText={Strings.NO_PRODUCT}
              icon={<SVGS.NoProductColored />}
            />
          )}
        </View>

        {localSelectedProductIds.length > 0 && (
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.posBottom0,
              globalStyles.posLeft0,
              globalStyles.posRight0,
              globalStyles.pH12,
              globalStyles.pV8,
              globalStyles.alCentJcCenter,
              { backgroundColor: colors['lightTheme'].white, elevation: 10 },
            ]}
          >
            <TouchableEvent
              onPress={() => onDeletePress('multi')}
              style={[
                deleteLoader ? globalStyles.pV14 : globalStyles.pV10,
                globalStyles.borderRd12,
                globalStyles.borderWidth2,
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.width100,
                { borderColor: colors['lightTheme'].red70Opacity },
              ]}
            >
              {deleteLoader ? (
                <ActivityIndicator
                  size={20}
                  color={colors['lightTheme'].red70Opacity}
                />
              ) : (
                <>
                  <SVGS.RemoveThread />
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].red70Opacity },
                    ]}
                  >
                    {Strings.REMOVE}
                  </Text>
                </>
              )}
            </TouchableEvent>
          </View>
        )}
      </View>
      <AddCampaignProductsModal
        ref={addProductModalRef}
        closeModal={() => {
          setLocalSelectedProductIds([]);
          addProductModalRef?.current?.close();
        }}
        onAddCampaignProuducts={addCampaignProducts}
        showLoader={addLoader}
        toggleProductIds={localSelectedProductIds}
        onProductPress={handleProductSelection}
        onClearAllPress={() => setLocalSelectedProductIds([])}
      />
    </>
  );
};
