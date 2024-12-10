import React, { useEffect, useMemo } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  POLines,
  PoFile,
  PoOrderDetailsResponse,
  dispatch,
  extractDataFromPO,
  getActivePoOrderFiles,
  getCurrentPOFile,
  getSelectedPrincipalAccount,
  getUserData,
  store,
  updateSelectedPos,
  useAppSelector,
  useGetLoggedInUserType,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import _, { startCase } from 'lodash';
import Icon from 'react-native-easy-icon';
import { getFormattedAmount } from '@zonofi/common';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { Tag, Text, Toast } from '../common';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import {
  CartScreenModalGroup,
  HeaderWithSub,
} from '../bottom-navigation-stack';
import { SVGS } from '../assets';
import {
  CartScreenModalGroupRefObject,
  InviteUserType,
  PoFileTemplateStatus,
} from '../types';
import { CartPoDetailsCheckoutButton } from './cart-po-details-checkout-button';
import { PoProductsList } from './po-products-list';

export const PoDetails: React.FC<{
  poId: string;
  onInfoModalOpenPress?: (val: any) => void;
}> = ({ poId, onInfoModalOpenPress }) => {
  const poFileId = poId;

  const allPoFiles = getActivePoOrderFiles(store.getState());
  const cartScreenModalGroupRef =
    React.useRef<CartScreenModalGroupRefObject>(null);
  const userData = useAppSelector(getUserData);
  const isSales = useGetLoggedInUserType() === InviteUserType.SALES_LOWER;
  const isNotShowCartCheckoutButton =
    userData?.workspaceRoles?.[0] === 'member' && isSales;
  const onDeletePoFile = (id: string) => {
    cartScreenModalGroupRef?.current?.onDeletePoFile(id);
  };

  let foundPoDetail: PoFile | undefined = undefined;
  if (poFileId) {
    foundPoDetail = allPoFiles.find((val) => val.id === poFileId);
  }

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const poFile = useAppSelector(getCurrentPOFile);
  const orderSummary = extractDataFromPO(poFile);
  const [fetch, response] = useGetTrackPODetailsMutation();
  const navigation = useNavigation();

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

  return (
    <>
      <ScrollView
        contentContainerStyle={[
          !isNotShowCartCheckoutButton ? globalStyles.pB80 : globalStyles.pB120,
        ]}
      >
        <ScrollView
          nestedScrollEnabled
          style={[globalStyles.mH12, globalStyles.pB50]}
        >
          {!_.isNil(foundPoDetail) && (
            <View
              style={[
                globalStyles.flex1,
                globalStyles.borderRd8,
                globalStyles.pH12,
                { backgroundColor: colors['lightTheme'].secondary },
              ]}
            >
              <PoDetailsSummary
                poFile={poFile}
                poFileId={poFileId}
                onDeletePoFile={onDeletePoFile}
              />
              <View
                style={[
                  {
                    borderWidth: 1,
                    borderColor: colors['lightTheme'].grey50Opacity,
                  },
                  globalStyles.borderRd16,
                ]}
              >
                <PoProductsList
                  data={poFile?.lines || []}
                  poFileId={foundPoDetail?.id}
                  freshDeskTicketId={foundPoDetail?.freshdeskTicketId || ''}
                  onDeletePress={onDeletePress}
                  importSource={foundPoDetail?.importSource}
                  onInfoModalOpenPress={onInfoModalOpenPress}
                  orderSummary={orderSummary}
                />
              </View>
            </View>
          )}
        </ScrollView>
        <CartScreenModalGroup
          navigation={navigation}
          enableOrderDetailsCheckOutModal={false}
          ref={cartScreenModalGroupRef}
        />
        <Toast />
      </ScrollView>
      {!isNotShowCartCheckoutButton && (
        <CartPoDetailsCheckoutButton
          onPress={onCheckoutPress}
          total={Number(poFile?.totalWithTax) || 0}
        />
      )}
    </>
  );
};

interface PoDetailsSummaryProps {
  poFile: PoOrderDetailsResponse;
  poFileId: string;
  onDeletePoFile: (id: string) => void;
}

const PoDetailsSummary: React.FC<PoDetailsSummaryProps> = ({
  poFile,
  poFileId,
  onDeletePoFile,
}) => {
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
  const isTempalateNotFound = useMemo(
    () =>
      (
        [
          PoFileTemplateStatus.PARSING_FAILED,
          PoFileTemplateStatus.TEMPLATE_NOT_AVAILABLE,
        ] as string[]
      ).includes(poFile?.status),
    [poFile?.status]
  );

  const isZero = (num: number) => {
    return num === 0;
  };

  const poDetailsSummary = React.useMemo(
    () => ({
      skuCount: poFile?.lines?.length || 0,
      mappedLineCount: mappedLineCount || 0,
      poNumber: poFile?.poNumber || '-',
      uploadedDate: poFile?.uploadedDate,
      totalAmt: Number(poFile?.totalWithTax) || 0,
      status: poFile?.status,
    }),
    [poFile]
  );

  return (
    <>
      <View
        style={[globalStyles.mV16, globalStyles.flexRowAlCenterJcSpaceBetn]}
      >
        <View style={[globalStyles.flex90Percent]}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.lineHeight24,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.PO_NUMBER}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              {
                letterSpacing: 0.16,
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {poDetailsSummary.poNumber}
          </Text>
          <View
            style={[
              globalStyles.flexWrap,
              globalStyles.flexRow,
              globalStyles.mT10,
            ]}
          >
            {!isZero(poDetailsSummary.skuCount) && (
              <Tag
                backgroundColor={colors['lightTheme'].antiqueWhite}
                text={Strings.MAPPED_DIVISION.replace(
                  'X',
                  poDetailsSummary.mappedLineCount?.toString()
                ).replace('Y', poDetailsSummary.skuCount.toString())}
                textColor={colors['lightTheme'].milkChocolate}
                containerStyle={[
                  globalStyles.mR4,
                  globalStyles.mB4,
                  globalStyles.borderRd2,
                ]}
                iconLeft={<SVGS.RightArrowDot />}
              />
            )}
            <Tag
              backgroundColor={colors['lightTheme'].grey25Opacity}
              text={Strings.TOTAL_AMT.replace(
                'X',
                poDetailsSummary.totalAmt === 0
                  ? '-'
                  : getFormattedAmount(poDetailsSummary.totalAmt)
              )}
              textColor={colors['lightTheme'].black}
              containerStyle={[
                globalStyles.mR4,
                globalStyles.mB4,
                globalStyles.borderRd2,
              ]}
            />
            {isTempalateNotFound && (
              <Tag
                backgroundColor={colors['lightTheme'].darkRed15Opacity}
                text={Strings.TEMP_NOT_FOUND}
                textColor={colors['lightTheme'].danger}
                containerStyle={[
                  globalStyles.mR4,
                  globalStyles.mB4,
                  globalStyles.borderRd2,
                ]}
                iconLeft={<SVGS.Warning />}
              />
            )}
          </View>
        </View>
        <TouchableOpacity
          onPress={() => {
            onDeletePoFile(poFileId);
          }}
        >
          <Icon
            name="trash"
            type="evilicon"
            color={colors['lightTheme'].danger}
            size={30}
          />
        </TouchableOpacity>
      </View>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pV12,
          globalStyles.mB20,
          { width: ACTUAL_WIDTH * 0.8 },
        ]}
      >
        <HeaderWithSub
          headerFontStyle={globalStyles.ttHovesMedium12}
          subFontStyle={globalStyles.ttHovesMedium14}
          header={Strings.CREATED_ON}
          sub={moment(poFile?.uploadedDate).format('MMMM DD, YYYY') || '-'}
          alignContents="flex-start"
        />
        <HeaderWithSub
          headerFontStyle={globalStyles.ttHovesMedium12}
          subFontStyle={globalStyles.ttHovesMedium14}
          header={Strings.NET_AMOUNT}
          sub={getFormattedAmount(poDetailsSummary.totalAmt)}
          alignContents="flex-start"
        />
        <HeaderWithSub
          headerFontStyle={globalStyles.ttHovesMedium12}
          subFontStyle={globalStyles.ttHovesMedium14}
          header={Strings.ORDER_TYPE}
          sub={`${startCase(poFile?.importSource || 'manual')} Order`}
          alignContents="flex-start"
        />
      </View>
    </>
  );
};
