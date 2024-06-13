import { Button } from '@zonofi/seller-design-system';
import {
  getFirmAddress,
  getFirmName,
  getLocation,
  getPrincipalInvite,
  useAcceptPrincipalInviteMutation,
  useCreateWorkspaceMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  Strings,
  widthPercentageToDPBoundsViewPort as wvp,
  heightPercentageToDPBoundsViewPort as hvp,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect } from 'react';

/* eslint-disable-next-line */
export interface ConfirmLocationButtonProps {
  navigate: () => void;
}

export const ConfirmLocationButton: React.FC<ConfirmLocationButtonProps> = ({
  navigate,
}) => {
  const [post, response] = useCreateWorkspaceMutation();
  const invite = useAppSelector(getPrincipalInvite);
  const [acceptInvite, acceptInviteResponse] =
    useAcceptPrincipalInviteMutation();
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
      if (!_.isEmpty(invite)) {
        acceptInvite({
          inviteId: invite[0].id,
          workspaceId: response.data.id,
          phoneNumber: invite[0]?.phone,
        });
      } else {
        navigate();
      }
    }
  }, [response, invite]);

  useEffect(() => {
    if (acceptInviteResponse.isSuccess && acceptInviteResponse.data) {
      navigate();
    }
  }, [acceptInviteResponse]);

  return (
    <Button
      variant="gradient"
      text={Strings.CONFIRM_LOCATION}
      outerStyle={{ marginHorizontal: wvp(25), marginVertical: hvp(5) }}
      onPress={createWorkspace}
    />
  );
};

export default ConfirmLocationButton;
