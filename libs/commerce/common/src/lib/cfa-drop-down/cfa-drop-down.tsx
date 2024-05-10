import {
  getPrincipalWorkspaceDetails,
  useLazyGetUserV2Query,
  useAppSelector,
  updateSelectedCfa,
  dispatch,
  getSelectedCfa,
} from '@zonofi/seller-rtk-store';
import { Avatar, DropDownOptions, SelectDropDown } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';

/* eslint-disable-next-line */
export interface CfaDropDownProps {}

export const CfaDropDown: React.FC<CfaDropDownProps> = () => {
  const [fetch, response] = useLazyGetUserV2Query();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCfa = useAppSelector(getSelectedCfa);
  const [requiredList, setRequiredList] = useState<DropDownOptions[]>([]);

  useEffect(() => {
    fetch({
      includeCFA: true,
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });
  }, [selectedPrincipal]);

  const getIcon = (name: string) => {
    return <Avatar title={name} cfa={true} profileUrl={''} size={20} />;
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      const temp = response.data?.customerCFADivisions ?? [];
      if (!_.isEmpty(temp)) {
        setRequiredList(
          temp.map((x) => {
            return {
              id: x.id,
              mainText: x.name,
              icon: getIcon(x.name),
            };
          })
        );
      }
    }
  }, [response]);

  const onSelect = (id: string) => {
    const temp = requiredList.find((x) => x.id === id);
    if (temp) {
      const selected = { id: temp.id, name: temp.mainText };
      dispatch(updateSelectedCfa(selected));
    }
    if (_.isUndefined(temp)) {
      dispatch(updateSelectedCfa({ id: '', name: '' }));
    }
  };

  return (
    <SelectDropDown
      title={`CFA Selection*`}
      optionList={requiredList}
      inlineView={true}
      onSelect={onSelect}
      initialValue={
        !_.isEmpty(selectedCfa.id)
          ? [
              {
                id: selectedCfa.id,
                mainText: selectedCfa.name,
                icon: getIcon(selectedCfa.name),
              },
            ]
          : undefined
      }
    />
  );
};

export default CfaDropDown;
