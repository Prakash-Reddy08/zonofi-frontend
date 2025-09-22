import _ from 'lodash';
import { store } from '../../root';
import { CreateOrderResponse, PoOrderDetailsResponse } from '../../orders';

interface UseGetOrderOrPoFileType {
  response: CreateOrderResponse | PoOrderDetailsResponse;
  isAPILoading: boolean;
}

export const UseGetOrderOrPoFile = ({ orderId }): UseGetOrderOrPoFileType => {
  return {};
};
