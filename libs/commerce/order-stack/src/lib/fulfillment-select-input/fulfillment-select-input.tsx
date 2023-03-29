import React, { useState } from 'react';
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
import { DropDownOptions, SelectDropDown, Strings } from '@zonofi/shared';
import moment from 'moment';

interface FulfillmentSelectInputProps {}

export const FulfillmentSelectInput: React.FC<
  FulfillmentSelectInputProps
> = () => {
  const data = useAppSelector(getFulfillmentLocations) ?? [];
  const order = useAppSelector(getActiveOrder);
  const orderRequest = useAppSelector(getOrderRequest);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  const fulfillmentList: DropDownOptions[] =
    data?.map((x) => {
      return { id: x.id, mainText: x?.fulfillmentLocationCode ?? '' };
    }) ?? [];

  const [id, setId] = useState(
    order?.fullFillmentLocationId ?? fulfillmentList[0]?.id ?? ''
  );

  const [updateEffect, setUpdateEffect] = useState('');
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
  const [post] = useUpdateOrderItemMutation();

  const onItemPress = (id: string) => {
    setUpdateEffect(fulfillmentList.find((x) => x.id === id)?.mainText ?? '');
    setId(id);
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
    <SelectDropDown
      optionList={fulfillmentList}
      title={Strings.CFA_SELECTED}
      initialValue={fulfillmentList.filter((x) => x.id === id)}
      onSelect={onItemPress}
      disabled={order?.status !== 'PaymentAuthorized'}
    />
  ) : null;
};

export default FulfillmentSelectInput;
