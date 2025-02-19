import { FlatList, View } from 'react-native';

import { upperCase } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { AddCustomerHeader } from './add-member-header';
import { MODAL_TYPES } from '../../types';
import { ACTUAL_HEIGHT } from '../../constants';
import { GradientButton, ListShimmerLoader, Text } from '../../common';
import { Strings } from '../../locales';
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
  loaderShimmer?: boolean;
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
  loaderShimmer,
}) => {
  return (
    <View style={[globalStyles.flex1]}>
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
            ? Strings.SEARCH_CFS
            : Strings.SEARCH_MEMBER
        }
        leftButtonLabel={Strings.BACK}
      />
      <View
        style={[
          globalStyles.flex1,
          globalStyles.pH12,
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

        {loaderShimmer ? (
          <ListShimmerLoader height={ACTUAL_HEIGHT * 0.07} />
        ) : (
          <FlatList
            extraData={cfasData ?? []}
            data={cfasData}
            renderItem={({ item, index }) => renderAllItem({ item, index })}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[globalStyles.pB100]}
          />
        )}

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
    </View>
  );
};
