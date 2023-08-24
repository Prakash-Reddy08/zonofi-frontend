import React, { useEffect, useState } from 'react';
import { ReturnStackNavProps } from '../../navigation';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import {
  IconButtonGroup,
  ReturnBatchItem,
  ReturnDetailsSummary,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  useAppSelector,
  useGetReturnDetailsMutation,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

export const ReturnDetailsScreen: React.FC<
  ReturnStackNavProps<'ReturnDetailsScreen'>
> = ({ route }) => {
  const returnId = route.params?.id;

  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);

  // variables
  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const handleCloseModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);
  const handleSheetChanges = React.useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [fetch, response] = useGetReturnDetailsMutation();

  const [sortDirection, setSortDirection] = useState('DESC');
  const [sortBy, setSortBy] = useState('pts');

  useEffect(() => {
    const getReturnDetails = () => {
      if (selectedPrincipal) {
        let body: any = {
          returnOrderId: returnId.toString(),
          includeProduct: true,
          customerId: selectedPrincipal.inviteId,
          // customerId: '63c8a2b7-3f35-4192-98b3-c1dbe5cf72a8',
          sortBy: sortBy,
          sortDirection: sortDirection,
          includeComments: true,
        };
        if (searchTerm && searchTerm.length > 2) {
          body = { ...body, searchKeyword: searchTerm };
        }
        fetch({
          workSpaceId: selectedPrincipal?.sellerId,
          // workSpaceId: '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
          body,
          dispatchFilters: Object.keys(appliedFilters).length === 0,
        });
      }
    };

    getReturnDetails();
  }, [selectedPrincipal, returnId, sortBy, sortDirection]);

  return (
    <ScrollView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].brightGray },
      ]}
    >
      <ReturnDetailsSummary summary={response?.data} />
      <IconButtonGroup
        onFirstItemPress={handlePresentModalPress}
        isReturn={true}
      />
      <View
        style={[
          globalStyles.borderRd8,
          globalStyles.mH12,
          globalStyles.pV16,
          globalStyles.pH12,
          globalStyles.mV12,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <Text
            style={[
              globalStyles.poppinBold16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.RETURN_BATCHES}
          </Text>
          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity style={[globalStyles.mR12]}>
              <Icon
                type="evilicon"
                name="search"
                size={28}
                color={colors['lightTheme'].grey}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Icon
                name="sliders"
                type="font-awesome"
                size={25}
                color={colors['lightTheme'].grey}
              />
            </TouchableOpacity>
          </View>
        </View>
        <Divider style={[globalStyles.divider]} />
        {response?.data?.lines?.map((item) => (
          <ReturnBatchItem item={item} />
        ))}
      </View>
    </ScrollView>
  );
};
