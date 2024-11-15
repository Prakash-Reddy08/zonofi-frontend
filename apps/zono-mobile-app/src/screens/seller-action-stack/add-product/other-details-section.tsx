import {
  dispatch,
  DivisionDaum,
  getAllSelectedItems,
  getDivisionListData,
  getSelectedCfaWithDivisions,
  getWorkspaceId,
  Location,
  removeCfaItem,
  updateAllSelectedItem,
  updateSelectedCfaWithDivisions,
  updateShowDivisionIdsData,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  AddProduct,
  AnimatedTextInput,
  CFAPreviewItem,
  colors,
  globalStyles,
  InputKeyboardType,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SelectInput } from './select-input';

interface Props {
  onAssignCfaBtnPress: () => void;
  onSelectDivisionBtnPress: () => void;
}

export const OtherDetailsSection: React.FC<Props> = ({
  onAssignCfaBtnPress,
  onSelectDivisionBtnPress,
}) => {
  console.log('other screen');
  const { product, setProduct } = useAddProductContext();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [divisionsAPI] = useLazyGetDivisionsQuery();
  const allDivisionData = useAppSelector(getDivisionListData);
  const selectedCfaWithDivisions = useAppSelector(getSelectedCfaWithDivisions);
  const selectedCfaWithAllDivisions = selectedCfaWithDivisions.map((cfa) => ({
    ...cfa,
    divisionData: allDivisionData.divisions,
  }));
  // divisions api call
  React.useEffect(() => {
    divisionsAPI({
      workspaceId,
    });
  }, []);

  const inputs = React.useMemo(() => {
    const items = [
      [
        {
          type: 'text',
          key: 'division',
          label: 'Head Division (Division)',
          keyboardType: InputKeyboardType.NUMBER,
        },
      ],
      [
        {
          type: 'text',
          key: 'minOrderQty',
          label: 'Min Order Qty',
          keyboardType: InputKeyboardType.NUMBER,
        },
        {
          type: 'text',
          key: 'maxOrderQty',
          label: 'Max Order Qty',
          keyboardType: InputKeyboardType.NUMBER,
        },
      ],
      [
        {
          type: 'text',
          key: 'packSize',
          label: 'Pack Size',
          keyboardType: InputKeyboardType.NUMBER,
        },
        {
          type: 'text',
          key: 'qtyMultiplier',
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
    ];
    return items;
  }, []);

  const onUpdateProductInfo = (key: string, value: string) => {
    setProduct((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const onRemovePress = (item: any) => {
    const updatedData = selectedCfaWithDivisions?.filter(
      (cfa) => cfa?.id !== item?.id
    );
    dispatch(removeCfaItem(item));
    dispatch(updateAllSelectedItem(item));
  };

  const onDivisionPress = (cfa: Location, division: DivisionDaum) => {
    dispatch(
      updateSelectedCfaWithDivisions({
        cfa,
        division,
        type: 'single',
      })
    );
  };

  const onShowDivisionPress1 = (item: Location) => {
    dispatch(updateShowDivisionIdsData({ idToCheck: item.id }));
  };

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
              if (inputProps.key === 'division') {
                return (
                  <SelectInput
                    onPress={onSelectDivisionBtnPress}
                    placeholderText="Head Division (Division)"
                    isEmpty={true}
                  />
                );
              }
              return (
                <AnimatedTextInput
                  {...inputProps}
                  value={
                    product?.[
                      inputProps.key as keyof Omit<AddProduct, 'category'>
                    ]
                  }
                  onChangeText={(text) => {
                    onUpdateProductInfo(inputProps.key, text);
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
        {!!selectedCfaWithAllDivisions.length && (
          <View style={globalStyles.gap6}>
            {selectedCfaWithAllDivisions.map((item, index) => (
              <CFAPreviewItem
                key={index}
                item={item}
                index={index}
                onDivisionPress={onDivisionPress}
                onRemovePress={onRemovePress}
                handleShowDivisionPress={onShowDivisionPress1}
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
