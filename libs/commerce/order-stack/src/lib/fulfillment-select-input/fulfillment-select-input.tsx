import React, { useState } from 'react';
import _ from 'lodash';
import {
  getOrder,
  getFulfillmentLocations,
  getOrderRequest,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetFulfillmentLocationsQuery,
  useUpdateOrderMutation,
  CreateOrderResponse,
} from '@zonofi/seller-rtk-store';
import { DropDownOptions, SelectDropDown, Strings } from '@zonofi/shared';
import moment from 'moment';

interface FulfillmentSelectInputProps {
  status: boolean;
  orderDetails?: CreateOrderResponse;
}

export const FulfillmentSelectInput: React.FC<FulfillmentSelectInputProps> = ({
  status,
  orderDetails,
}) => {
  const data = useAppSelector(getFulfillmentLocations) ?? [];
  const order = getOrder(1);
  const orderRequest = useAppSelector(getOrderRequest);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  const fulfillmentList: DropDownOptions[] =
    data?.map((x) => {
      return { id: x.id, mainText: x?.fulfillmentLocationCode ?? '' };
    }) ?? [];

  const [id, setId] = useState(
    orderDetails?.fullFillmentLocationId ?? fulfillmentList[0]?.id ?? ''
  );

  const [updateEffect, setUpdateEffect] = useState('');
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
  const [post] = useUpdateOrderMutation();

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
                  moment(orderDetails?.documentDate).format('YYYY-MM-DD') ?? '',
                status: orderDetails?.status ?? '',
                orderMetaData: orderDetails?.orderMetaData,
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
      disabled={status}
      initialValue={fulfillmentList.filter((x) => x.id === id)}
      onSelect={onItemPress}
      disabled={orderDetails?.status !== 'PaymentAuthorized'}
    />
  ) : null;
};

export default FulfillmentSelectInput;
