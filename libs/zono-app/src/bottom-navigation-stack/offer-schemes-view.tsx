import { Skeleton } from '@rneui/themed';
import {
  store,
  useGetCumulativeSchemesMutation,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { ACTUAL_WIDTH } from '../constants';
import { colors, globalStyles } from '../styles';
import { CumulativeSchemeCard } from './cumulative-scheme-card';
import { Text } from '../common';
import { Strings } from '../locales';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.9;

interface Props {
  updateOffersCount?: (count: number) => void;
}

export const OfferSchemesView: React.FC<Props> = ({ updateOffersCount }) => {
  const linkedWorkSpaces = getWorkspace(store.getState()).principal;
  const [fetchCumulativeSchemes, cumulativeSchemeRes] =
    useGetCumulativeSchemesMutation();

  React.useEffect(() => {
    fetchCumulativeSchemes({
      workspaceId: linkedWorkSpaces?.[0]?.principalWorkspaceId,
      body: {},
    });
  }, []);

  React.useEffect(() => {
    if (cumulativeSchemeRes.isSuccess) {
      updateOffersCount?.(cumulativeSchemeRes?.data?.length || 0);
    }
  }, [cumulativeSchemeRes]);

  const isShowSchemes = React.useMemo(
    () =>
      cumulativeSchemeRes.isLoading ||
      (cumulativeSchemeRes.isSuccess && cumulativeSchemeRes.data?.length > 0),
    [cumulativeSchemeRes],
  );

  return isShowSchemes || cumulativeSchemeRes.data?.length > 0 ? (
    <ScrollView
      style={[globalStyles.mT16]}
      contentContainerStyle={[
        globalStyles.gap12,
        globalStyles.alignItemsCenter,
      ]}
    >
      {cumulativeSchemeRes.isLoading
        ? Array(4)
            .fill(0)
            .map((_, index) => (
              <Skeleton
                key={index}
                width={IMAGE_DIMENTION}
                height={IMAGE_DIMENTION * 0.6}
                style={[
                  globalStyles.borderRd16,
                  {
                    backgroundColor: colors['lightTheme'].grey25Opacity,
                  },
                ]}
                skeletonStyle={{
                  backgroundColor: colors['lightTheme'].grey50Opacity,
                }}
              />
            ))
        : cumulativeSchemeRes.data?.map((scheme, index) => (
            <CumulativeSchemeCard key={index} scheme={scheme} />
          ))}
    </ScrollView>
  ) : (
    <View style={[globalStyles.flex1, globalStyles.flexColAlCenterJcCenter]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold18,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.NO_SCHEME_FOUND}
      </Text>
    </View>
  );
};
