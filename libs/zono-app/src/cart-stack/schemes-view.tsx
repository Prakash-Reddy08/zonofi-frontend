import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  Animated as RNAnimated,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { EmptyStateView } from '../common';
import { SchemesInfoCard } from '../quick-links-stack';
import { colors, fonts, globalStyles } from '../styles';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import {
  Scheme,
  clearAppliedFilter,
  dispatch,
  getActivePoOrderFiles,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useGetAllSchemesMutation,
  useGetSchemesList,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import { useFocusEffect } from '@react-navigation/native';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { ImportSourceEnum } from '../types';

interface SchemesViewProps {
  navigation: any;
  absoluteHeaderHeight?: number;
  headerTransparentOnScroll?: RNAnimated.Value;
}

export const SchemesView: React.FC<SchemesViewProps> = ({
  navigation,
  absoluteHeaderHeight,
  headerTransparentOnScroll,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getCartList();
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();
  const [fetchCart] = useLazyListCartQuery();
  const [schemesList, setSchemesList] = useState<Scheme[]>([]);

  const selectedPrincipalAccount = getSelectedPrincipalAccount(
    store.getState()
  );

  const cartData = useAppSelector(getActivePoOrderFiles)?.filter(
    (file) => file.importSource === ImportSourceEnum.MANUAL
  );

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const totalManualSkuCounts = cartData?.reduce(
    (totalSKU, currentPO) => totalSKU + (currentPO?.totalItemsCount ?? 0),
    0
  );

  const totalManualOrderValue = cartData?.reduce(
    (totalTax, currentPO) => totalTax + Number(currentPO?.totalWithTax ?? 0),
    0
  );

  const navigateToCart = () => {
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const { schemesData } = useGetSchemesList({
    fetchSchemes,
    fetchSchemesResponse,
    pageNo: pageNo,
    resetPageNo: resetPageNo,
  });

  const getCartList = () => {
    if (
      !_.isNull(selectedPrincipalAccount?.inviteId) &&
      !_.isEmpty(selectedPrincipalAccount?.inviteId)
    ) {
      fetchCart({
        workspaceId: selectedPrincipalAccount?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipalAccount?.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  const handleEndReached = () => {
    if (!_.isEmpty(fetchSchemesResponse?.data?.promotions)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      fetchSchemesResponse?.data
    ) {
      if (pageNo === 1) {
        setSchemesList(schemesData);
      } else {
        setSchemesList((prevData) => [...prevData, ...schemesData]);
      }
    }
  }, [schemesData]);

  useEffect(() => {
    paginate(
      fetchSchemesResponse,
      fetchSchemesResponse?.data?.promotions,
      () => {}
    );
  }, [fetchSchemesResponse]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  return config.loading ? (
    <ActivityIndicator size={'large'} style={{ flex: 1 }} />
  ) : (
    <>
      <StatusBar translucent backgroundColor={'transparent'} />
      <RNAnimated.FlatList
        data={schemesList}
        style={[globalStyles.mH12]}
        onScroll={RNAnimated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: headerTransparentOnScroll,
                },
              },
            },
          ],
          {
            useNativeDriver: true,
          }
        )}
        contentContainerStyle={{
          paddingBottom: globalStyles.pB100.paddingBottom,
          paddingTop: absoluteHeaderHeight ? absoluteHeaderHeight : 0,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <SchemesInfoCard
            onPress={(id) => {
              navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
                screen: ZONOAPPROUTES.SCHEME_DETAILS_SCREEN,
                params: { id: id },
              });
            }}
            schemeItem={item}
          />
        )}
        keyExtractor={(item, index) => index.toString()}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.001}
        ListFooterComponent={
          config.paginatedLoading && <ActivityIndicator size={'large'} />
        }
        ListEmptyComponent={() => (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={"Sorry! We coundn't find any schemes"}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      {totalManualSkuCounts > 0 && (
        <LinearGradient
          colors={['#FCFCFC00', '#FAFAFA', '#FAFAFA']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[
            {
              position: 'absolute',
              bottom: 0,
              width: ACTUAL_WIDTH,
              height: ACTUAL_HEIGHT * 0.15,
            },
            globalStyles.alignSelfCenter,
            globalStyles.p12,
            globalStyles.pL16,
            globalStyles.pV14,
          ]}
        >
          <LinearGradient
            colors={['#2ABB7F', '#005532']}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 1 }}
            style={[
              {
                position: 'absolute',
                bottom: 2,
                width: ACTUAL_WIDTH * 0.95,
                maxWidth: ACTUAL_WIDTH * 0.95,
              },
              globalStyles.alignSelfCenter,
              globalStyles.p12,
              globalStyles.borderRd10,
              globalStyles.pL16,
              globalStyles.pV14,
            ]}
          >
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <View style={[globalStyles.flexColumn]}>
                <Text
                  style={[
                    { color: colors['lightTheme'].white, fontSize: 14 },
                    fonts.ttHovesMedium,
                  ]}
                >
                  {`${totalManualSkuCounts} SKUs · ₹${totalManualOrderValue}`}
                </Text>
                <Text
                  style={[
                    { color: colors['lightTheme'].white, fontSize: 10 },
                    fonts.ttHovesRegular,
                  ]}
                >
                  <Text>Savings from scheme</Text>
                  <Text style={[fonts.ttHovesBold]}>{` ₹${'0'}`}</Text>
                </Text>
              </View>
              <TouchableOpacity
                style={[globalStyles.flexRowAlCenterJcCenter]}
                onPress={navigateToCart}
              >
                <Text
                  style={[
                    { color: colors['lightTheme'].white },
                    globalStyles.ttHovesDemiBold16,
                  ]}
                >
                  {Strings.VIEW_CART}
                </Text>
                <Icon
                  type="antdesign"
                  name="right"
                  size={18}
                  style={{
                    color: colors['lightTheme'].white,
                    marginLeft: globalStyles.mL8.marginLeft,
                  }}
                />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </LinearGradient>
      )}
    </>
  );
};
