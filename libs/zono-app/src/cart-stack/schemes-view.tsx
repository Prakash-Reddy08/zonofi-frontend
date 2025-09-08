import React, { useEffect } from 'react';
import { RefreshControl, StatusBar } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { SchemesInfoCard } from '../quick-links-stack';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { SVGS } from '../assets';
import { useGetSchemesList } from '../hooks';
import { FlashList } from '@shopify/flash-list/src';
import { QuickLinksStackParamList } from '../navigation';
import { Strings } from '../locales';

interface SchemesViewProps {
  absoluteHeaderHeight?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export const SchemesView: React.FC<SchemesViewProps> = ({
  absoluteHeaderHeight,
  refreshing = false,
  onRefresh,
}) => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<QuickLinksStackParamList, 'ProductsScreen'>>();

  const {
    schemesList,
    isLoading,
    resetPageNo,
    handleEndReached,
    paginatedLoading,
  } = useGetSchemesList({});

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  return isLoading ? (
    <ListShimmerLoader
      height={ACTUAL_HEIGHT * 0.2}
      width={ACTUAL_WIDTH * 0.92}
    />
  ) : (
    <>
      <StatusBar translucent backgroundColor={colors['lightTheme'].white} />
      <FlashList
        data={schemesList}
        estimatedItemSize={100}
        contentContainerStyle={{
          paddingHorizontal: 14,
          paddingTop: absoluteHeaderHeight ? absoluteHeaderHeight : 10,
          paddingBottom: globalStyles.pB40.paddingBottom,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <SchemesInfoCard
            onPress={(id) => {
              // @ts-ignore
              navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
                screen: ZONOAPPROUTES.SCHEME_DETAILS_SCREEN,
                params: {
                  id: id,
                  isHideAddToCartOrOrder: route?.params?.isHideAddToCartOrOrder,
                },
              });
            }}
            schemeItem={item}
            isHideAddToCartOrOrder={route?.params?.isHideAddToCartOrOrder}
          />
        )}
        keyExtractor={(_, index) => index.toString()}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.001}
        ListFooterComponent={
          paginatedLoading ? (
            <ActivityIndicator size={'small'} style={[globalStyles.mT4]} />
          ) : null
        }
        ListEmptyComponent={() => (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={Strings.NO_SCHEME_FOUND}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </>
  );
};
