import React, { useState, useEffect } from 'react';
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
  loading?: {
    save: boolean;
    remove: boolean;
  };
}

export const CustomerFirmCFAsDivisionView: React.FC<
  CustomerFirmCFAsDivisionViewProps
> = ({ onCfasDivisionSave, onCfasDivisionRemove, loading }) => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const divisionData = useAppSelector(getDivisionListData);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);

  const [cfaData, setCfaData] = useState([]);

  const { cfa } = getSellerCustomer ?? {};
  const totalCFAs = cfa.length || '0';
  const totalDivisions = cfa?.reduce(
    (sum, cfa) => sum + cfa?.divisions?.length,
    0
  );
  const [editCfaId, setEditCfaId] = useState<string | null>(null);

  useEffect(() => {
    if (!isEmpty(cfa)) {
      cfa.forEach((cfaItem) => {
        const cfaObj = {
          id: cfaItem.id,
          supplierName: cfaItem.name,
          fulfillmentLocationCode: cfaItem.cfaCode,
        };

        cfaItem.divisions.forEach((divisionItem) => {
          const division = {
            id: divisionItem.id,
            name: divisionItem.name,
            code: divisionItem.code,
          };

          dispatch(updateSelectedCfaWithDivisions({ cfa: cfaObj, division }));
        });
      });

      dispatch(updateShowDivisionIdsData({ items: cfa }));
      setCfaData(cfa);
    }
  }, [cfa]);

  const handleEditPress = (id: string) => {
    if (editCfaId === id) {
      setEditCfaId(null);
    } else {
      setEditCfaId(id);
    }
  };

  const handleCancelPress = (id: string) => {
    setEditCfaId(null);
  };

  const onDivisionSelection = (cfa: Location, division: DivisionDaum) => {
    dispatch(updateSelectedCfaWithDivisions({ cfa, division }));
  };

  const onShowDivisionPress = (item: any) => {
    setEditCfaId(null);
    dispatch(updateShowDivisionIdsData({ idToCheck: item.id }));
  };

  const renderDivisionItems = (item: Location) => {
    const divisions =
      item.id === editCfaId ? divisionData?.divisions : item?.divisions;

    const isDivisionSelected = (cfaId: string, divisionId: string) => {
      return selectedCfaDivisions.some(
        (cfa) =>
          cfa.id === cfaId &&
          cfa.division.some((division) => division.id === divisionId)
      );
    };
    return (
      <>
        <Divider style={globalStyles.divider} />
        <View
          style={[
            globalStyles.pV16,
            globalStyles.flexRow,
            globalStyles.flexWrap,
            globalStyles.pH12,
            globalStyles.borderRdBottom12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {divisions?.map((division: DivisionDaum) => {
            return (
              <DivisionItemView
                key={division.id}
                item={division}
                onPress={() => {
                  const cfa = {
                    id: item.id,
                    supplierName: item.supplierName,
                    fulfillmentLocationCode: item.fulfillmentLocationCode,
                  };

                  const selectedDivision = {
                    id: division.id,
                    name: division.name,
                    code: division.code,
                  };
                  onDivisionSelection?.(cfa, selectedDivision);
                }}
                isEdit={item.id === editCfaId}
                isSelected={isDivisionSelected(item.id, division.id)}
              />
            );
          })}
        </View>
      </>
    );
  };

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
        <FlatList
          data={cfaData}
          //@ts-ignore
          renderItem={({ item, index }) => (
            <CFADivisonListItem
              item={item}
              index={index}
              handleEditPress={handleEditPress}
              handleShowDivisionPress={onShowDivisionPress}
              loading={loading}
              renderDivisionItems={renderDivisionItems}
              handleCancelPress={handleCancelPress}
            />
          )}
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
