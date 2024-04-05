import { Skeleton } from '@rneui/themed';
import {
  getLinkedWorkspaces,
  getWorkspaceId,
  useAppSelector,
  store,
  dispatch,
  updateSelectedPrincipal,
  useGetCumulativeSchemesMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { useNavigation } from '@react-navigation/native';
import { CumulativeSchemeCard } from './cumulative-scheme-card';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.9;

interface Props {}

export const OfferSchemesView: React.FC<Props> = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkSpaces = getLinkedWorkspaces(store.getState());
  const navigation = useNavigation();
  const [fetchCumulativeSchemes, cumulativeSchemeRes] =
    useGetCumulativeSchemesMutation();

  const onPressScheme = () => {
    dispatch(
      updateSelectedPrincipal({
        customerName: linkedWorkSpaces?.[0].spaceName,
        id: linkedWorkSpaces?.[0]?.id,
        inviteId: linkedWorkSpaces?.[0]?.inviteId,
        principalWorkspaceId: linkedWorkSpaces?.[0]?.principalWorkspaceId,
        spaceName: linkedWorkSpaces?.[0]?.spaceName,
        workspaceId: linkedWorkSpaces?.[0]?.clientWorkspaceId,
        profilePic: linkedWorkSpaces?.[0]?.profilePic,
        customerCode: linkedWorkSpaces?.[0]?.customerCode,
      })
    );
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
      params: {
        id: 1,
      },
    });
  };

  React.useEffect(() => {
    fetchCumulativeSchemes({
      workspaceId: linkedWorkSpaces?.[0]?.principalWorkspaceId,
      body: {},
    });
  }, []);

  React.useEffect(() => {
    if (cumulativeSchemeRes.isSuccess) {
    }
  }, [cumulativeSchemeRes]);

  const isShowSchemes = React.useMemo(
    () =>
      cumulativeSchemeRes.isLoading ||
      (cumulativeSchemeRes.isSuccess && cumulativeSchemeRes.data.length > 0),
    [cumulativeSchemeRes]
  );

  return isShowSchemes || cumulativeSchemeRes.data?.length > 0 ? (
    <ScrollView
      style={[globalStyles.mT16]}
      contentContainerStyle={{ gap: 12, alignItems: 'center' }}
    >
      {cumulativeSchemeRes.isLoading
        ? Array(2)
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
            <CumulativeSchemeCard
              key={index}
              scheme={scheme}
            />
          ))}
    </ScrollView>
  ) : (
    <View style={[globalStyles.flex1, globalStyles.flexColAlCenterJcCenter]}>
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.NO_SCHEME_FOUND}
      </Text>
    </View>
  );
};
