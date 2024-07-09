import { SVGS } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  useLazyGetCustomerSearchRecordsQuery,
  useLazyGetDivisionsQuery,
  useAppSelector,
  useLazyGetCfaAndDivisionCustomersQuery,
  useRemoveCustomerFromCfaAndDivisionMutation,
  showToast,
  dispatch,
  ErrorVariants,
} from '@zonofi/seller-rtk-store';
import { Button, colors, fontConfig } from '@zonofi/shared';
import _ from 'lodash';
import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  Text,
  ScrollView,
} from 'react-native';
import { v4 } from 'uuid';
import Icon from 'react-native-easy-icon';
import { SelectDropDown, DropDownOptions } from '@zonofi/shared';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */
export interface selected {
  id: string;
  customerId: string;
  divisionIds: string[];
}

export interface CustomerModalProps {
  openModal: boolean;
  onClose: () => void;
  onSubmit: (listItem: selected) => void;
  locationId: string;
}

interface ListItems {
  id: string;
  customerId: string;
  mainText: string;
  divisions: DropDownOptions[];
}
export interface selectedDivision {
  id: string;
  divisionId: string;
}

export interface selectedCustomer {
  id: string;
  customerId: string;
}

export const CustomerModal: React.FC<CustomerModalProps> = ({
  openModal,
  onClose,
  onSubmit,
  locationId,
}) => {
  const [selectedCustomerDivision, setSelectedCustomerDivision] = useState<
    selected[]
  >([]);
  const workspaceId: string = useAppSelector(
    getPrincipalWorkspaceDetails
  )?.sellerId;
  const [searchKey, setSearchKey] = useState('');
  const [customerList, setCustomerList] = useState<DropDownOptions[]>([]);
  const [divisionsList, setDivisionList] = useState<DropDownOptions[]>([]);
  const [cfaCustomerDivisionList, setCfaCustomerDivisionList] = useState<
    ListItems[]
  >([]);
  const [currentCustomers, setCurrentCustomers] = useState<DropDownOptions[]>(
    []
  );
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerSearchRecordsQuery();
  const [fetchDivisions, divisionsResponse] = useLazyGetDivisionsQuery();
  const [fetchCfaAndDivisionCustomers, cfaAndDivisionCustomersRes] =
    useLazyGetCfaAndDivisionCustomersQuery();
  const scrollViewRef = useRef() as any;
  const [removeCustomer, removeCustomerRes] =
    useRemoveCustomerFromCfaAndDivisionMutation();
  const ref = useRef() as any;
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetchCustomers({
      workspaceId: workspaceId,
      searchKey: searchKey,
    });
  }, [searchKey, workspaceId]);

  useEffect(() => {
    selectedCustomerDivision?.forEach((x) => {
      if (x.customerId !== '' && x.divisionIds?.length > 0) {
        setErrorMsg('');
      }
    });
    cfaCustomerDivisionList.forEach((x) => {
      if (x.customerId === '') {
        setErrorMsg('');
      }
    });
  }, [selectedCustomerDivision]);

  useEffect(() => {
    const customerIds = [
      ...cfaCustomerDivisionList.map((x) => x.customerId),
      selectedCustomerDivision?.map((x) => x.customerId),
    ].flat(1);
    const customers = customerList?.filter((x) => !customerIds?.includes(x.id));

    setCurrentCustomers(customers);
  }, [cfaCustomerDivisionList, selectedCustomerDivision]);

  useEffect(() => {
    currentCustomers?.length > 0 && setErrorMsg('');
  }, [currentCustomers]);

  useEffect(() => {
    if (removeCustomerRes?.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Customer removed successfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
    }
  }, [removeCustomerRes]);

  useEffect(() => {
    fetchCfaAndDivisionCustomers({
      workspaceId: workspaceId,
      fullFillmentLocationId: locationId,
    });
  }, []);

  useEffect(() => {
    fetchDivisions({ workspaceId: workspaceId });
  }, [searchKey, workspaceId]);

  useEffect(() => {
    if (cfaAndDivisionCustomersRes?.data) {
      const data: ListItems[] = cfaAndDivisionCustomersRes?.data.customers.map(
        (x) => {
          const divisions = x.divisions.map((y) => ({
            id: y.code,
            mainText: y.name,
          }));
          return {
            customerId: x.id,
            id: v4(),
            mainText: x.customerDetails.companyName
              ? x.customerDetails.companyName
              : '',
            divisions: divisions,
          };
        }
      );

      if (cfaAndDivisionCustomersRes?.data.customers?.length === 0) {
        setCfaCustomerDivisionList([
          {
            id: v4(),
            customerId: '',
            mainText: '',
            divisions: [{ id: '', mainText: '' }],
          },
        ]);
      } else {
        setCfaCustomerDivisionList(data);
      }
    }
  }, [cfaAndDivisionCustomersRes]);

  useEffect(() => {
    if (
      customersResponse.isSuccess &&
      customersResponse.data &&
      customersResponse.data.customers
    ) {
      setCustomerList(
        customersResponse.data?.customers.map((x: any) => {
          return { id: x.id, mainText: x.companyName };
        })
      );
    }
  }, [customersResponse]);

  useEffect(() => {
    if (divisionsResponse.isSuccess && divisionsResponse.data) {
      setDivisionList(
        divisionsResponse.data.divisions.map((x) => {
          return { id: x.code, mainText: x.name };
        })
      );
    }
  }, [divisionsResponse]);

  const removeDivision = (id: string, customerId: string) => {
    const divisionId = divisionsResponse.data?.divisions.filter(
      (x) => x.code === id
    )[0].id;
    removeCustomer({
      divisionId: divisionId ? divisionId : '',
      customerId: customerId ?? '',
      fulfillmentLocationId: locationId,
    });
  };

  const onSelecteDivision = (obj: selectedDivision) => {
    let newSelectedCustomerDivision: selected[] = [];
    const isEntitiyIncludes = selectedCustomerDivision?.some(
      (x) => x.id === obj.id
    );
    const entity = cfaCustomerDivisionList?.filter((x) => x.id === obj.id)[0];

    if (isEntitiyIncludes) {
      newSelectedCustomerDivision = selectedCustomerDivision?.map((x) => {
        if (x.id === obj.id) {
          let newDivisionIds: string[];
          if (x.divisionIds.includes(obj.divisionId)) {
            removeDivision(obj?.divisionId, x.customerId);
            newDivisionIds = x.divisionIds.filter((y) => y !== obj.divisionId);
          } else {
            newDivisionIds = [...x.divisionIds, obj.divisionId];
          }
          return { ...x, divisionIds: newDivisionIds };
        } else {
          return x;
        }
      });
    } else if (entity?.divisions?.length > 0 && !isEntitiyIncludes) {
      const newList = cfaCustomerDivisionList?.map((x) => {
        if (x.id === obj.id) {
          let newDivisionIds: string[];
          if (x.divisions.some((y) => y.id === obj.divisionId)) {
            removeDivision(obj?.divisionId, x.customerId);
            newDivisionIds = x.divisions
              .filter((y) => y.id !== obj.divisionId)
              .map((z) => z.id);
          } else {
            newDivisionIds = [...x.divisions.map((s) => s.id), obj.divisionId];
          }
          return {
            id: x.id,
            customerId: x.customerId,
            divisionIds: newDivisionIds,
          };
        } else {
          return {};
        }
      });
      //@ts-ignore
      const value: selected[] = newList.filter(
        (i) => !_.isUndefined(i.customerId)
      );
      newSelectedCustomerDivision = [...selectedCustomerDivision, ...value];
    } else {
      const selectedDivision = cfaCustomerDivisionList?.filter(
        (x) => x.id === obj.id
      )[0];
      newSelectedCustomerDivision = [
        ...selectedCustomerDivision,
        {
          id: obj?.id,
          customerId: selectedDivision?.customerId
            ? selectedDivision?.customerId
            : '',
          divisionIds: [obj.divisionId],
        },
      ];
    }
    setSelectedCustomerDivision(newSelectedCustomerDivision);
  };

  const onSelectedCustomer = (obj: selectedCustomer) => {
    const isIncludes = selectedCustomerDivision?.some(
      (x) => x.customerId === obj.customerId
    );
    let newSelectedCustomerDivision: selected[] = [];
    if (!isIncludes) {
      const isEntityPresent = selectedCustomerDivision?.some(
        (x) => x.id === obj.id
      );
      if (isEntityPresent) {
        newSelectedCustomerDivision = selectedCustomerDivision?.map((x) => {
          if (x.id === obj.id) {
            return { ...x, customerId: obj.customerId };
          } else {
            return x;
          }
        });
      } else {
        newSelectedCustomerDivision = [
          ...selectedCustomerDivision,
          {
            id: obj?.id,
            customerId: obj?.customerId,
            divisionIds: [],
          },
        ];
      }
      setSelectedCustomerDivision(newSelectedCustomerDivision);
    }
  };

  const renderCustomerDetails = (listItem: ListItems, index: number) => {
    const onRemoveCustomer = (id: string) => {
      const data = cfaCustomerDivisionList?.filter((x) => x.id === id)[0];
      if (data?.customerId.length > 0) {
        removeCustomer({
          divisionId: '',
          customerId: data?.customerId,
          fulfillmentLocationId: locationId,
        });
      }
      const newcfaCustomerDivisionList = cfaCustomerDivisionList?.filter(
        (x) => x.id !== id
      );
      const newSelectedCustomerDivision = selectedCustomerDivision?.filter(
        (x) => x.id !== id
      );
      setSelectedCustomerDivision(newSelectedCustomerDivision);
      setCfaCustomerDivisionList(newcfaCustomerDivisionList);
    };

    let customers = customerList;
    if (listItem?.customerId === '') {
      let customerIds = cfaCustomerDivisionList.map((x) => x.customerId);
      selectedCustomerDivision?.forEach((x) => {
        if (x.id !== listItem?.id) {
          customerIds = [...customerIds, x.customerId];
        }
      });
      customers = customerList?.filter((x) => !customerIds?.includes(x.id));
    }

    return (
      <View style={styles.listContainer}>
        <View style={styles.row}>
          <Text style={styles.regularText}>{`customer ${index}`}</Text>
          <TouchableOpacity>
            <Popup
              ref={ref}
              trigger={
                <View>
                  <Icon
                    type={'antdesign'}
                    name={'delete'}
                    size={17}
                    color={colors.manatee.color}
                  />
                </View>
              }
              on={['click']}
              position={['bottom right', 'bottom left', 'bottom center']}
              arrowStyle={{ color: '#34353e' }}
              contentStyle={{ zIndex: 99999 }}
              closeOnEscape
              closeOnDocumentClick
            >
              <TouchableOpacity
                onPress={() => {
                  onRemoveCustomer(listItem.id);
                  ref?.current?.close();
                }}
              >
                <View
                  style={{
                    backgroundColor: '#34353e',
                    paddingHorizontal: 20,
                    paddingVertical: 10,
                    width: 'auto',
                  }}
                >
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 14,
                      fontFamily: 'Fira Sans',
                    }}
                  >
                    Remove Customer
                  </Text>
                </View>
              </TouchableOpacity>
            </Popup>
          </TouchableOpacity>
        </View>
        <SelectDropDown
          title={'Name'}
          onSelect={(customerId) =>
            onSelectedCustomer({ id: listItem.id, customerId: customerId })
          }
          optionList={customers}
          initialValue={
            listItem?.customerId
              ? [{ id: listItem?.customerId, mainText: listItem.mainText }]
              : null
          }
          disabled={listItem?.customerId ? true : false}
          enableSearch={true}
        />
        <SelectDropDown
          title={'Divisions'}
          onSelect={(divisionId) =>
            onSelecteDivision({ id: listItem.id, divisionId: divisionId })
          }
          optionList={divisionsList}
          multiSelect={true}
          enableSearch={true}
          maxLimit={3}
          initialValue={listItem?.divisions[0]?.id ? listItem?.divisions : null}
        />
        <View style={{ height: 20 }} />
      </View>
    );
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={openModal}
      onDismiss={() => {
        onClose();
        setSelectedCustomerDivision([]);
        setErrorMsg('');
      }}
    >
      <View style={styles.blur} />
      <View style={styles.modalContainer}>
        <View style={styles.container}>
          {customerList?.length > 0 ? (
            <>
              <View style={styles.row}>
                <Text style={styles.heading}>Add Customer</Text>
                <TouchableOpacity style={styles.iconView} onPress={onClose}>
                  <Image
                    style={styles.image}
                    source={{
                      uri: SVGS.CloseIcon,
                    }}
                  />
                </TouchableOpacity>
              </View>
              {cfaCustomerDivisionList?.length % 2 === 0 && (
                <View style={{ position: 'absolute', left: 1800 }}>
                  <SelectDropDown
                    title={'Divisions'}
                    onSelect={() => {}}
                    optionList={divisionsList}
                    multiSelect={true}
                    enableSearch={true}
                  />
                </View>
              )}
              <Text style={styles.text}>
                Select customer and map the divisions
              </Text>
              <View style={styles.dataContainer}>
                <ScrollView
                  ref={scrollViewRef}
                  onContentSizeChange={() =>
                    scrollViewRef?.current?.scrollToEnd({ animated: true })
                  }
                  style={{
                    maxHeight: 125 * 4.2,
                    height: 700,
                  }}
                >
                  {cfaCustomerDivisionList.length > 0 &&
                    cfaCustomerDivisionList.map((item, index) =>
                      renderCustomerDetails(item, index + 1)
                    )}
                </ScrollView>
                <TouchableOpacity
                  style={{ flexDirection: 'row', justifyContent: 'flex-end' }}
                  onPress={() => {
                    if (
                      currentCustomers.length > 0 &&
                      customerList?.length > cfaCustomerDivisionList?.length
                    ) {
                      setCfaCustomerDivisionList([
                        ...cfaCustomerDivisionList,
                        {
                          id: v4(),
                          customerId: '',
                          mainText: '',
                          divisions: [{ id: '', mainText: '' }],
                        },
                      ]);
                    } else {
                      if (currentCustomers.length === 0) {
                        setErrorMsg('No customers to Add');
                      } else {
                        setErrorMsg('Please select customer');
                      }
                    }
                  }}
                >
                  <Text style={styles.text4}>Add New Customer</Text>
                </TouchableOpacity>
                <Button
                  text="Add Customers"
                  variant="gradient"
                  gradientColors={Object.values(colors.blueGreenLinearGradient)}
                  style={styles.button}
                  textStyle={styles.buttonText}
                  onPress={() => {
                    cfaCustomerDivisionList.forEach((x) => {
                      if (x.customerId === '') {
                        setErrorMsg('Please select customer');
                      }
                    });
                    selectedCustomerDivision.forEach((x) => {
                      if (x.divisionIds.length === 0) {
                        setErrorMsg('Please select division');
                      } else {
                        setErrorMsg('');
                        onSubmit(x);
                      }
                    });
                  }}
                />
                <View style={{ height: 15 }}>
                  <Text style={styles.errorMsg}>{errorMsg}</Text>
                </View>
              </View>
            </>
          ) : (
            <>
              <TouchableOpacity style={styles.iconView} onPress={onClose}>
                <Image
                  style={styles.image}
                  source={{
                    uri: SVGS.CloseIcon,
                  }}
                />
              </TouchableOpacity>
              <Text style={styles.text3}>No customer data to add</Text>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(10px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  modalContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    width: '50%',
    maxWidth: 600,
    height: 667,
    minHeight: 400,
    borderRadius: 22,
    paddingVertical: 30,
    paddingHorizontal: 40,
    backgroundColor: colors.darkGunmetal.color,
  },
  iconView: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  image: {
    alignSelf: 'center',
    height: 20,
    width: 20,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  headerContainer: { width: '70%', alignItems: 'flex-end' },
  heading: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 26,
    margin: 'auto',
  },
  dataContainer: {
    width: '100%',
    flex: 1,
  },
  listContainer: {
    borderColor: colors.onyx.color,
    backgroundColor: colors.charlestonGreen.secondary,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: '5%',
    paddingVertical: '3%',
    height: 204,
    width: 498,
    marginBottom: 12,
    alignSelf: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.onyx.color,
  },
  searchInput: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    width: '80%',
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    textAlign: 'center',
    marginBottom: 15,
  },
  button: {
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '4%',
    marginVertical: '2%',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    fontSize: 16,
    color: colors.white.color,
  },
  divisionHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  regularText: {
    fontSize: 13,
    ...fontConfig.default.medium,
    marginRight: 8,
    fontFamily: 'Fira Sans',
    color: colors.white.color,
    lineHeight: 20,
  },
  selectedText: {
    fontSize: 13,
    ...fontConfig.default.semiBold,
    fontFamily: 'Fira Sans',
    color: colors.white.color,
  },
  circle: {
    marginHorizontal: 5,
    height: 20,
    width: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    marginTop: -20,
    color: colors.white.color,
  },
  text2: {
    fontSize: 13,
    ...fontConfig.default.bold,
    fontFamily: 'Fira Sans',
    color: '#6BBE4D',
  },
  text3: {
    color: colors.white.color,
    fontSize: 14,
    ...fontConfig.default.semiBold,
    textAlign: 'center',
    margin: 'auto',
  },
  text4: {
    color: '#6BBE4D',
    fontSize: 14,
    ...fontConfig.default.semiBold,
  },
  errorMsg: {
    textAlign: 'center',
    fontSize: 13,
    color: '#ce4837',
    fontFamily: 'Fira Sans',
  },
});

export default CustomerModal;
