import {
  getPrincipalWorkspaceDetails,
  useLazyGetUserQuery,
  useAppSelector,
  getSelectedCfa,
  dispatch,
  updateSelectedCfa,
  useLazyGetCustomerListQuery,
  updateSelectedCustomerDetails,
  getSelectedCustomerDetails,
} from '@zonofi/seller-rtk-store';
import {
  Avatar,
  Button,
  DropDownOptions,
  Modal,
  SelectDropDown,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface CfaDistributorSelectionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const CfaDistributorSelectionModal: React.FC<
  CfaDistributorSelectionModalProps
> = ({ open, onClose, onSubmit }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchUser, userData] = useLazyGetUserQuery();
  const [requiredList, setRequiredList] = useState<DropDownOptions[]>([]);
  const [getCustomerList, customerResponse] = useLazyGetCustomerListQuery();
  const isCfa = selectedPrincipal.isCfa;
  const selectedCfa = useAppSelector(getSelectedCfa);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  useEffect(() => {
    if (isCfa) {
      getCustomerList({
        workspaceId: selectedPrincipal.sellerId,
        includeCustomerGroupAssignments: 1,
        includeWorkspaceMembers: 1,
      });
    } else {
      fetchUser({
        includeCFA: true,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    }
  }, [selectedPrincipal]);

  const getIcon = (name: string) => {
    return <Avatar title={name} cfa={true} profileUrl={''} size={20} />;
  };

  useEffect(() => {
    if (isCfa) {
      if (customerResponse.isSuccess && customerResponse.data) {
        const temp = customerResponse.data.customers ?? [];
        if (!_.isEmpty(temp)) {
          setRequiredList(
            temp.map((x) => {
              return {
                id: x.id,
                mainText: x.companyName,
                icon: getIcon(x.companyName),
              };
            })
          );
        }
      }
    } else {
      if (userData.isSuccess && userData.data) {
        const temp = userData.data?.customerCFADivisions ?? [];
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
    }
  }, [customerResponse, isCfa, userData]);

  const onSelect = (id: string) => {
    const temp = requiredList.find((x) => x.id === id);
    if (temp) {
      const selected = { id: temp.id, name: temp.mainText };
      if (isCfa) {
        dispatch(updateSelectedCustomerDetails(selected));
      } else {
        dispatch(updateSelectedCfa(selected));
      }
    }
    if (_.isUndefined(temp)) {
      const emptySelctedValue = { id: '', name: ''}
      if (isCfa) {
        dispatch(updateSelectedCustomerDetails(emptySelctedValue));
      } else {
        dispatch(updateSelectedCfa(emptySelctedValue));
      }
    }
  };

  const header = isCfa ? 'Distributor Selection' : 'CFA Selection';

  const subheader = isCfa
    ? 'Find and choose the Distributor for whom you wish to place the returns order.'
    : 'Find and choose the CFA with whom you wish to place the returns order.';

  const selectedValue = isCfa ? selectedCustomer : selectedCfa;

  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{
        backgroundColor: colors.manatee.color,
        color: theme.closeIcon,
        borderRadius: 25,
      }}
      customModalStyle={{
        borderRadius: 22,
        width: '40%',
      }}
      modalContent={
        <View style={{ paddingHorizontal: '10%', paddingVertical: '5%' }}>
          <View style={{ alignItems: 'center' }}>
            <Text
              style={{
                ...theme.fontConfig.bold,
                color: theme.text.primary,
                fontSize: 22,
                lineHeight: 25,
                textAlign: 'center',
              }}
            >
              {header}{' '}
            </Text>
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: theme.text.primary,
                fontSize: 16,
                lineHeight: 19,
                marginVertical: 10,
                textAlign: 'center',
              }}
            >
              {subheader}
            </Text>
          </View>
          <View style={{ marginVertical: 20 }}>
            <SelectDropDown
              title={`${header}*`}
              optionList={requiredList}
              inlineView={true}
              onSelect={onSelect}
              initialValue={
                !_.isEmpty(selectedValue.id)
                  ? [
                    {
                      id: selectedValue.id,
                      mainText: selectedValue.name,
                      icon: getIcon(selectedValue.name),
                    },
                  ]
                  : undefined
              }
            />
          </View>
          <Button
            disabled={_.isEmpty(selectedValue.id)}
            variant={!_.isEmpty(selectedValue.id) ? 'gradient' : 'plain'}
            plainColor={theme.disabledButton.background}
            gradientColors={Object.values(theme.gradientFilter)}
            text={'Continue'}
            textStyle={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: !_.isEmpty(selectedValue.id)
                ? colors.white.color
                : theme.disabledButton.text,
            }}
            outerStyle={{ marginHorizontal: '10%' }}
            onPress={onSubmit}
          />
        </View>
      }
    />
  );
};

export default CfaDistributorSelectionModal;
