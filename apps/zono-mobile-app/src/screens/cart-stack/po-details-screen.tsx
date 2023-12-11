import {
  POLines,
  PoFile,
  dispatch,
  getActivePoOrderFiles,
  getCurrentPOFile,
  getSelectedPrincipalAccount,
  store,
  updateCurrentPoFile,
  updateSelectedPos,
  useAppSelector,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import {
  CartScreenModalGroup,
  CartScreenModalGroupRefObject,
  CheckoutButton,
  PoDetailsPrimaryInfo,
  PoFileTemplateStatus,
  PoProductsList,
  Toast,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React, { useEffect, useMemo } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartStackNavProps } from '../../navigation';
import _ from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

export const PoDetailsScreen: React.FC<
  CartStackNavProps<'PoDetailsScreen'>
> = ({ route, navigation }) => {
  const poFileId = route?.params?.id;

  const allPoFiles = getActivePoOrderFiles(store.getState());
  const cartScreenModalGroupRef =
    React.useRef<CartScreenModalGroupRefObject>(null);

  const onDeletePoFile = (id: string) => {
    cartScreenModalGroupRef?.current?.onDeletePoFile(id);
  };

  let foundPoDetail: PoFile;
  if (poFileId) {
    foundPoDetail = allPoFiles.find((val) => val.id === poFileId);
  }

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const poFile = useAppSelector(getCurrentPOFile);
  const [fetch, response] = useGetTrackPODetailsMutation();

  useEffect(() => {
    fetch({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      body: { pofileId: poFileId, includeInCartItemsOnly: true },
    });
  }, [poFileId]);

  useEffect(() => {
    const T = poFile?.lines?.some(
      (val) => val.status === PoFileTemplateStatus.ORDER_CREATED
    );
    if (T) {
      dispatch(updateSelectedPos(poFileId));
    } else dispatch(updateSelectedPos([]));
  }, [poFile]);

  const onDeletePress = (data: POLines[]) => {
    cartScreenModalGroupRef?.current?.deletePoFileLineIdsInThePoFile<POLines>(
      data,
      poFileId
    );
  };

  const onCheckoutPress = () => {
    cartScreenModalGroupRef?.current?.showCheckOutModal();
  };

  const mappedLineCount = useMemo(
    () =>
      poFile?.lines?.filter((x) =>
        (
          [
            PoFileTemplateStatus.ORDER_CREATED,
            PoFileTemplateStatus.MAPPED,
          ] as string[]
        ).includes(x?.status)
      )?.length,
    [poFile]
  );

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        globalStyles.flexColJcSpaceBetn,
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
      {response?.isLoading ? (
        <ActivityIndicator
          size={'large'}
          color={colors['lightTheme'].crayolaBlue}
        />
      ) : (
        <ScrollView nestedScrollEnabled style={[globalStyles.mH12]}>
          {!_.isNil(foundPoDetail) && (
            <View
              style={[
                globalStyles.flex1,
                globalStyles.borderRd8,
                { backgroundColor: colors['lightTheme'].secondary },
              ]}
            >
              <View
                style={[
                  globalStyles.mV16,
                  globalStyles.flexRowAlCenterJcSpaceAr,
                ]}
              >
                <PoDetailsPrimaryInfo
                  skuCount={poFile?.lines?.length || 0}
                  mappedLineCount={mappedLineCount || 0}
                  poNumber={poFile?.poNumber || '-'}
                  uploadedDate={poFile?.uploadedDate}
                  totalAmt={Number(poFile?.totalWithTax) || 0}
                  status={poFile?.status}
                />
                <TouchableOpacity
                  onPress={() => {
                    onDeletePoFile(poFileId);
                  }}
                >
                  <Icon
                    name="trash"
                    type="evilicon"
                    color={colors['lightTheme'].grey}
                    size={25}
                    style={[globalStyles.mR16]}
                  />
                </TouchableOpacity>
              </View>
              <PoProductsList
                data={poFile?.lines}
                poFileId={foundPoDetail?.id}
                freshDeskTicketId={foundPoDetail?.freshdeskTicketId}
                onDeletePress={onDeletePress}
                importSource={foundPoDetail?.importSource}
              />
            </View>
          )}
        </ScrollView>
      )}
      <CheckoutButton onPress={onCheckoutPress} />
      <CartScreenModalGroup
        navigation={navigation}
        enableOrderDetailsCheckOutModal={false}
        ref={cartScreenModalGroupRef}
      />
      <Toast />
    </SafeAreaView>
  );
};
