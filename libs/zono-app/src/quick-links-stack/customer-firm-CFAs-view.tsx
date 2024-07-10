import { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { Divider, FAB } from 'react-native-paper';
import {
  getSellerCustomerDetail,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';

export const CustomerFirmCFAsDivisionView = () => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const { cfa } = getSellerCustomer;

  const totalCFAs = cfa?.length;
  const totalDivisions = cfa?.reduce(
    (sum, cfa) => sum + cfa.divisions.length,
    0
  );

  const [isEdit, setIsEdit] = useState(false);
  const [itemIndex, setItemIndex] = useState(0);

  const renderDivisionItem = (item: { name: any }, cfaIndex: number) => {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        disabled={!(isEdit && itemIndex === cfaIndex)}
        style={[globalStyles.m4]}
      >
        <View
          style={[
            globalStyles.pH8,
            globalStyles.pV6,
            globalStyles.borderRd6,
            globalStyles.flexRowAlCenter,
            {
              backgroundColor: colors['lightTheme'].background,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium13,
              {
                color: colors['lightTheme'].textPrimary,
              },
            ]}
          >
            {item?.name}
          </Text>
          {isEdit && itemIndex === cfaIndex && (
            <View style={[globalStyles.mL4]}>
              <Icon
                type={'antdesign'}
                name={'closecircleo'}
                color={colors['lightTheme'].secondaryTextBlack}
                size={14}
              />
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderCfaItem = ({ item, index }) => {
    return (
      <View style={[globalStyles.mB8]}>
        <View
          key={index}
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.p16,
            globalStyles.pT20,
            globalStyles.borderRdTop12,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <Icon
              type={'feather'}
              name={'map-pin'}
              color={colors['lightTheme'].secondaryTextBlack}
              size={16}
            />
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.mL8,
                {
                  color: colors['lightTheme'].secondaryTextBlack,
                },
              ]}
            >
              {item.name}
            </Text>
          </View>
          {/* {!(isEdit && index === itemIndex) && (
            <TouchableOpacity
              activeOpacity={0.7}
              style={[globalStyles.flexRowAlCenter]}
              onPress={() => {
                setItemIndex(index);
                setIsEdit(true);
              }}
            >
              <SVGS.FirmEdit />
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.mL8,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.EDIT}
              </Text>
            </TouchableOpacity>
          )} */}
        </View>
        <Divider style={[globalStyles.divider]} />
        <View
          style={[
            globalStyles.p16,
            globalStyles.flexRow,
            globalStyles.flexWrap,
            {
              backgroundColor: colors['lightTheme'].white,
              borderBottomLeftRadius: isEdit && index === itemIndex ? 0 : 12,
              borderBottomRightRadius: isEdit && index === itemIndex ? 0 : 12,
            },
          ]}
        >
          {item?.divisions?.map((division: any) =>
            renderDivisionItem(division, index)
          )}
        </View>
        {isEdit && index === itemIndex && (
          <>
            <Divider style={[globalStyles.divider]} />
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.borderRdBottom12,
                globalStyles.p16,
                {
                  backgroundColor: colors['lightTheme'].white,
                },
              ]}
            >
              <TouchableOpacity activeOpacity={0.7}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    {
                      color: colors['lightTheme'].red70Opacity,
                    },
                  ]}
                >
                  {Strings.REMOVE_CFA}
                </Text>
              </TouchableOpacity>
              <View style={[globalStyles.flexRowAlCenter]}>
                <TouchableOpacity
                  onPress={() => {
                    setItemIndex(0);
                    setIsEdit(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      {
                        color: colors['lightTheme'].textSecondary,
                      },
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
                      {
                        color: colors['lightTheme'].brandiesBlue,
                      },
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
        ]}
      >{`${totalCFAs} ${Strings.CFAS}  ${
        Strings.DOT_SEPERATOR_M
      }  ${totalDivisions} ${Strings.DIVISION.toUpperCase()}`}</Text>

      {totalCFAs === 0 ? (
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            globalStyles.m16,
            {
              color: colors['lightTheme'].secondaryTextBlack,
            },
          ]}
        >
          {Strings.NO_CFAS}
        </Text>
      ) : (
        <>
          <View style={[globalStyles.pH16, { flex: 1 }]}>
            <FlatList
              data={cfa}
              renderItem={renderCfaItem}
              keyExtractor={(item) => item.id.toString()}
            />
          </View>
        </>
      )}
    </ScrollView>
  );
};
