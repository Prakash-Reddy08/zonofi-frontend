import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import {
  getActiveOrder,
  getFulfillmentLocations,
  getOrderRequest,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetFulfillmentLocationsQuery,
  useUpdateOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { Text, View, Pressable, ScrollView, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors, Strings } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';

interface FulfillmentSelectInputProps {
  showDropdown: boolean;
  setShowDropdown: (value: boolean) => void;
}

export const FulfillmentSelectInput: React.FC<FulfillmentSelectInputProps> = (
  props
) => {
  const data = useAppSelector(getFulfillmentLocations) ?? [];
  const order = useAppSelector(getActiveOrder);
  const orderRequest = useAppSelector(getOrderRequest);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const defaultFullfilmentArray = order?.fullFillmentLocationId
    ? data?.filter((el) => el.id === order?.fullFillmentLocationId)
    : data;

  let defaultFullfilment = defaultFullfilmentArray[0]?.fulfillmentLocationCode;
  let defaultFullfilmentId = defaultFullfilmentArray[0]?.id ?? data[0]?.id;
  if (defaultFullfilmentArray || data) {
    defaultFullfilment = defaultFullfilmentArray[0]?.fulfillmentLocationCode;
    defaultFullfilmentId = defaultFullfilmentArray[0]?.id ?? data[0]?.id;
  }
  const [updateEffect, setUpdateEffect] = useState('');
  const [state, setState] = useState(defaultFullfilment);
  const [id, setId] = useState(defaultFullfilmentId);
  const { showDropdown, setShowDropdown } = props;
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
  const [post] = useUpdateOrderItemMutation();

  useEffect(() => {
    setState(defaultFullfilment);
  }, [defaultFullfilment]);
  const onChangeText = (fulfillmentLocationCode: string, id: string) => {
    setUpdateEffect(fulfillmentLocationCode);
    setState(fulfillmentLocationCode);
    setId(id);
    setShowDropdown(false);
  };

  React.useEffect(() => {
    if (updateEffect !== '') {
      if ((orderRequest || order) && principalWorkspaceDetails.sellerId) {
        const payload =
          orderRequest !== null
            ? {
                ...orderRequest,
                fullFillmentLocationId: id ?? '',
              }
            : {
                documentDate:
                  moment(order?.documentDate).format('YYYY-MM-DD') ?? '',
                status: order?.status ?? '',
                orderMetaData: order?.orderMetaData,
                fullFillmentLocationId: id ?? '',
              };
        post({
          body: payload,
          workspaceId: principalWorkspaceDetails.sellerId,
        });
      }
    }
  }, [updateEffect]);

  React.useEffect(() => {
    if (
      !data &&
      principalWorkspaceDetails.sellerId &&
      principalWorkspaceDetails.customerId
    ) {
      fetchLocation({
        principalWorkspaceId: principalWorkspaceDetails.sellerId,
        inviteId: principalWorkspaceDetails.customerId,
      });
    }
  }, [data]);

  return !_.isEmpty(data) ? (
    <View style={[styles.container]}>
      <View
        style={{
          justifyContent: 'center',
        }}
      >
        <Text style={styles.cfaText}>{Strings.CFA_SELECTED}</Text>
        <Pressable
          style={[styles.dropDownContainer]}
          onPress={() => {
            setShowDropdown(!showDropdown);
          }}
        >
          <View>
            <Text style={[styles.dropDownTextInputStyle]}>{state}</Text>
          </View>
          <Icon name="md-chevron-down-sharp" style={styles.iconStyle} />
        </Pressable>
      </View>

      {showDropdown && (
        <View style={styles.dropDownList}>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            nestedScrollEnabled={true}
            style={[styles.dropDown]}
          >
            {data?.map((label, index) => {
              return (
                <Pressable key={index} style={[styles.dropDownListStyle]}>
                  <Text
                    onPress={() => {
                      if (label?.fulfillmentLocationCode)
                        onChangeText(label?.fulfillmentLocationCode, label.id);
                    }}
                    style={[styles.textStyleMain]}
                  >
                    {label?.fulfillmentLocationCode}
                  </Text>

                  <Text
                    style={{ marginLeft: '3%', alignSelf: 'center' }}
                    onPress={() => {
                      if (label?.fulfillmentLocationCode)
                        onChangeText(label?.fulfillmentLocationCode, label.id);
                    }}
                  >
                    {label.id === id ? (
                      <img src={SVGS.CheckCircleIcon} />
                    ) : (
                      <img src={SVGS.CircleIcon} />
                    )}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}
    </View>
  ) : null;
};

const styles = StyleSheet.create({
  container: {
    zIndex: 9999,
    padding: 5,
    paddingRight: 10,
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.darkGunmetal.primary,
    width: '12%',
    paddingLeft: 10,
  },
  dropDownContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    backgroundColor: colors.darkGunmetal.primary,
    paddingHorizontal: '3%',
  },
  dropDownList: {
    position: 'relative',
    zIndex: 99999,
  },
  iconStyle: {
    color: colors.manatee.color,
    fontSize: 30,
    alignItems: 'center',
    marginRight: 10,
  },
  dropDownTextInputStyle: {
    fontSize: 16,
    color: colors.metallicSilver.color,
  },
  dropDown: {
    maxHeight: 150,
    borderRadius: 6,
    position: 'absolute',
    width: '100%',
  },
  dropDownListStyle: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: colors.darkGunmetal.primary,
    marginTop: 8,
    paddingVertical: '5%',
    paddingHorizontal: '3%',
  },
  textStyleMain: {
    fontSize: 16,
    color: colors.white.color,
    width: 140,
  },
  cfaText: {
    color: colors.metallicSilver.color,
    fontSize: 12,
    textTransform: 'capitalize',
    opacity: 0.46,
    paddingBottom: 5,
  },
});

export default FulfillmentSelectInput;
