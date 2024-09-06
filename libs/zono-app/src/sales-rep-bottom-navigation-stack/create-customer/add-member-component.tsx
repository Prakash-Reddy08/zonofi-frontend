import { ScrollView, TextInputProps, View } from 'react-native';
import {
  AddCustomerHeader,
  Strings,
  globalStyles,
  Text,
  colors,
  AnimatedTextInput,
  AssignComponent,
  GradientButton,
  AnimatedTextInputRef,
} from '@zonofi/zono-app';
import { upperCase } from 'lodash';

interface AddMemberComponentProps {
  onLeftPress: () => void;
  inputs: {
    key: string;
    label: string;
    maxLength?: number;
    keyboardType?: TextInputProps['keyboardType'];
    prefix?: string;
    validationRules?: any;
  }[];
  errors: Record<string, any>;
  inputRef: React.RefObject<AnimatedTextInputRef>;
  newCustomerInfo: Record<string, string>;
  onChangeText: (text: string, key: string) => void;
  onValidateError: (isValid: boolean, key: string) => void;
  showCfasDivision: boolean;
  temMemberData: any[];
  onSelectTemMemberPress: () => void;
  cfaDivisionData: any[];
  onSelectCfaPress: () => void;
  renderTeamItem: ({
    item,
    index,
  }: {
    item: any;
    index: number;
  }) => React.ReactElement;
  renderCfaItem: ({
    item,
    index,
  }: {
    item: any;
    index: number;
  }) => React.ReactElement;
  onAddCustomerPress: (newCustomerInfo: any, cfaDivisionData: any[]) => void;
  isFormValid: boolean;
  isLoading?: boolean;
}

export const AddMemberComponent: React.FC<AddMemberComponentProps> = ({
  onLeftPress,
  inputs,
  errors,
  inputRef,
  newCustomerInfo,
  onChangeText,
  onValidateError,
  showCfasDivision,
  temMemberData,
  onSelectTemMemberPress,
  cfaDivisionData,
  onSelectCfaPress,
  renderTeamItem,
  renderCfaItem,
  onAddCustomerPress,
  isFormValid,
  isLoading,
}) => {
  return (
    <>
      <AddCustomerHeader
        mainTitle={Strings.ADD_A_CUSTOMER}
        leftButtonPress={() => onLeftPress?.()}
        mainViewStyle={globalStyles.pB20}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[globalStyles.pB80, { flexGrow: 1 }]}
        style={{ flex: 1 }}
      >
        <View style={[globalStyles.p16]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              globalStyles.letterSpaceOneAndtwoTenth,
              globalStyles.mB10,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {upperCase(Strings.CUSTOMER_DETAILS)}
          </Text>

          <View
            style={[
              globalStyles.pH16,
              globalStyles.pV20,
              globalStyles.borderRd12,
              globalStyles.mB24,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            {inputs.map((item, index) => (
              <AnimatedTextInput
                key={item.key}
                ref={inputRef}
                value={newCustomerInfo[item.key]}
                label={` ${item.label} `}
                onChangeText={(text) => {
                  onChangeText(text, item.key);
                }}
                onValidate={(isValid) => {
                  if (isValid === errors[item.key]) {
                    onValidateError(isValid, item.key);
                  }
                }}
                textInputheight={50}
                maxLength={item?.maxLength}
                containerStyle={[
                  globalStyles.width100,
                  globalStyles.alignSelfCenter,
                  globalStyles.height50,
                  index !== inputs.length - 1 && globalStyles.mB24,
                ]}
                //@ts-ignore
                keyboardType={item.keyboardType}
                displayError={true}
                prefix={item?.prefix || ''}
                prefixTextStyle={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].textPrimary },
                ]}
                validationRules={item.validationRules}
                labelText={globalStyles.ttHovesMedium14.fontFamily}
                bordercolor={colors['lightTheme'].textSecondary}
                labeltextColor={colors['lightTheme'].textSecondary}
                textFontStyle={globalStyles.ttHovesMedium16}
                displayErrorTop={globalStyles.mT3}
              />
            ))}
          </View>

          <AssignComponent
            data={temMemberData ?? []}
            renderItem={({ item, index }) => renderTeamItem({ item, index })}
            onSelectPress={onSelectTemMemberPress}
            title={Strings.ASSIGN_TEAM_MEMBER}
            selectButtonLabel={Strings.SELECT_TEAM_MEMBER}
          />

          {!showCfasDivision && (
            <AssignComponent
              data={cfaDivisionData ?? []}
              renderItem={({ item, index }) => renderCfaItem({ item, index })}
              onSelectPress={onSelectCfaPress}
              title={Strings.ASSIGN_CFA_DIVISION}
              selectButtonLabel={Strings.SEL_CFA}
              margintop={24}
            />
          )}
        </View>
      </ScrollView>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={() => onAddCustomerPress?.(newCustomerInfo, cfaDivisionData)}
          text={Strings.ADD_CUSTOMER}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={!isFormValid}
          isLoading={isLoading}
        />
      </View>
    </>
  );
};
