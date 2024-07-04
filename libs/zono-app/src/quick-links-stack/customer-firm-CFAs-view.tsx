import {
  ScrollView,
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { Divider } from 'react-native-paper';
import {
  CustomerSearchDivision,
  getSellerCustomerDetail,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { useState } from 'react';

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

  const renderItem = (item: CustomerSearchDivision, cfaIndex: number) => {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        disabled={!(isEdit && itemIndex === cfaIndex)}
        style={{
          margin: 4,
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#F1F2F4',
          paddingHorizontal: 7,
          paddingVertical: 6,
          borderRadius: 6,
        }}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            {
              color: '#172B4D',
            },
          ]}
        >
          {item?.name}
        </Text>
        {isEdit && itemIndex === cfaIndex && (
          <View style={{ marginLeft: 3 }}>
            <Icon type={'antdesign'} name={'closecircleo'} />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View>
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
        <View style={[globalStyles.pH16]}>
          {cfa?.map((cfas, cfaIndex) => {
            return (
              <View style={[globalStyles.mB8]}>
                <View
                  key={cfaIndex}
                  style={[
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.p16,
                    globalStyles.pT20,
                    {
                      backgroundColor: colors['lightTheme'].white,
                      borderTopLeftRadius: 12,
                      borderTopRightRadius: 12,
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
                      {cfas.name}
                    </Text>
                  </View>
                  {!(isEdit && cfaIndex === itemIndex) && (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      style={[globalStyles.flexRowAlCenter]}
                      onPress={() => {
                        setItemIndex(cfaIndex);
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
                        {'Edit'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
                <Divider style={[globalStyles.divider]} />
                <View
                  style={[
                    {
                      flex: 1,
                      backgroundColor: colors['lightTheme'].white,
                      borderBottomLeftRadius:
                        isEdit && cfaIndex === itemIndex ? 0 : 12,
                      borderBottomRightRadius:
                        isEdit && cfaIndex === itemIndex ? 0 : 12,
                      paddingLeft: 10,
                      paddingVertical: 16,
                    },
                  ]}
                >
                  <FlatList
                    data={cfas?.divisions}
                    renderItem={({ item }) => renderItem(item, cfaIndex)}
                    numColumns={3}
                    keyExtractor={(item) => item.id.toString()}
                  />
                </View>
                {isEdit && cfaIndex === itemIndex && (
                  <>
                    <Divider style={[globalStyles.divider]} />
                    <View
                      style={[
                        globalStyles.flexRowAlCenterJcSpaceBetn,
                        {
                          backgroundColor: 'white',
                          padding: 16,
                          borderBottomLeftRadius: 12,
                          borderBottomRightRadius: 12,
                        },
                      ]}
                    >
                      <TouchableOpacity activeOpacity={0.7}>
                        <Text
                          style={[
                            globalStyles.ttHovesMedium16,
                            {
                              color: '#DD360C',
                            },
                          ]}
                        >
                          {'Remove CFA'}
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
                                color: '#758195',
                              },
                            ]}
                          >
                            {'Cancel'}
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity activeOpacity={0.7}>
                          <Text
                            style={[
                              globalStyles.ttHovesMedium16,
                              globalStyles.mL22,
                              {
                                color: '#0067FF',
                              },
                            ]}
                          >
                            {'Save'}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
    paddingHorizontal: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingTop: 20,
    padding: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  edit: {
    fontSize: 16,
    color: '#007bff',
  },
  flatListContainer: {
    flex: 1,
    backgroundColor: 'white',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  divisionItem: {
    backgroundColor: 'white',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginHorizontal: 5,
    marginVertical: 5,
  },
  item: {
    fontSize: 14,
  },
});
