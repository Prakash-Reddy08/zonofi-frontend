import {
  getPrincipalWorkspaceDetails,
  useLazyGetUserQuery,
  useAppSelector,
  getSelectedCfa,
  dispatch,
  updateSelectedCfa,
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
export interface CfaSelectionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const CfaSelectionModal: React.FC<CfaSelectionModalProps> = ({
  open,
  onClose,
  onSubmit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCfa = useAppSelector(getSelectedCfa);
  const [fetchUser, userData] = useLazyGetUserQuery();
  const [cfaList, setCfaList] = useState<DropDownOptions[]>([]);

  useEffect(() => {
    fetchUser({
      includeCFA: true,
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });
  }, [selectedPrincipal]);

  useEffect(() => {
    if (userData.isSuccess && userData.data) {
      const cfas = userData.data?.customerCFADivisions ?? [];
      if (!_.isEmpty(cfas)) {
        const temp = cfas.map((x) => {
          return {
            id: x.id,
            mainText: x.name,
            icon: (
              <Avatar title={x.name} cfa={true} profileUrl={''} size={20} />
            ),
          };
        });
        setCfaList(temp);
      }
    }
  }, [userData]);

  const onCfaSelect = (id: string) => {
    const cfa = cfaList.find((x) => x.id === id);
    if (cfa) {
      dispatch(updateSelectedCfa({ id: cfa.id, name: cfa.mainText }));
    }
  };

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
              CFA Selection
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
              Find and choose the CFA with whom you wish to place the returns
              order.
            </Text>
          </View>
          <View style={{ marginVertical: 20 }}>
            <SelectDropDown
              title={'CFA Selection*'}
              optionList={cfaList}
              inlineView={true}
              onSelect={onCfaSelect}
              initialValue={
                !_.isEmpty(selectedCfa.id)
                  ? [
                      {
                        id: selectedCfa.id,
                        mainText: selectedCfa.name,
                        icon: (
                          <Avatar
                            title={selectedCfa.name}
                            cfa={true}
                            profileUrl={''}
                            size={20}
                          />
                        ),
                      },
                    ]
                  : undefined
              }
            />
          </View>
          <Button
            disabled={_.isUndefined(selectedCfa)}
            variant={selectedCfa ? 'gradient' : 'plain'}
            plainColor={theme.disabledButton.background}
            gradientColors={Object.values(theme.gradientFilter)}
            text={'Continue'}
            textStyle={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: selectedCfa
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

export default CfaSelectionModal;
