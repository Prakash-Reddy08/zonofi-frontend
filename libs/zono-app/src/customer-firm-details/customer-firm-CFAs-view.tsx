import React, { useState, useEffect, useCallback } from 'react';
import { ScrollView, View, FlatList } from 'react-native';
import {
  DivisionDaum,
  dispatch,
  getDivisionListData,
  getSellerCustomerDetail,
  updateShowDivisionIdsData,
  useAppSelector,
  Location,
  updateSelectedCfaWithDivisions,
  getSelectedCfaWithDivisions,
  updateShowLoaderState,
} from '@zonofi/seller-rtk-store';
import {
  CFADivisonListItem,
  colors,
  Divider,
  DivisionItemView,
  EmptyStateView,
  globalStyles,
  Strings,
  SVGS,
  Text,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';

interface CustomerFirmCFAsDivisionViewProps {
  onCfasDivisionSave: (item: any) => void;
  onCfasDivisionRemove: (item: any) => void;
}

export const CustomerFirmCFAsDivisionView: React.FC<
  CustomerFirmCFAsDivisionViewProps
> = ({ onCfasDivisionSave, onCfasDivisionRemove }) => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const divisionData = useAppSelector(getDivisionListData);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);

  const [cfaData, setCfaData] = useState([]);
  const [editCfaId, setEditCfaId] = useState<string | null>(null);

  const { cfa } = getSellerCustomer ?? {};
  const totalCFAs = cfa?.length || '0';
  const totalDivisions = cfa?.reduce(
    (sum, cfaItem) => sum + cfaItem.divisions?.length || 0,
    0
  );

  useEffect(() => {
    if (!isEmpty(cfa)) {
      setCfaData(cfa);
    }
  }, [cfa]);

  const handleEditPress = (id: string) => {
    setEditCfaId(editCfaId === id ? null : id);
  };

  const handleCancelPress = (id: string) => {
    setEditCfaId(null);
  };

  const onDivisionSelection = useCallback(
    (cfa: Location, division: DivisionDaum) => {
      dispatch(
        updateSelectedCfaWithDivisions({
          cfa,
          division,
          type: 'single',
        })
      );
    },
    [dispatch]
  );

  const onShowDivisionPress = useCallback(
    (item: Location) => {
      setEditCfaId(null);
      dispatch(updateShowDivisionIdsData({ idToCheck: item.id }));
    },
    [dispatch]
  );

  const onSaveCfaDivisionsPress = useCallback(
    (id: string) => {
      dispatch(
        updateShowLoaderState({
          key: 'saveLoader',
          value: true,
        })
      );
      const newCfaData = selectedCfaDivisions.map((cfa) => ({
        cfaCode: cfa.fulfillmentLocationCode,
        divisionCodes: cfa.division
          .filter((division) => division.id !== '0' && division.code !== '')
          .map((division) => ({
            code: division.code,
          })),
      }));
      onCfasDivisionSave?.(newCfaData);
    },
    [selectedCfaDivisions, onCfasDivisionSave]
  );

  const onRemoveCfaPress = useCallback(
    (id: string) => {
      dispatch(
        updateShowLoaderState({
          key: 'removeLoader',
          value: true,
        })
      );
      const newCfaData = selectedCfaDivisions
        .filter((cfa) => cfa.id !== id)
        .map((cfa) => ({
          cfaCode: cfa.fulfillmentLocationCode,
          divisionCodes: cfa.division.map((division) => ({
            code: division.code,
          })),
        }));
      onCfasDivisionRemove?.(newCfaData);
    },
    [selectedCfaDivisions, onCfasDivisionRemove]
  );

  const renderDivisionItems = useCallback(
    (item: Location) => {
      const divisions =
        item.id === editCfaId ? divisionData?.divisions : item?.divisions;

      return (
        <>
          <Divider style={globalStyles.divider} />
          <View
            style={[
              globalStyles.pV16,
              globalStyles.flexRow,
              globalStyles.flexWrap,
              globalStyles.pH12,
              item.id !== editCfaId && globalStyles.borderRdBottom12,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            {divisions?.map((division: DivisionDaum) => (
              <DivisionItemView
                key={division.id}
                item={division}
                cfaId={item.id}
                onPress={() => {
                  const cfa = {
                    id: item.id,
                    supplierName: item.supplierName,
                    fulfillmentLocationCode:
                      item.fulfillmentLocationCode ?? item.cfaCode,
                  };

                  const selectedDivision = {
                    id: division.id,
                    name: division.name,
                    code: division.code,
                    isActive: division.isActive ?? true,
                  };
                  onDivisionSelection?.(cfa, selectedDivision);
                }}
                isEdit={item.id === editCfaId}
              />
            ))}
          </View>
        </>
      );
    },
    [divisionData?.divisions, editCfaId, onDivisionSelection]
  );

  const renderCFADivisonListItem = useCallback(
    ({ item, index }) => (
      <CFADivisonListItem
        item={item}
        index={index}
        handleEditPress={handleEditPress}
        handleShowDivisionPress={onShowDivisionPress}
        renderDivisionItems={renderDivisionItems}
        handleCancelPress={handleCancelPress}
        isEdit={item.id === editCfaId}
        onSaveCfaDivisionsPress={onSaveCfaDivisionsPress}
        onRemoveCfaPress={onRemoveCfaPress}
      />
    ),
    [
      handleEditPress,
      onShowDivisionPress,
      renderDivisionItems,
      handleCancelPress,
      editCfaId,
      onSaveCfaDivisionsPress,
      onRemoveCfaPress,
    ]
  );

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
        {`${totalCFAs} ${Strings.CFAS} ${
          Strings.DOT_SEPERATOR_M
        } ${totalDivisions} ${Strings.DIVISION.toUpperCase()}`}
      </Text>
      <View style={[globalStyles.pH12, globalStyles.flex1]}>
        <FlatList
          data={cfaData}
          renderItem={({ item, index }) =>
            renderCFADivisonListItem({ item, index })
          }
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={Strings.NO_CFAS}
            />
          )}
          contentContainerStyle={[globalStyles.pB50]}
        />
      </View>
    </ScrollView>
  );
};
