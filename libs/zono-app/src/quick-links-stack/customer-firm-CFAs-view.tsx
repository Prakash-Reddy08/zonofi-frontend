import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { Divider } from 'react-native-paper';
import {
  getSellerCustomerDetail,
  getWorkspace,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { EmptyStateView } from '../common';

interface Division {
  name: string;
}

interface Cfa {
  id: number;
  name: string;
  divisions: Division[];
}

export const CustomerFirmCFAsDivisionView: React.FC = () => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const workspaceData = useAppSelector(getWorkspace);
  const workspaceId = workspaceData.id;
  const [cfaDivisionsAPI, cfaDivisionsAPIResponse] = useLazyGetDivisionsQuery();

  const [isEdit, setIsEdit] = useState(false);
  const [itemIndex, setItemIndex] = useState(0);

  useEffect(() => {
    cfaDivisionsAPI({
      workspaceId,
    });
  }, []);

  const { cfa = [] } = getSellerCustomer;

  const totalCFAs = cfa.length;
  const totalDivisions = cfa.reduce(
    (sum, cfa) => sum + cfa.divisions.length,
    0
  );

  const handleEditPress = useCallback((index: number) => {
    setItemIndex(index);
    setIsEdit(true);
  }, []);

  const handleCancelPress = useCallback(() => {
    setItemIndex(0);
    setIsEdit(false);
  }, []);

  const renderDivisionItem = useCallback(
    (item: Division, cfaIndex: number) => (
      <TouchableOpacity
        key={item?.name}
        activeOpacity={0.7}
        disabled={!(isEdit && itemIndex === cfaIndex)}
        style={globalStyles.m4}
      >
        <View
          style={[
            globalStyles.pH8,
            globalStyles.pV6,
            globalStyles.borderRd6,
            globalStyles.flexRowAlCenter,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium13,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {item?.name}
          </Text>
          {isEdit && itemIndex === cfaIndex && (
            <View style={globalStyles.mL5}>
              <Icon
                type="antdesign"
                name="closecircleo"
                color={colors['lightTheme'].secondaryTextBlack}
                size={14}
              />
            </View>
          )}
        </View>
      </TouchableOpacity>
    ),
    [isEdit, itemIndex]
  );

  const renderCfaItem = useCallback(
    ({ item, index }: { item: Cfa; index: number }) => (
      <View key={item?.id} style={globalStyles.mB8}>
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.p16,
            globalStyles.pT20,
            globalStyles.borderRdTop12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View style={globalStyles.flexRowAlCenter}>
            <Icon
              type="feather"
              name="map-pin"
              color={colors['lightTheme'].secondaryTextBlack}
              size={16}
            />
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.mL8,
                { color: colors['lightTheme'].secondaryTextBlack },
              ]}
            >
              {item?.name}
            </Text>
          </View>
          {!isEdit || index !== itemIndex ? (
            <TouchableOpacity
              activeOpacity={0.7}
              style={globalStyles.flexRowAlCenter}
              onPress={() => handleEditPress(index)}
            >
              <SVGS.FirmEdit />
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.mL8,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.EDIT}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
        <Divider style={globalStyles.divider} />
        <View
          style={[
            globalStyles.pV16,
            globalStyles.flexRow,
            globalStyles.flexWrap,
            globalStyles.pH12,
            {
              backgroundColor: colors['lightTheme'].white,
              borderBottomLeftRadius: isEdit && index === itemIndex ? 0 : 12,
              borderBottomRightRadius: isEdit && index === itemIndex ? 0 : 12,
            },
          ]}
        >
          {item?.divisions?.map((division) =>
                renderDivisionItem(division, index)
              )}
        </View>
        {isEdit && index === itemIndex && (
          <>
            <Divider style={globalStyles.divider} />
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.borderRdBottom12,
                globalStyles.p16,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <TouchableOpacity activeOpacity={0.7}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].red70Opacity },
                  ]}
                >
                  {Strings.REMOVE_CFA}
                </Text>
              </TouchableOpacity>
              <View style={globalStyles.flexRowAlCenter}>
                <TouchableOpacity
                  onPress={handleCancelPress}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].textSecondary },
                    ]}
                  >
                    {Strings.CANCEL}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.7}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      globalStyles.mL22,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.SAVE}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>
    ),
    [isEdit, itemIndex, handleEditPress, handleCancelPress, renderDivisionItem]
  );

  const memoizedFlatList = useMemo(() => {
    return (
      <FlatList
        data={cfa}
        //@ts-ignore
        renderItem={renderCfaItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={() => (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={Strings.NO_CFAS}
          />
        )}
      />
    );
  }, [cfa, renderCfaItem]);

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      <Text
        style={[
          { color: colors['lightTheme'].secondaryBlack },
          globalStyles.ttHovesDemiBold10,
          globalStyles.mH16,
          globalStyles.mT20,
          globalStyles.mB12,
          globalStyles.letterSpaceOneAndtwoTenth,
        ]}
      >
        {`${totalCFAs} ${Strings.CFAS}  ${
          Strings.DOT_SEPERATOR_M
        }  ${totalDivisions} ${Strings.DIVISION.toUpperCase()}`}
      </Text>
      <View style={[globalStyles.pH16, globalStyles.flex1]}>
        {memoizedFlatList}
      </View>
    </ScrollView>
  );
};
