import { useEffect, useRef, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { AnimatedTextInput, InputField, RowInputFields } from '../common';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';
import { CustomEditButton } from '../auth-stack';
import {
  getSellerCustomerDetail,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { formatAddress } from '../helpers';
import Icon from 'react-native-easy-icon';

interface PhysicalAddress {
  address: string | null;
  postcode: string | null;
  city: string | null;
  state: string | null;
  physicalAddress?: {
    address1: string;
    address2: string;
  };
}

export const CustomerFirmAddressView = () => {
  const physicalInputRef = useRef<AnimatedTextInputRef>();
  const shippingInputRef = useRef<AnimatedTextInputRef>();
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);

  const [editPhysicalAddress, setEditPhysicalAddress] = useState(false);
  const [physicalAddressState, setPhysicalAddressState] =
    useState<PhysicalAddress>();

  const [editShippingAddress, setEditShippingAddress] = useState(false);
  const [shippingAddressState, setShippingAddressState] =
    useState<PhysicalAddress>();

  const [originalShippingAddress, setOriginalShippingAddress] =
    useState<PhysicalAddress>();
  const [isAddressSame, setIsAddressSame] = useState(false);
  const [fieldError, setFieldError] = useState({
    address: { isShow: false, msg: '' },
    postcode: { isShow: false, msg: '' },
    city: { isShow: false, msg: '' },
    state: { isShow: false, msg: '' },
  });

  const setErrorMessage = (key: string, msg: string) => {
    setFieldError({
      ...fieldError,
      [key]: { msg: msg, isShow: true },
    });
    return false;
  };

  useEffect(() => {
    const physicalAddress = {
      address: formatAddress(getSellerCustomer?.physicalAddress) || 'N.A',
      postcode: getSellerCustomer?.postalCode || 'N.A',
      city: getSellerCustomer?.cityName || 'N.A',
      state: getSellerCustomer?.stateDetails.name || 'N.A',
      country: 'India',
    };
    setPhysicalAddressState(physicalAddress);

    const mainShippingAddress = {
      address1: getSellerCustomer?.shippingAddress?.shippingAddress1,
      address2: getSellerCustomer?.shippingAddress?.shippingAddress2,
    };
    const shippingAddress = {
      address: formatAddress(mainShippingAddress) || 'N.A',
      postcode: getSellerCustomer?.shippingAddress?.pincode || 'N.A',
      city: getSellerCustomer?.shippingAddress?.city || 'N.A',
      state: getSellerCustomer?.shippingAddress?.state || 'N.A',
      country: 'India',
    };
    setOriginalShippingAddress(shippingAddress);
  }, [getSellerCustomer]);

  useEffect(() => {
    if (isAddressSame && physicalAddressState) {
      setShippingAddressState(physicalAddressState);
    } else if (!isAddressSame) {
      setShippingAddressState(originalShippingAddress);
    }
  }, [isAddressSame, physicalAddressState, originalShippingAddress]);

  const physicalAddressDetails = [
    {
      icon: <SVGS.FirmAddress />,
      label: Strings.ADDRESS,
      value: physicalAddressState?.address,
      field: Strings.ADDRESS.toLowerCase(),
    },
    {
      label: Strings.PIN_CODE,
      value: physicalAddressState?.postcode,
      field: Strings.POST_CODE,
    },
    {
      label: Strings.CITY,
      value: physicalAddressState?.city,
      field: Strings.CITY.toLowerCase(),
    },
    {
      label: Strings.STATE,
      value: physicalAddressState?.state,
      field: Strings.STATE.toLowerCase(),
    },
  ];

  const shippingAddressDetails = [
    {
      icon: <SVGS.FirmAddress />,
      label: Strings.ADDRESS,
      value: shippingAddressState?.address,
      field: Strings.ADDRESS.toLowerCase(),
    },
    {
      label: Strings.PIN_CODE,
      value: shippingAddressState?.postcode,
      field: Strings.POST_CODE,
    },
    {
      label: Strings.CITY,
      value: shippingAddressState?.city,
      field: Strings.CITY.toLowerCase(),
    },
    {
      label: Strings.STATE,
      value: shippingAddressState?.state,
      field: Strings.STATE.toLowerCase(),
    },
  ];

  return (
    <View>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        <Text
          style={[
            { color: colors['lightTheme'].charcoal },
            globalStyles.ttHovesDemiBold10,
            globalStyles.mH16,
            globalStyles.mB12,
            globalStyles.mT20,
          ]}
        >
          {Strings.PHYSICAL_ADDRESS.toUpperCase()}
        </Text>
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.mH16,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
          ]}
        >
          {physicalAddressDetails.map((option, index) => {
            if (editPhysicalAddress) {
              return (
                <>
                  <View style={[globalStyles.p20, globalStyles.pB10]}>
                    <AnimatedTextInput
                      ref={physicalInputRef}
                      editable={true}
                      value={option.value}
                      label={` ${option.label} `}
                      onChangeText={(text) => {
                        setPhysicalAddressState({
                          ...physicalAddressState,
                          [option.field]: text,
                        });
                        setErrorMessage(option?.field, '');
                      }}
                      maxLength={undefined}
                      containerStyle={[globalStyles.width100]}
                      keyboardType={InputKeyboardType.EMAIL}
                    />
                  </View>
                  {fieldError[option.field]?.isShow &&
                    fieldError[option.field]?.msg && (
                      <View style={[globalStyles.pH20]}>
                        <Text
                          style={[
                            { color: colors['lightTheme'].danger },
                            globalStyles.ttHovesMedium14,
                          ]}
                        >
                          {fieldError[option.field]?.msg}
                        </Text>
                      </View>
                    )}
                </>
              );
            } else {
              if (
                option.label === Strings.PIN_CODE ||
                option.label === Strings.CITY
              ) {
                if (index === 1) {
                  return (
                    <RowInputFields
                      key={index}
                      fields={[
                        physicalAddressDetails[index],
                        physicalAddressDetails[index + 1],
                      ]}
                    />
                  );
                }
                return null;
              } else {
                return (
                  <InputField
                    key={index}
                    icon={option.icon}
                    label={option.label}
                    value={option.value}
                    nextHasIcon={
                      physicalAddressDetails[index + 1]?.icon != null
                    }
                    isLastItem={index === physicalAddressDetails.length - 1}
                  />
                );
              }
            }
          })}

          <CustomEditButton
            text={
              editPhysicalAddress
                ? `${Strings.SAVE} ${Strings.EDIT_FADDRESS}`
                : `${Strings.EDIT} ${Strings.EDIT_FADDRESS}`
            }
            onEditPress={() => {
              setEditPhysicalAddress(true);
            }}
            edit={editPhysicalAddress}
            onSavePress={() => {}}
            loader={false}
          />
        </View>

        <Text
          style={[
            { color: colors['lightTheme'].charcoal },
            globalStyles.ttHovesDemiBold10,
            globalStyles.mH16,
            globalStyles.mB12,
            globalStyles.mT20,
          ]}
        >
          {Strings.SHIPPING_ADDRESS.toUpperCase()}
        </Text>
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.mH16,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
          ]}
        >
          {editShippingAddress && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                setIsAddressSame(!isAddressSame);
              }}
              style={[
                globalStyles.mH16,
                globalStyles.mT20,
                globalStyles.flexRow,
                globalStyles.alignItemsCenter,
              ]}
            >
              <Icon
                type={'material-community'}
                name={
                  isAddressSame ? 'checkbox-marked' : 'checkbox-blank-outline'
                }
                size={24}
                color={
                  isAddressSame
                    ? colors['lightTheme'].brandiesBlue
                    : colors['lightTheme'].black
                }
              />
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.mL16,
                  globalStyles.mR10,
                  {
                    color: colors['lightTheme'].secondaryTextBlack,
                  },
                ]}
              >
                {Strings.SHIPPING_SAME_AS_PHYSICAL}
              </Text>
            </TouchableOpacity>
          )}
          {shippingAddressDetails.map((option, index) => {
            if (editShippingAddress) {
              return (
                <>
                  <View style={[globalStyles.p20, globalStyles.pB10]}>
                    <AnimatedTextInput
                      ref={shippingInputRef}
                      editable={true}
                      value={option.value}
                      label={` ${option.label} `}
                      onChangeText={(text) => {
                        setShippingAddressState({
                          ...shippingAddressState,
                          [option.field]: text,
                        });
                        setErrorMessage(option?.field, '');
                      }}
                      maxLength={undefined}
                      containerStyle={[globalStyles.width100]}
                      keyboardType={InputKeyboardType.EMAIL}
                    />
                  </View>
                  {fieldError[option.field]?.isShow &&
                    fieldError[option.field]?.msg && (
                      <View style={[globalStyles.pH20]}>
                        <Text
                          style={[
                            { color: colors['lightTheme'].danger },
                            globalStyles.ttHovesMedium14,
                          ]}
                        >
                          {fieldError[option.field]?.msg}
                        </Text>
                      </View>
                    )}
                </>
              );
            } else {
              if (
                option.label === Strings.PIN_CODE ||
                option.label === Strings.CITY
              ) {
                if (index === 1) {
                  return (
                    <RowInputFields
                      key={index}
                      fields={[
                        shippingAddressDetails[index],
                        shippingAddressDetails[index + 1],
                      ]}
                    />
                  );
                }
                return null;
              } else {
                return (
                  <InputField
                    key={index}
                    icon={option.icon}
                    label={option.label}
                    value={option.value}
                    nextHasIcon={
                      shippingAddressDetails[index + 1]?.icon != null
                    }
                    isLastItem={index === shippingAddressDetails.length - 1}
                  />
                );
              }
            }
          })}

          <CustomEditButton
            text={
              editShippingAddress
                ? `${Strings.SAVE} ${Strings.EDIT_FADDRESS}`
                : `${Strings.EDIT} ${Strings.EDIT_FADDRESS}`
            }
            onEditPress={() => {
              setEditShippingAddress(true);
            }}
            edit={editShippingAddress}
            onSavePress={() => {}}
            loader={false}
          />
        </View>
      </ScrollView>
    </View>
  );
};
