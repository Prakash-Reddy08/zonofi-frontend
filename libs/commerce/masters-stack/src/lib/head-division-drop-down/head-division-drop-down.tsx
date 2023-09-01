import {
  getPrincipalWorkspaceDetails,
  useLazyGetHeadDivisionsQuery,
  useAppSelector,
  getSelectedHeadDivision,
  updateSelectedHeadDivision,
  dispatch,
} from '@zonofi/seller-rtk-store';
import { Avatar, DropDownOptions, SelectDropDown } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';

/* eslint-disable-next-line */
export interface HeadDivisionDropDownProps { }

export const HeadDivisionDropDown: React.FC<HeadDivisionDropDownProps> = () => {
  const [fetch, response] = useLazyGetHeadDivisionsQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedHeadDivision = useAppSelector(getSelectedHeadDivision);
  const [requiredList, setRequiredList] = useState<DropDownOptions[]>([]);

  useEffect(() => {
    fetch(selectedPrincipal?.sellerId);
  }, [selectedPrincipal]);

  useEffect(() => {
    if (response.isSuccess && response.data) {
      const temp = response.data ?? [];
      if (!_.isEmpty(temp)) {
        setRequiredList(
          temp.map((x) => {
            return {
              id: x.id,
              mainText: x.name,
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
      dispatch(updateSelectedHeadDivision(selected));
    }
    console.log("temp", temp)
    if (_.isUndefined(temp)) {
      dispatch(updateSelectedHeadDivision({ id: '', name: '' }));
    }
  };

  return (
    <SelectDropDown
      title={`Header Division*`}
      optionList={requiredList}
      inlineView={true}
      onSelect={onSelect}
      initialValue={
        !_.isEmpty(selectedHeadDivision.id)
          ? [
            {
              id: selectedHeadDivision.id,
              mainText: selectedHeadDivision.name,
            },
          ]
          : undefined
      }
    />
  );
};

export default HeadDivisionDropDown;
