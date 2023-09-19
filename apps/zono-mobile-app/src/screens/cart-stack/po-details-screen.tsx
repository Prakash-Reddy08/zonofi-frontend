import {
  POLineData,
  PoFile,
  getActivePoOrderFiles,
  getSelectedPrincipalAccount,
  useAppSelector,
  useDeletePoFileMutation,
} from '@zonofi/seller-rtk-store';
import {
  CheckoutModal,
  PoDetailsPrimaryInfo,
  PoProductsList,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React, { useEffect, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartStackNavProps } from '../../navigation';
import _ from 'lodash';
import { Divider } from 'react-native-paper';

export const PoDetailsScreen: React.FC<
  CartStackNavProps<'PoDetailsScreen'>
> = ({ navigation, route }) => {
  const poDetails = useAppSelector(getActivePoOrderFiles);
  let foundPoDetail: PoFile;
  if (route?.params?.id) {
    foundPoDetail = poDetails.find((val) => val.id === route?.params?.id);
  }
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [deletePo, poDeleteResponse] = useDeletePoFileMutation();
  const [isVisible, setIsVisible] = React.useState(false);
  const [deleteLines, setDeleteLines] = React.useState<POLineData[]>([]);

  const onDeletePress = (data: POLineData[]) => {
    setDeleteLines(data);
    setIsVisible(true);
  };

  const onDeletePo = () => {
    deletePo({
      workspaceId: selectedPrincipal.principalWorkspaceId,
      poFileLineIds: deleteLines?.map((x) => x.id),
      poFileId: foundPoDetail?.id,
      customerId: selectedPrincipal?.inviteId,
    });
  };

  useEffect(() => {
    if (poDeleteResponse?.isSuccess) {
      setIsVisible(false);
    }
  }, [poDeleteResponse]);

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].tertiary },
      ]}
    >
      <ScrollView style={[globalStyles.mH12, globalStyles.mV12]}>
        {!_.isNil(foundPoDetail) && (
          <View
            style={[
              globalStyles.flex1,
              globalStyles.borderRd8,
              { backgroundColor: colors['lightTheme'].secondary },
            ]}
          >
            <View>
              <PoDetailsPrimaryInfo item={foundPoDetail} />
            </View>
            <Divider style={[globalStyles.dividerBlack]} />
            <View style={[globalStyles.mH8]}>
              <PoProductsList
                data={foundPoDetail.lines}
                poFileId={foundPoDetail?.id}
                freshDeskTicketId={foundPoDetail?.freshdeskTicketId}
                onDeletePress={onDeletePress}
              />
            </View>
          </View>
        )}
      </ScrollView>
      <CheckoutModal
        isVisible={isVisible}
        variant={'delete'}
        cancelButtonOnPress={() => {
          setIsVisible(false);
        }}
        primaryButtonOnPress={onDeletePo}
        importSource={foundPoDetail?.importSource}
        skuCount={deleteLines?.length}
        isLoading={poDeleteResponse?.isLoading}
      />
    </SafeAreaView>
  );
};
