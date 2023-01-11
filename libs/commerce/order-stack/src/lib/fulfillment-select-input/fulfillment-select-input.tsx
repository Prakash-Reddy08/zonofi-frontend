import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import {
  getActiveOrder,
  getFulfillmentLocations,
  getOrderRequest,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useCreateOrUpdateOrderMutation,
  useLazyGetFulfillmentLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { Text, View, Pressable, ScrollView, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '@zonofi/shared';

const LABEL_FONT_SIZE = 16;

interface FulfillmentSelectInputProps {
  showDropdown: boolean;
  setShowDropdown: (value: boolean) => void;
}

export const FulfillmentSelectInput: React.FC<FulfillmentSelectInputProps> = (
  props
) => {
  const data = useAppSelector(getFulfillmentLocations) ?? [];
  const orderRequest = useAppSelector(getOrderRequest);
  const order = useAppSelector(getActiveOrder);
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
  const [state, setState] = useState(defaultFullfilment);
  const [id, setId] = useState(defaultFullfilmentId);
  const { showDropdown, setShowDropdown } = props;
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
  const [post] = useCreateOrUpdateOrderMutation();

  useEffect(() => {
    setState(defaultFullfilment);
  }, [defaultFullfilment]);
  const onChangeText = (fulfillmentLocationCode: string, id: string) => {
    setState(fulfillmentLocationCode);
    setId(id);
    setShowDropdown(false);
  };

  React.useEffect(() => {
    if (orderRequest && principalWorkspaceDetails.sellerId) {
      post({
        body: {
          ...orderRequest,
          fullFillmentLocationId: id ?? '',
        },
        workspaceId: principalWorkspaceDetails.sellerId,
      });
    }
  }, [state]);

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

  return (
    <View style={styles.container}>
      {!_.isEmpty(data) && (
        <>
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

          {showDropdown && (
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
                          onChangeText(
                            label?.fulfillmentLocationCode,
                            label.id
                          );
                      }}
                      style={[styles.textStyleMain]}
                    >
                      {label?.fulfillmentLocationCode}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // marginTop: 4,
  },
  dropDownContainer: {
    height: 35,
    borderRadius: 6,
    paddingTop: 10,
    paddingBottom: 10,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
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
    borderColor: colors.onyx.color,
    borderWidth: 1,
    maxHeight: 200,
    borderRadius: 6,
  },
  dropDownListStyle: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: 'rgb(33, 34, 43)',
  },
  textStyleMain: {
    fontSize: 16,
    color: colors.white.color,
  },
  selectedStyle: {
    fontSize: LABEL_FONT_SIZE,
    marginLeft: 15,
    marginTop: 3,
  },
});

export default FulfillmentSelectInput;
