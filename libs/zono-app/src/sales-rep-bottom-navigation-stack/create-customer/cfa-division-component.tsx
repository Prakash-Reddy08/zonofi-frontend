import { FlatList, RefreshControl, View } from 'react-native';
import {
  GradientButton,
  colors,
  globalStyles,
  Text,
  AddCustomerHeader,
  Strings,
  MODAL_TYPES,
} from '@zonofi/zono-app';
import { upperCase } from 'lodash';

interface CFAsDivisionComponentProps {
  onLeftPress: () => void;
  cfasData: any[];
  renderAllItem: ({
    item,
    index,
  }: {
    item: any;
    index: number;
  }) => React.ReactElement;
  onAssignCfaPress: () => void;
  buttonText: string;
  isDisabled?: boolean;
  isLoading?: boolean;
  modalType: string;
}

export const CFAsDivisionComponent: React.FC<CFAsDivisionComponentProps> = ({
  onLeftPress,
  cfasData,
  renderAllItem,
  onAssignCfaPress,
  buttonText,
  isDisabled = false,
  isLoading,
  modalType,
}) => {

  return (
    <>
      <AddCustomerHeader
        mainTitle={
          modalType === MODAL_TYPES.CFA_DIVISION
            ? Strings.ADD_CFAS_DIVISION
            : Strings.SELECT_TEAM_MEMBER
        }
        leftButtonPress={onLeftPress}
        showSearch
        searchBarPlaceholder={
          modalType === MODAL_TYPES.CFA_DIVISION
            ? 'Search with CFA name'
            : 'Search with team member name'
        }
        leftButtonLabel={Strings.BACK}
      />
      <View
        style={[
          globalStyles.flex1,
          globalStyles.pH16,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOne,
            globalStyles.mB12,
            globalStyles.mT20,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >{`${cfasData?.length} ${
          modalType === MODAL_TYPES.CFA_DIVISION
            ? Strings.CFAS
            : upperCase(Strings.TEAM_MEMBERS)
        }`}</Text>

        <FlatList
          extraData={cfasData ?? []}
          data={cfasData}
          renderItem={({ item, index }) => renderAllItem({ item, index })}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[globalStyles.pB100]}
        />

        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posBottom10,
            globalStyles.posLeft16,
            globalStyles.posRight16,
          ]}
        >
          <GradientButton
            onPress={onAssignCfaPress}
            text={buttonText}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            disabled={isDisabled}
            isLoading={isLoading}
          />
        </View>
      </View>
    </>
  );
};
