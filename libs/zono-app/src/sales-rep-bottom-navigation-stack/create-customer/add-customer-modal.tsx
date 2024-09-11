import { Ref, forwardRef, useMemo } from 'react';
import { View } from 'react-native';
import {
  dispatch,
  updateSelectedCfaDivisionDetails,
  updateAllSelectedItem,
  clearShowDivisionIds,
} from '@zonofi/seller-rtk-store';
import {
  AddMemberComponent,
  BottomSheetModalWrapper,
  CfaItemView,
  CFAPreviewItem,
  CFAsDivisionComponent,
  colors,
  globalStyles,
  MODAL_TYPES,
  TeamMemberComponent,
  useAddCustomerModal,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AddCustomerModalProps {
  onLeftPress?: () => void;
  showCfasDivision?: boolean;
  addCustomerPress: () => void;
}

export const AddCustomerModal = forwardRef(
  (props: AddCustomerModalProps, ref: Ref<BottomSheetModal>) => {
    const { onLeftPress, showCfasDivision = false, addCustomerPress } = props;
    // Safe area insets
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['90%'], []);

    const {
      inputRef,
      modalType,
      setModalType,
      cfasData,
      setCfasData,
      cfaDivisionData,
      setCfaDivisionData,
      setNewCustomerInfo,
      teamMemberData,
      selectedTeamMemberData,
      setTeamMemberData,
      loading,
      newCustomerInfo,
      errors,
      inputs,
      onChangeText,
      onValidateError,
      onDivisionPress,
      onRemovePress,
      onShowDivisionPress,
      onItemPress,
      onAssignCfaPress,
      onAddCustomer,
      onSaveTeamMember,
      createCustomerAPIResponse,
      assignTeamMemberResponse,
      allSelectedItems,
      divisionData,
      fetchCFAsLoactionResponse,
      fetchTeamMembersResponse,
    } = useAddCustomerModal({
      showCfasDivision,
      addCustomerPress,
      ref,
    });

    const renderComponent = () => {
      switch (modalType) {
        case MODAL_TYPES.ADD_CUSTOMER:
          return (
            <AddMemberComponent
              onLeftPress={() => {
                setNewCustomerInfo({
                  firmName: '',
                  contactName: '',
                  mobile: '',
                  customerCode: '',
                });
                setCfaDivisionData([]);
                setModalType(MODAL_TYPES.ADD_CUSTOMER);
                dispatch(updateSelectedCfaDivisionDetails());
                dispatch(updateAllSelectedItem({}));
                dispatch(clearShowDivisionIds());
                onLeftPress?.();
              }}
              inputs={inputs}
              errors={errors}
              inputRef={inputRef}
              newCustomerInfo={newCustomerInfo}
              onChangeText={onChangeText}
              onValidateError={onValidateError}
              showCfasDivision={showCfasDivision}
              cfaDivisionData={cfaDivisionData ?? []}
              onSelectCfaPress={() => {
                setModalType(MODAL_TYPES.CFA_DIVISION);
              }}
              renderCfaItem={({ item, index }) => (
                <CFAPreviewItem
                  item={item}
                  index={index}
                  onDivisionPress={onDivisionPress}
                  onRemovePress={onRemovePress}
                  handleShowDivisionPress={onShowDivisionPress}
                />
              )}
              onAddCustomerPress={onAddCustomer}
              isFormValid={
                !newCustomerInfo.contactName ||
                !newCustomerInfo.firmName ||
                !newCustomerInfo.customerCode ||
                !newCustomerInfo.mobile
              }
              isLoading={loading}
            />
          );
        case MODAL_TYPES.SELECT_MEMBER:
          return (
            <CFAsDivisionComponent
              onLeftPress={() => {
                setTeamMemberData([]);
                setModalType(MODAL_TYPES.TEAM_MEMBER);
              }}
              renderAllItem={({ item, index }) => (
                <CfaItemView
                  item={item}
                  index={index}
                  onItemPress={onItemPress}
                  isLast={index === teamMemberData?.length - 1}
                  type={modalType}
                />
              )}
              onAssignCfaPress={onAssignCfaPress}
              buttonText={`Assign ${allSelectedItems?.length} Member${
                allSelectedItems?.length > 1 ? 's' : ''
              }`}
              cfasData={teamMemberData ?? []}
              isDisabled={allSelectedItems?.length === 0}
              modalType={modalType}
              loaderShimmer={fetchTeamMembersResponse.isLoading}
            />
          );
        case MODAL_TYPES.CFA_DIVISION:
          return (
            <CFAsDivisionComponent
              onLeftPress={() => {
                setCfasData([]);
                setModalType(MODAL_TYPES.ADD_CUSTOMER);
                dispatch(updateAllSelectedItem({}));
              }}
              renderAllItem={({ item, index }) => (
                <CfaItemView
                  item={item}
                  index={index}
                  onItemPress={onItemPress}
                  isLast={index === cfasData?.length - 1}
                  numberOfDivisions={divisionData?.totalRecords}
                />
              )}
              onAssignCfaPress={onAssignCfaPress}
              buttonText={`Assign ${allSelectedItems?.length} CFAs`}
              cfasData={cfasData ?? []}
              isDisabled={allSelectedItems?.length === 0}
              modalType={modalType}
              loaderShimmer={fetchCFAsLoactionResponse?.isLoading}
            />
          );
        case MODAL_TYPES.TEAM_MEMBER:
          return (
            <TeamMemberComponent
              selectedTeamMembersData={selectedTeamMemberData}
              onSavePress={onSaveTeamMember}
              renderMemberItem={({ item, index }) => (
                <CfaItemView
                  item={item}
                  index={index}
                  isLast={index === selectedTeamMemberData?.length - 1}
                  type={modalType}
                  requireCheckbox={false}
                  isDisabled
                  requireRemove
                  onRemovePress={onRemovePress}
                />
              )}
              onSelectMmeberPress={() =>
                setModalType(MODAL_TYPES.SELECT_MEMBER)
              }
              isSaveDisabled={isEmpty(selectedTeamMemberData)}
              isLoading={assignTeamMemberResponse.isLoading}
              customerName={
                createCustomerAPIResponse?.data &&
                createCustomerAPIResponse?.data?.customer?.customerDetails
                  ?.companyName
              }
            />
          );
        default:
          return <></>;
      }
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        onBackdropPress={() => {
          if (modalType === MODAL_TYPES.ADD_CUSTOMER) {
            return;
          } else {
            setCfaDivisionData([]);
            dispatch(updateSelectedCfaDivisionDetails([]));
            setModalType(MODAL_TYPES.ADD_CUSTOMER);
          }
        }}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
        handleIndicatorStyle={{
          width: 100,
          backgroundColor: colors['lightTheme'].silverSand,
        }}
        onBackAction={() => {}}
      >
        <BottomSheetView
          key={modalType}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={[globalStyles.flex1]}>{renderComponent()}</View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
