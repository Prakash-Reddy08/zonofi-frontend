import { Button } from '@zonofi/seller-design-system';
import {
  getFirmAddress,
  getFirmName,
  getLocation,
  useCreateWorkspaceMutation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  Strings,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import React, { useEffect } from 'react';

/* eslint-disable-next-line */
export interface ConfirmLocationButtonProps {
  navigate: () => void;
}

export const ConfirmLocationButton: React.FC<ConfirmLocationButtonProps> = ({
  navigate,
}) => {
  const [post, response] = useCreateWorkspaceMutation();
  const firmName = useAppSelector(getFirmName);
  const address = useAppSelector(getFirmAddress);
  const location = useAppSelector(getLocation);
  const createWorkspace = () => {
    post({
      address: { formatted: address },
      location: location,
      companyName: firmName,
      spaceName: firmName,
      principal: [],
    });
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      navigate();
    }
  });

  return (
    <Button
      variant="gradient"
      text={Strings.CONFIRM_LOCATION}
      outerStyle={{ marginHorizontal: wvp(25) }}
      onPress={createWorkspace}
    />
  );
};

export default ConfirmLocationButton;
