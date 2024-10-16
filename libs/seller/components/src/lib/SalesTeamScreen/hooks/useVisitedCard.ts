import {
  getWorkspace,
  useAppSelector,
  useUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useVisitedCard = () => {
  const [params] = useSearchParams();
  const workSpace = useAppSelector(getWorkspace);
  const [updatedLatLng, setUpdatedLatLng] = useState<{
    lat: number;
    lng: number;
  }>({
    lat: null,
    lng: null,
  });
  const [updateLatLng] = useUpdateCustomersMutation();
  const updateLoaction = () => {
    console.log(updatedLatLng);
    if (updatedLatLng.lat !== null && updatedLatLng.lng !== null) {
      // updateLatLng({
      //   body: {
      //     location: [updatedLatLng.lat, updatedLatLng.lng],
      //     senderWorkspaceId: workSpace.id,
      //   },
      //   workspaceId: workSpace.id,
      //   inviteId: params?.get('id'),
      // });
    }
  };
  return { setUpdatedLatLng, updateLoaction };
};
