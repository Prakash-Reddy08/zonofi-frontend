import {
  Ref,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { FlatList, ScrollView, TouchableOpacity, View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  CfaData,
  DivisionItem,
  dispatch,
  getSelectedCfaDivision,
  updateSelectedCfaDivisionDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  BottomSheetModalWrapper,
  CFAPreviewItem,
  colors,
  Divider,
  globalStyles,
  GradientButton,
  InputKeyboardType,
  mobileNumberValidate,
  Strings,
  Text,
  valueRequired,
} from '@zonofi/zono-app';
import { isEmpty, uniqBy, upperCase } from 'lodash';
import Icon from 'react-native-easy-icon';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface AddCustomerModalProps {
  onLeftPress: () => void;
  onBackdropPress: () => void;
  loading?: boolean;
  onSelectCfaPress?: () => void;
  showCfasDivision?: boolean;
  onAddCustomerPress: (val: any, cfaData?: CfaData[]) => void;
}

export const AddCustomerModal = forwardRef(
  (props: AddCustomerModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      onLeftPress,
      onBackdropPress,
      loading = false,
      onSelectCfaPress,
      showCfasDivision = false,
      onAddCustomerPress,
    } = props;
    const inputRef = useRef<AnimatedTextInputRef>();
    const snapPointsBeforeDivision = useMemo(() => ['64%'], []);
    const snapPointsAfterDivision = useMemo(() => ['95%'], []);
    const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

    const [newCustomerInfo, setNewCustomerInfo] = useState({
      firmName: '',
      contactName: '',
      mobile: '',
      customerCode: '',
    });
    const [errors, setErrors] = useState({
      firmName: true,
      contactName: true,
      mobile: true,
      customerCode: true,
    });

    const isFormValid = useMemo(
      () => !Object.values(errors).some((error) => error === true),
      [errors]
    );

    const [cfaDivisionData, setCfaDivisionData] = useState<CfaData[]>([]);
    const selectedCfaDivision = useAppSelector(getSelectedCfaDivision) ?? [];

    useEffect(() => {
      if (!isEmpty(selectedCfaDivision)) {
        setCfaDivisionData(selectedCfaDivision);
      }
    }, [selectedCfaDivision]);

    useEffect(() => {
      if (!isEmpty(selectedCfaDivision)) {
        const updatedData = selectedCfaDivision.map((item: CfaData) => {
          const uniqueDivisions = uniqBy(item.divisionData, 'id');
          const divisionsWithAll = [
            { name: Strings.ALL_DIVISIONS, id: 0, isSelected: false },
            ...uniqueDivisions.map((subItem: any) => ({
              ...subItem,
              showDivision: false,
              isSelected: false,
            })),
          ];
          return { ...item, divisionData: divisionsWithAll };
        });

        //@ts-ignore
        setCfaDivisionData(updatedData);
      }
    }, [selectedCfaDivision]);

    const inputs = useMemo(
      () => [
        {
          key: 'firmName',
          label: `${Strings.FIRM_NAME} *`,
          keyboardType: InputKeyboardType.TEXT,
          validationRules: [valueRequired],
        },
        {
          key: 'contactName',
          label: `${Strings.CUSTOMER_NAME} *`,
          keyboardType: InputKeyboardType.TEXT,
          validationRules: [valueRequired],
        },
        {
          key: 'mobile',
          label: `${Strings.MOBILE_NUM} *`,
          keyboardType: InputKeyboardType.PHONE,
          prefix: '+91',
          validationRules: [valueRequired, mobileNumberValidate],
          maxLength: 10,
        },
        {
          key: 'customerCode',
          label: `${Strings.CUSTOMER_CODE} *`,
          keyboardType: InputKeyboardType.TEXT,
          validationRules: [valueRequired],
        },
      ],
      []
    );

    const onChangeText = useCallback((text: string, key: string) => {
      setNewCustomerInfo((prev) => ({
        ...prev,
        [key]: text,
      }));
    }, []);

    const onValidateError = (isValid: boolean, key: string) => {
      setErrors((prev) => ({
        ...prev,
        [key]: !isValid,
      }));
    };

    const onDivisionPress = (
      item: DivisionItem,
      index: number,
      cfaIndex: number
    ) => {
      setCfaDivisionData((prevData) =>
        prevData.map((cfa, prevCfaIndex) => {
          if (prevCfaIndex === cfaIndex) {
            if (item.id === 0) {
              const updatedDivisions = cfa.divisionData.map(
                (division: any) => ({
                  ...division,
                  isSelected: !item.isSelected,
                })
              );
              return { ...cfa, divisionData: updatedDivisions };
            } else {
              const updatedDivisions = cfa.divisionData.map(
                (division: { isSelected: any }, divIndex: number) =>
                  divIndex === index
                    ? { ...division, isSelected: !division.isSelected }
                    : division
              );
              return { ...cfa, divisionData: updatedDivisions };
            }
          }
          return cfa;
        })
      );
    };

    const onRemovePress = (item: any) => {
      const updatedData = cfaDivisionData.filter((cfa) => cfa?.id !== item?.id);
      setCfaDivisionData(updatedData);
      dispatch(updateSelectedCfaDivisionDetails(updatedData));
    };

    const onShowDivisionPress = (index: number) => {
      setCfaDivisionData((prevCfaData) =>
        prevCfaData.map((cfa, idx) => ({
          ...cfa,
          showDivision: idx === index ? !cfa.showDivision : false,
        }))
      );
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={
          showCfasDivision
            ? snapPointsBeforeDivision
            : selectedCfaDivision?.length > 0
            ? snapPointsAfterDivision
            : snapPointsBeforeDivision
        }
        onBackdropPress={() => {
          setCfaDivisionData([]);
          dispatch(updateSelectedCfaDivisionDetails([]));
          onBackdropPress?.();
        }}
        hasBlur={true}
        enablePanDownToClose={false}
        handleIndicatorStyle={{
          width: 100,
          backgroundColor: colors['lightTheme'].silverSand,
        }}
        onBackAction={() => {}}
      >
        <KeyboardAwareScrollView
          ref={scrollViewRef}
          keyboardShouldPersistTaps={'handled'}
          enableOnAndroid={true}
          showsVerticalScrollIndicator={false}
        >
          <BottomSheetView
            style={[
              globalStyles.flex1,
              { backgroundColor: colors['lightTheme'].background },
            ]}
          >
            <View
              style={[
                globalStyles.pH20,
                globalStyles.pB20,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <View
                style={[
                  globalStyles.flexRowAlStartJcSpaceBetn,
                  globalStyles.mT10,
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => {
                    setNewCustomerInfo({
                      firmName: '',
                      contactName: '',
                      mobile: '',
                      customerCode: '',
                    });
                    setCfaDivisionData([]);
                    dispatch(updateSelectedCfaDivisionDetails([]));
                    onLeftPress?.();
                  }}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.CLOSE}
                  </Text>
                </TouchableOpacity>
                <View style={[globalStyles.centerItem]}>
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold18,
                      { color: colors['lightTheme'].secondaryBlack },
                    ]}
                  >
                    {Strings.ADD_A_CUSTOMER}
                  </Text>
                </View>
              </View>
            </View>
            <Divider
              style={[
                globalStyles.divider,
                { backgroundColor: colors['lightTheme'].grey25Opacity },
              ]}
            />
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={[globalStyles.pB80]}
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

                {!showCfasDivision && (
                  <>
                    <Text
                      style={[
                        globalStyles.ttHovesDemiBold10,
                        globalStyles.letterSpaceOneAndtwoTenth,
                        globalStyles.mB10,
                        { color: colors['lightTheme'].secondaryBlack },
                      ]}
                    >
                      {Strings.ASSIGN_CFA_DIVISION}
                    </Text>
                    {cfaDivisionData.length > 0 && (
                      <FlatList
                        data={cfaDivisionData}
                        renderItem={({ item, index }) => (
                          <CFAPreviewItem
                            item={item}
                            index={index}
                            onDivisionPress={onDivisionPress}
                            onRemovePress={onRemovePress}
                            handleShowDivisionPress={onShowDivisionPress}
                          />
                        )}
                        keyExtractor={(item) => item.id.toString()}
                        showsVerticalScrollIndicator={false}
                      />
                    )}
                    <TouchableOpacity
                      onPress={onSelectCfaPress}
                      activeOpacity={0.7}
                      style={[
                        globalStyles.flexRowAlCenterJcSpaceBetn,
                        globalStyles.p16,
                        globalStyles.borderRd12,
                        { backgroundColor: colors['lightTheme'].white },
                      ]}
                    >
                      <View style={[globalStyles.flexRowAlCenter]}>
                        <View
                          style={[
                            globalStyles.borderRd50,
                            globalStyles.alCentJcCenter,
                            {
                              width: 24,
                              height: 24,
                              backgroundColor:
                                colors['lightTheme'].brandiesBlue,
                            },
                          ]}
                        >
                          <Icon
                            type={'feather'}
                            name={'plus'}
                            size={18}
                            color={colors['lightTheme'].white}
                          />
                        </View>
                        <Text
                          style={[
                            globalStyles.ttHovesMedium16,
                            globalStyles.mL8,
                            { color: colors['lightTheme'].brandiesBlue },
                          ]}
                        >
                          {Strings.SEL_CFA}
                        </Text>
                      </View>

                      <Icon
                        type={'feather'}
                        name={'chevron-right'}
                        size={28}
                        color={colors['lightTheme'].textSecondaryGRey}
                      />
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </ScrollView>

            <View
              style={[
                globalStyles.posAbsolute,
                globalStyles.posBottom20,
                globalStyles.posLeft16,
                globalStyles.posRight16,
              ]}
            >
              <GradientButton
                onPress={() =>
                  onAddCustomerPress?.(newCustomerInfo, cfaDivisionData)
                }
                text={Strings.ADD_CUSTOMER}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                disabled={!isFormValid}
                isLoading={false}
              />
            </View>
          </BottomSheetView>
        </KeyboardAwareScrollView>
      </BottomSheetModalWrapper>
    );
  }
);
