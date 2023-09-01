import {
  useAppSelector,
  getSelectedCfa,
  getSelectedHeadDivision,
} from '@zonofi/seller-rtk-store';
import { Button, Modal, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import CfaDropDown from '../cfa-drop-down/cfa-drop-down';
import HeadDivisionDropDown from '../head-division-drop-down/head-division-drop-down';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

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

  const selectedCfa = useAppSelector(getSelectedCfa);
  const selectedHeadDivision = useAppSelector(getSelectedHeadDivision);

  const isCfa = useGetLoggedInUserType() === 'cfa';

  const header = isCfa ? 'Header Division Selection' : 'CFA Selection';

  const subheader =
    'Find and choose the CFA with whom you wish to place the returns order.';

  console.log("selectedCfa", selectedCfa)
  console.log("selectedHeadDivision", selectedHeadDivision)
  console.log("disabled Condition", (_.isEmpty(selectedCfa.id)) ||
    _.isEmpty(selectedHeadDivision.id))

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
              {header}
            </Text>
            {!isCfa && (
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
            )}
          </View>
          {!isCfa && (
            <View style={{ marginVertical: 20 }}>
              <CfaDropDown />
            </View>
          )}
          <View style={{ marginVertical: 20 }}>
            <HeadDivisionDropDown />
          </View>
          <Button
            disabled={
              isCfa ?
                _.isEmpty(selectedHeadDivision.id)
                :
                (_.isEmpty(selectedCfa.id) || _.isEmpty(selectedHeadDivision.id))
            }
            variant={
              (isCfa || !_.isEmpty(selectedCfa.id)) &&
                !_.isEmpty(selectedHeadDivision.id)
                ? 'gradient'
                : 'plain'
            }
            plainColor={theme.disabledButton.background}
            gradientColors={Object.values(theme.gradientFilter)}
            text={'Continue'}
            textStyle={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color:
                (isCfa || !_.isEmpty(selectedCfa.id)) &&
                  !_.isEmpty(selectedHeadDivision.id)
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
