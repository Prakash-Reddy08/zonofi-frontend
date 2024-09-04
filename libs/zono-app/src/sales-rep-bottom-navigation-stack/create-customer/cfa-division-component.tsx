import { FlatList, RefreshControl, View } from 'react-native';
import {
  GradientButton,
  colors,
  globalStyles,
  Text,
  AddCustomerHeader,
  Strings,
} from '@zonofi/zono-app';

interface CFAsDivisionComponentProps {
  onLeftPress: () => void;
  onSearchClearPress: () => void;
  onSearchTextChange: (text: string) => void;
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
  isDisabled: boolean;
  isLoading?: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}

export const CFAsDivisionComponent: React.FC<CFAsDivisionComponentProps> = ({
  onLeftPress,
  onSearchClearPress,
  onSearchTextChange,
  cfasData,
  renderAllItem,
  onAssignCfaPress,
  buttonText,
  isDisabled,
  isLoading,
  refreshing,
  onRefresh,
}) => {
  return (
    <>
      <AddCustomerHeader
        mainTitle={Strings.ADD_CFAS_DIVISION}
        leftButtonPress={onLeftPress}
        showSearch
        onSearchClearPress={onSearchClearPress}
        onSearchTextChange={onSearchTextChange}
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
        >{`${cfasData?.length} ${Strings.CFAS}`}</Text>

        <FlatList
          extraData={cfasData ?? []}
          data={cfasData}
          renderItem={({ item, index }) => renderAllItem({ item, index })}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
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
