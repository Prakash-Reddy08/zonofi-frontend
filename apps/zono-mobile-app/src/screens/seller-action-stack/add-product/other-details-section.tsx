import {
  IAddProduct,
  AnimatedTextInput,
  colors,
  globalStyles,
  InputKeyboardType,
  SelectInput,
  Text,
  useAddProductContext,
  SellerActionStackParamList,
} from '@zonofi/zono-app';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { AssignCfaItem } from './assigned-cfa-item';
import { RouteProp, useRoute } from '@react-navigation/native';

interface Props {
  onAssignCfaBtnPress: () => void;
  onSelectDivisionBtnPress: () => void;
}

export const OtherDetailsSection: React.FC<Props> = ({
  onAssignCfaBtnPress,
  onSelectDivisionBtnPress,
}) => {
  const {
    product,
    setProduct,
    selectedCfaWithMOQ,
    selectedDivisionId,
    setSelectedCfaWithMOQ,
    divisionList,
  } = useAddProductContext();
  const selectedDivision = React.useMemo(
    () => divisionList.find((division) => division.id === selectedDivisionId),
    [divisionList, selectedDivisionId]
  );
  console.log('selected Division => ', selectedDivision);
  const { params } =
    useRoute<RouteProp<SellerActionStackParamList, 'AddProductScreen'>>();

  const inputs = React.useMemo(
    () => [
      [
        {
          type: 'text',
          keyVal: 'division',
          label: 'Head Division (Division)',
          keyboardType: InputKeyboardType.NUMBER,
        },
      ],
      [
        {
          type: 'text',
          keyVal: 'minOrderQty',
          label: 'Min Order Qty',
          keyboardType: InputKeyboardType.NUMBER,
        },
        {
          type: 'text',
          keyVal: 'maxOrderQty',
          label: 'Max Order Qty',
          keyboardType: InputKeyboardType.NUMBER,
        },
      ],
      [
        {
          type: 'text',
          keyVal: 'packSize',
          label: 'Pack Size',
          keyboardType: InputKeyboardType.NUMBER,
        },
        {
          type: 'text',
          keyVal: 'qtyMultiplier',
          label: 'Qty Multiplier',
          keyboardType: InputKeyboardType.NUMBER,
        },
      ],
      //   [
      //     {
      //       type: 'text',
      //       key: 'currentStock',
      //       label: 'Current Stock',
      //       keyboardType: InputKeyboardType.NUMBER,
      //     },
      //     {
      //       type: 'text',
      //       key: 'expiryDate',
      //       label: 'Inventory Days',
      //       keyboardType: InputKeyboardType.NUMBER,
      //     },
      //   ],
    ],
    []
  );

  const onUpdateProductInfo = (key: string, value: string) => {
    setProduct((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const onDeleteCfa = React.useCallback((id: string) => {
    setSelectedCfaWithMOQ((prev) => prev.filter((item) => item.cfaId !== id));
  }, []);

  const onUpdateMOQ = React.useCallback((id: string, val: string) => {
    setSelectedCfaWithMOQ((prev) =>
      prev.map((item) => {
        if (item.cfaId === id) {
          return {
            ...item,
            moq: val,
          };
        }

        return { ...item };
      })
    );
  }, []);

  return (
    <View style={[globalStyles.mV25, globalStyles.gap24, globalStyles.mH16]}>
      {/* option input section */}
      <View
        style={[
          globalStyles.gap24,
          globalStyles.p16,
          globalStyles.borderRd12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {inputs.map((itemRow) => (
          <View style={[globalStyles.flexRow, globalStyles.gap16]}>
            {itemRow.map((inputProps) => {
              if (inputProps.keyVal === 'division') {
                return (
                  <SelectInput
                    key={inputProps.keyVal}
                    onPress={onSelectDivisionBtnPress}
                    placeholderText=" Head Division (Division) "
                    borderColor={colors['lightTheme'].textSecondary}
                    labeltextColor={colors['lightTheme'].textSecondary}
                    labelTextStyle={globalStyles.ttHovesMedium14.fontFamily}
                    isEmpty={!selectedDivision}
                    isDisabled={!!params?.isForCurrentCustomer}
                    containerStyle={globalStyles.flex1}
                  >
                    <View
                      style={[
                        globalStyles.flexRow,
                        globalStyles.flex1,
                        globalStyles.flexRowAlCenterJcSpaceBetn,
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium16,
                          {
                            color: params?.isForCurrentCustomer
                              ? colors['lightTheme'].grey
                              : colors['lightTheme'].primaryTextBlack,
                          },
                        ]}
                      >
                        {selectedDivision?.name || 'you'}
                      </Text>
                      {!selectedDivision && (
                        <Icon
                          type={'antdesign'}
                          name={'down'}
                          size={18}
                          color={colors['lightTheme'].grey}
                        />
                      )}
                    </View>
                  </SelectInput>
                );
              }
              return (
                <AnimatedTextInput
                  key={inputProps.keyVal}
                  {...inputProps}
                  value={
                    product?.[
                      inputProps.keyVal as keyof Omit<IAddProduct, 'category'>
                    ]
                  }
                  onChangeText={(text) => {
                    onUpdateProductInfo(inputProps.keyVal, text);
                  }}
                  labelText={globalStyles.ttHovesMedium14.fontFamily}
                  bordercolor={colors['lightTheme'].textSecondary}
                  labeltextColor={colors['lightTheme'].textSecondary}
                  textFontStyle={globalStyles.ttHovesMedium16}
                  checkFocus={false}
                  containerStyle={[globalStyles.flex1]}
                />
              );
            })}
          </View>
        ))}
      </View>
      {/* assign cfa section */}
      <View style={globalStyles.gap12}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            {
              color: colors['lightTheme'].primaryTextBlack,
              letterSpacing: 1.2,
            },
          ]}
        >
          ASSIGN CFA
        </Text>
        {!!selectedCfaWithMOQ.length && (
          <View style={[globalStyles.gap6]}>
            {selectedCfaWithMOQ?.map((item, index) => (
              <AssignCfaItem
                totalCfaCount={selectedCfaWithMOQ.length}
                key={index}
                id={item?.cfaId}
                index={index}
                containerLength={selectedCfaWithMOQ.length}
                name={item?.name}
                moq={item?.moq}
                onDelete={onDeleteCfa}
                onUpdateMOQ={onUpdateMOQ}
                isDefault={!!item.isDefault}
                containerStyle={[globalStyles.p16, globalStyles.borderRd12]}
                item={item}
              />
            ))}
          </View>
        )}
        <View
          style={[
            globalStyles.gap24,
            globalStyles.p16,
            globalStyles.pV60,
            globalStyles.borderRd12,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <TouchableOpacity
            style={[globalStyles.alCentJcCenter, globalStyles.gap6]}
            onPress={onAssignCfaBtnPress}
          >
            <View
              style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.gap4]}
            >
              <Icon
                type="antdesign"
                name={'plus'}
                size={16}
                color={colors['lightTheme'].brandiesBlue}
              />
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                Assign
              </Text>
            </View>
            <Text
              style={[
                globalStyles.alCentJcCenter,
                globalStyles.ttHovesRegular12,
                {
                  color: colors['lightTheme'].textSecondary,
                  letterSpacing: -0.12,
                },
              ]}
            >
              Select and assign CFA’s to the product
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
