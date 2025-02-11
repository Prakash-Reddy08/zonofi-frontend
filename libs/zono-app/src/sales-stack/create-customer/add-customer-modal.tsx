import { Ref, forwardRef, useMemo, useRef } from 'react';
import { View } from 'react-native';
import {
  dispatch,
  updateSelectedCfaDivisionDetails,
  updateAllSelectedItem,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CFAPreviewItem, CfaItemView } from '../../customer-firm-details';
import { AnimatedTextInputRef, MODAL_TYPES } from '../../types';
import { AddMemberComponent } from './add-member-component';
import { CFAsDivisionComponent } from './cfa-division-component';
import { TeamMemberComponent } from './team-member-component';
import { BottomSheetModalWrapper } from '../../common';
import { colors, globalStyles } from '../../styles';
import { useCreateCustomerModal } from './../../hooks';

interface AddCustomerModalProps {
  onLeftPress?: () => void;
  hasDefaultCfas?: boolean;
}

export const AddCustomerModal = forwardRef(
  (props: AddCustomerModalProps, ref: Ref<BottomSheetModal>) => {
    const { onLeftPress, hasDefaultCfas = false } = props;
    // Refs
    const inputRef = useRef<AnimatedTextInputRef>();

    // Safe area insets
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    // Configurations
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['90%'], []);

    const {
      onItemPress,
      modalType,
      setModalType,
      setNewCustomerInfo,
      setCfaDivisionData,
      inputs,
      errors,
      newCustomerInfo,
      onChangeText,
      onValidateError,
      cfaDivisionData,
      onDivisionPress,
      onRemovePress,
      onShowDivisionPress,
      onAddCustomer,
      loading,
      setTeamMemeberData,
      teamMemberData,
      onAssignCfaPress,
      allSelectedItems,
      fetchTeamMembersResponse,
      setCfasData,
      cfasData,
      divisionData,
      fetchCFAsLoactionResponse,
      selectedTeamMemberData,
      onSaveTeamMember,
      assignTeamMemberResponse,
      createCustomersAPIResponse,
      hasDefaultDivision,
      isMemberAssignedCalled,
      onAssignMemberLeftPress,
    } = useCreateCustomerModal({ ref, hasDefaultCfas });

    const renderAllCfaItem = (
      { item, index }: { item: any; index: number },
      data: any[],
      modalType: string,
      additionalProps: any = {}
    ) => (
      <CfaItemView
        item={item}
        index={index}
        isLast={index === data?.length - 1}
        type={modalType}
        onItemPress={onItemPress}
        {...additionalProps}
      />
    );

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
                onLeftPress?.();
              }}
              inputs={inputs}
              errors={errors}
              inputRef={inputRef}
              newCustomerInfo={newCustomerInfo}
              onChangeText={onChangeText}
              onValidateError={onValidateError}
              hasDefaultCfaDivision={hasDefaultCfas && hasDefaultDivision}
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
                setTeamMemeberData([]);
                setModalType(MODAL_TYPES.TEAM_MEMBER);
              }}
              renderAllItem={(props) =>
                renderAllCfaItem(props, teamMemberData, modalType)
              }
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
              renderAllItem={(props) =>
                renderAllCfaItem(props, cfasData, modalType, {
                  numberOfDivisions: divisionData?.totalRecords,
                })
              }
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
              renderMemberItem={(props) =>
                renderAllCfaItem(props, selectedTeamMemberData, modalType, {
                  requireCheckbox: false,
                  isDisabled: true,
                  requireRemove: true,
                  onRemovePress,
                })
              }
              onSelectMmeberPress={() =>
                setModalType(MODAL_TYPES.SELECT_MEMBER)
              }
              isSaveDisabled={isEmpty(selectedTeamMemberData)}
              isLoading={assignTeamMemberResponse.isLoading}
              customerName={
                (createCustomersAPIResponse?.data &&
                  createCustomersAPIResponse?.data?.createdCustomers?.[0]
                    ?.customerDetails?.companyName) ||
                createCustomersAPIResponse?.data?.updatedCustomers?.[0]
                  ?.customerDetails?.companyName
              }
              isMemberAssignedCalled={isMemberAssignedCalled}
              leftButtonPress={onAssignMemberLeftPress}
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
