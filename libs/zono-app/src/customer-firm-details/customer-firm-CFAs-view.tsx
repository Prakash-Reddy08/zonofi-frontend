import React, { useCallback } from 'react';
import { ScrollView, View, FlatList } from 'react-native';
import { DivisionDaum, Location } from '@zonofi/seller-rtk-store';
import { useCustomerFirmCfaDivision } from '../hooks';
import { Divider, EmptyStateView, Text } from '../common';
import { colors, globalStyles } from '../styles';
import { DivisionItemView } from './division-item-view';
import { CFADivisonListItem } from './cfa-divisions-list-item';
import { Strings } from '../locales';
import { SVGS } from '../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface CustomerFirmCFAsDivisionViewProps {
  onCfasDivisionSave: (item: any) => void;
  onCfasDivisionRemove: (item: any) => void;
}

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CustomerFirmCFAsDivisionView: React.FC<
  CustomerFirmCFAsDivisionViewProps
> = ({ onCfasDivisionSave, onCfasDivisionRemove }) => {
  const {
    cfaData,
    totalCFAs,
    totalDivisions,
    editCfaId,
    handleEditPress,
    handleCancelPress,
    onDivisionSelection,
    onShowDivisionPress,
    onSaveCfaDivisionsPress,
    onRemoveCfaPress,
    divisionData,
    loading,
  } = useCustomerFirmCfaDivision({ onCfasDivisionSave, onCfasDivisionRemove });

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
            {divisions?.map((dItem) => {
              const division = dItem as DivisionDaum;
              return (
                <DivisionItemView
                  key={division.id}
                  item={division}
                  cfaId={item.id}
                  onPress={() => {
                    const cfa = {
                      id: item.id,
                      supplierName: item.supplierName,
                      fulfillmentLocationCode:
                        item.fulfillmentLocationCode ?? item?.cfaCode,
                    };

                    const selectedDivision = {
                      id: division.id,
                      name: division.name,
                      code: division.code,
                      isActive: division?.isActive ?? true,
                    };
                    onDivisionSelection?.(cfa, selectedDivision);
                  }}
                  isEdit={item.id === editCfaId}
                />
              );
            })}
          </View>
        </>
      );
    },
    [divisionData?.divisions, editCfaId, onDivisionSelection],
  );

  const renderCFADivisonListItem = useCallback(
    ({ item, index }) => (
      <CFADivisonListItem
        key={index}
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
    ],
  );

  if (loading) {
    return (
      <View style={[globalStyles.alignItemsCenter]}>
        {Array(3)
          .fill(0)
          .map((_, index) => (
            <ShimmerView
              key={index}
              height={ACTUAL_HEIGHT * 0.14}
              width={ACTUAL_WIDTH * 0.92}
              visible={false}
              shimmerStyle={[globalStyles.borderRd8, globalStyles.mT10]}
            />
          ))}
      </View>
    );
  }

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      {totalCFAs && totalDivisions && (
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
      )}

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
