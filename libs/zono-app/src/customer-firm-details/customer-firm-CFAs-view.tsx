import React, { useState, useEffect } from 'react';
import { ScrollView, View, FlatList } from 'react-native';
import {
  getSellerCustomerDetail,
  getWorkspace,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  CFADivisonListItem,
  colors,
  EmptyStateView,
  globalStyles,
  Strings,
  SVGS,
  Text,
} from '@zonofi/zono-app';

interface DivisionItem {
  id: any;
  name: string;
  assignedToCustomer?: boolean;
}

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
  const workspaceData = useAppSelector(getWorkspace);
  const workspaceId = workspaceData.id;
  const [cfaDivisionsAPI, cfaDivisionsAPIResponse] = useLazyGetDivisionsQuery();

  const [isEdit, setIsEdit] = useState(false);
  const [itemIndex, setItemIndex] = useState(0);
  const [cfaData, setCfaData] = useState([]);

  const { cfa = [] } = getSellerCustomer;
  const totalCFAs = cfa.length || '0';
  const totalDivisions = cfa?.reduce(
    (sum, cfa) => sum + cfa?.divisions?.length,
    0
  );

  useEffect(() => {
    const updatedCfa = cfa.map((item) => ({
      ...item,
      showDivision: false,
      divisions: item.divisions.map((division) => ({
        ...division,
        assignedToCustomer: true,
        originalDivision: true,
      })),
    }));

    setCfaData(updatedCfa);
  }, [cfa]);

  useEffect(() => {
    cfaDivisionsAPI({
      workspaceId,
    });
  }, []);

  const combinedDivisions = (index: number) => {
    const customerAssignedDivisions = cfaData[index]?.divisions ?? [];
    const allDivisions =
      cfaDivisionsAPIResponse?.data?.divisions?.map(
        (allDivision: DivisionItem) => ({
          ...allDivision,
          assignedToCustomer: customerAssignedDivisions.some(
            (assignedDivision: { id: any }) =>
              assignedDivision.id === allDivision.id
          ),
          originalDivision: customerAssignedDivisions.some(
            (assignedDivision: { id: any }) =>
              assignedDivision.id === allDivision.id
          ),
        })
      ) || [];

    const allDivisionsWithAllOption = [
      {
        name: Strings.ALL_DIVISIONS,
        id: 0,
        assignedToCustomer: false,
        originalDivision: false,
      },
      ...allDivisions,
    ];

    return allDivisionsWithAllOption;
  };

  const handleEditPress = (index: number) => {
    setItemIndex(index);
    setIsEdit(true);
    let allcombinedDivisionsData: any[] = combinedDivisions(index);

    setCfaData((prevCfaData) =>
      prevCfaData.map((cfa, cfaIndex) =>
        cfaIndex === index
          ? {
              ...cfa,
              divisions: allcombinedDivisionsData.map((combinedDivision) => ({
                ...combinedDivision,
              })),
            }
          : cfa
      )
    );
  };

  const handleCancelPress = (index: number) => {
    setItemIndex(0);
    setIsEdit(false);

    const originalDivisions = cfa[index].divisions;
    setCfaData((prevCfaData) =>
      prevCfaData.map((cfa, cfaIndex) =>
        cfaIndex === index
          ? {
              ...cfa,
              divisions: originalDivisions.map((division: DivisionItem) => ({
                ...division,
                assignedToCustomer: true,
                originalDivision: true,
              })),
            }
          : cfa
      )
    );
  };

  const onDivisionSelection = (
    item: any,
    divIndex: number,
    cfaIndex: number
  ) => {
    setCfaData((prevData) =>
      prevData.map((cfa, prevCfaIndex) => {
        if (prevCfaIndex === cfaIndex) {
          if (item.id === 0) {
            const updatedDivisions = cfa.divisions.map((division: any) => {
              return {
                ...division,
                assignedToCustomer: !item.assignedToCustomer,
              };
            });
            return { ...cfa, divisions: updatedDivisions };
          } else {
            const updatedDivisions = cfa.divisions.map(
              (item: { assignedToCustomer: any }, index: number) =>
                divIndex === index
                  ? {
                      ...item,
                      assignedToCustomer: !item?.assignedToCustomer,
                    }
                  : item
            );
            return { ...cfa, divisions: updatedDivisions };
          }
        }
        return cfa;
      })
    );
  };

  const onShowDivisionPress = (index: any) => {
    setCfaData((prevCfaData) =>
      prevCfaData.map((cfa, idx) => ({
        ...cfa,
        showDivision: idx === index ? !cfa.showDivision : false,
      }))
    );
  };

  const onSaveCfaDivisiosPress = (index: any) => {
    const filteredData = cfaData.map((item) => ({
      cfaCode: item.cfaCode,
      divisionCodes: item.divisions
        .filter(
          (division: { id: number; assignedToCustomer: boolean }) =>
            division.id !== 0 && division.assignedToCustomer === true
        )
        .map((division: { code: any }) => ({ code: division.code })),
    }));
    onCfasDivisionSave?.(filteredData);
  };

  const onRemoveCfaPress = (index: any) => {
    const filteredData = cfaData
      .filter((item, itemIndex) => itemIndex !== index)
      .map((item) => ({
        cfaCode: item.cfaCode,
        divisionCodes: item.divisions
          .filter(
            (division: { id: number; assignedToCustomer: boolean }) =>
              division.id !== 0 && division.assignedToCustomer === true
          )
          .map((division: { code: any }) => ({ code: division.code })),
      }));
    onCfasDivisionRemove?.(filteredData);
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
              isEdit={isEdit}
              itemIndex={itemIndex}
              handleEditPress={handleEditPress}
              handleCancelPress={handleCancelPress}
              onDivisionSelection={onDivisionSelection}
              onSaveCfaDivisiosPress={onSaveCfaDivisiosPress}
              onRemoveCfaPress={onRemoveCfaPress}
              handleShowDivisionPress={onShowDivisionPress}
              loading={loading}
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
