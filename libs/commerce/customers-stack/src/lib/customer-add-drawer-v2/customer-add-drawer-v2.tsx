import React, { useEffect, useState } from 'react';
import {
  isOpenDrawerProps,
  CustomerSearchResponse,
  dispatch,
  showToast,
  ErrorVariants,
  getWorkspaceId,
  useAppSelector,
  CreateCustomerRequest,
  useCreateNewCustomerMutation,
  useLazyFetchAllAttributesQuery,
  TimeFormatEnum,
  updateActiveTourTooltipIndex,
  getActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
  getActiveChecklistItemIndex,
  getTourDataFromFirbase,
  useOrgsUpdateCustomersMutation,
  getIsTourActive,
  getNonPlatformCustomerData,
  useAddChannelMemberNonPlatformMutation,
  updateNonPlatformCustomerData,
  getCurrentChannelId,
  updateTourItemsThroughNormalFlow,
  updateTourProgress,
  useUpdateGroupMembersMutation,
} from '@zonofi/seller-rtk-store';
import { TailSpin } from 'react-loader-spinner';
import { Drawer } from '@mui/material';
import { CustomerForm } from './components/CustomerForm/CustomerForm';
import {
  AttributeOptionValue,
  CompleteCustomerFormData,
  CustomerAttribute,
} from './types';
import _ from 'lodash';
import { WarningModal } from '@zonofi/shared';
import { FieldTypeEnum } from './components/OtherDetails/custom-fields-tab/common/interface';
import { appendCountryCode } from '@zonofi/common';
import { useGetChannelDetails } from '@zonofi/chats-common';

interface CustomerAddDrawerV2Props {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => void;
  getCustomers: () => void;
  customerDetailsResponse: CustomerSearchResponse;
  getCustomerDetailsIsLoading: boolean;
  setIsOpenDeatilsDrawer: (val: boolean) => void;
  editOpenedFromList: boolean;
  setFormEdited?: (val: boolean) => void;
  customerDetailsError?: any;
  setIsCustomerDetailsDrawerOpen?: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  openCustomFieldsDrawer?: () => void;
}

// Add interface for complete form data

export const CustomerAddDrawerV2: React.FC<CustomerAddDrawerV2Props> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getCustomers,
  customerDetailsResponse,
  getCustomerDetailsIsLoading,
  setIsOpenDeatilsDrawer,
  editOpenedFromList,
  setFormEdited,
  customerDetailsError,
  setIsCustomerDetailsDrawerOpen,
  openCustomFieldsDrawer,
}) => {
  // RTK Queries
  const [createNewCustomerAPI, createNewCustomerAPIResponse] =
    useCreateNewCustomerMutation();
  const [fetchCustomerAttributesReq, fetchCustomerAttributesRes] =
    useLazyFetchAllAttributesQuery();
  const [isSwitchOn, setIsSwitchOn] = useState(true);
  const [updateCustomerAPI, updateCustomerResponse] =
    useOrgsUpdateCustomersMutation();

  // Selectors
  const workspaceId = useAppSelector(getWorkspaceId);
  const activeTourStepIndex = useAppSelector(getActiveTourTooltipIndex);

  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });
  // Add form state at drawer level
  const [formData, setFormData] = useState<CompleteCustomerFormData>({
    // Basic details
    firmName: '',
    stateCode: '',
    name: '',
    mobile: '',
    mobile2: '',
    email: '',
    code: '',

    segments: '',
    routes: '',

    teamMember: '',
    invited: '',
    address1: '',
    address2: '',
    pin: '',
    city: '',
    state: '',
    country: 'IN',
    shippingAddress1: '',
    shippingAddress2: '',
    shippingPin: '',
    shippingCity: '',
    shippingState: '',
    shippingStateCode: '',
    shippingStateName: '',
    shippingCountry: 'IN',
    stateName: '',
    creditLimit: '',
    creditLimitPeriod: '',

    gst: '',
    cst: '',

    division: '',
    cfas: [],
    cfaMap: {},
    allCfa: [],
    language: '',
    priceListDisable: false,
    customAttributes: {},
  });
  const [customFields, setCustomFields] = useState<CustomerAttribute[]>([]);

  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const isTourActive = useAppSelector(getIsTourActive);

  const [updateGroupMembersAPI, updateGroupMembersAPIResponse] =
    useUpdateGroupMembersMutation();
  const currentChannelId = useAppSelector(getCurrentChannelId);
  const { getChannelDetails } = useGetChannelDetails({});

  React.useEffect(() => {
    (window as any).openCustomerAddDrawer = () => {
      setIsOpenDrawer({ open: true, type: 'new' });
    };
    (window as any).closeCustomerAddDrawer = () => {
      setIsOpenDrawer({ open: false, type: 'new' });
    };
  }, []);

  React.useEffect(() => {
    if (!isOpenDrawer?.open) {
      setFormData({
        // Basic details
        firmName: '',
        name: '',
        mobile: '',
        mobile2: '',
        email: '',
        code: '',
        shippingStateCode: '',
        shippingStateName: '',
        segments: '',
        routes: '',
        stateName: '',
        teamMember: '',
        stateCode: '',
        address1: '',
        address2: '',
        pin: '',
        city: '',
        state: '',
        country: 'IN',

        shippingAddress1: '',
        shippingAddress2: '',
        shippingPin: '',
        shippingCity: '',
        shippingState: '',
        shippingCountry: 'IN',

        creditLimit: '',
        creditLimitPeriod: '',

        gst: '',
        cst: '',

        division: '',
        cfas: [],
        cfaMap: {},
        language: '',
      });
      setCustomFields([]);
    }
  }, [isOpenDrawer]);

  const nonPlatformCustomerData = useAppSelector(getNonPlatformCustomerData);

  React.useEffect(() => {
    if (isOpenDrawer?.open) {
      setFormData({
        ...formData,
        name: nonPlatformCustomerData?.displayName || '',
        mobile: nonPlatformCustomerData?.phoneNumber || '',
      });
    }
  }, [isOpenDrawer]);

  const transformData = (cfaList) => {
    const result = {};

    cfaList.forEach((cfa) => {
      if (!cfa?.id) return;
      const key = cfa?.id; // Convert UUID to a numeric key
      const divisions = cfa?.divisions?.map((division) => ({
        name: division?.name,
        code: division?.code,
      }));

      result[key ?? '0'] = divisions;
    });

    return result;
  };

  const validateFormData = () => {
    if (!formData.name.trim()) {
      setErrorModal({
        show: true,
        message: 'Name is required.',
      });
      return false;
    }

    if (!formData.mobile.trim()) {
      setErrorModal({
        show: true,
        message: 'Mobile number is required.',
      });
      return false;
    }

    if (!formData.code.trim()) {
      setErrorModal({
        show: true,
        message: 'Customer code is required.',
      });
      return false;
    }

    for (const item of customFields) {
      if (item?.fieldType === FieldTypeEnum.TEXT) {
        const value = item?.value as string;
        if (item?.isRequired && !value.trim()) {
          setErrorModal({
            show: true,
            message: `${item?.displayName} is required`,
          });
          return false;
        }
        if (value?.trim()) {
          if (item?.minLength && value.length < item?.minLength) {
            setErrorModal({
              show: true,
              message: `${item?.displayName} should be at least ${item?.minLength} characters.`,
            });
            return false;
          }

          if (item?.maxLength && value.length > item?.maxLength) {
            setErrorModal({
              show: true,
              message: `${item?.displayName} should not exceed ${item?.maxLength} characters.`,
            });
            return false;
          }
        }
      }
      if (item?.fieldType === FieldTypeEnum.NUMBER) {
        if (
          item?.isRequired &&
          (item.value === '' || item.value === null || item.value === undefined)
        ) {
          setErrorModal({
            show: true,
            message: `${item.displayName} is required`,
          });
          return false;
        }
        if (
          item.value !== '' &&
          item.value !== null &&
          item.value !== undefined
        ) {
          const value = Number(item.value);
          if (!isNaN(value)) {
            if (typeof item?.min === 'number' && value < item?.min) {
              setErrorModal({
                show: true,
                message: `${item.displayName} should be greater than or equal to ${item.min}`,
              });
              return false;
            }

            if (typeof item?.max === 'number' && value > item?.max) {
              setErrorModal({
                show: true,
                message: `${item.displayName} should not be greater than ${item.max}`,
              });
              return false;
            }
          }
        }
      }
      if (item.fieldType === FieldTypeEnum.MULTI_PICKLIST && item.isRequired) {
        const selected = (item.value as AttributeOptionValue[]).filter(
          (opt) => opt.isSelected
        );
        if (selected.length === 0) {
          setErrorModal({
            show: true,
            message: `${item.displayName} is required`,
          });
          return false;
        }
      }
      if (item.fieldType === FieldTypeEnum.PICKLIST) {
        const value = item?.value as string;
        if (item.isRequired && !value.trim()) {
          setErrorModal({
            show: true,
            message: `${item?.displayName} is required`,
          });
          return false;
        }
      }
    }
    // If all fields are valid
    setErrorModal({
      show: false,
      message: '',
    });
    return true;
  };

  const updateCustomFieldValue = (
    id: string,
    value: string | AttributeOptionValue[]
  ) => {
    setCustomFields((prevFields) =>
      prevFields.map((field) => (field.id === id ? { ...field, value } : field))
    );
  };

  function cleanObject(obj: any): any {
    if (!_.isPlainObject(obj)) return obj;

    return Object.entries(obj).reduce(
      (acc, [key, value]) => {
        if (_.isPlainObject(value)) {
          const cleanedValue = cleanObject(value);
          if (!_.isEmpty(cleanedValue)) {
            acc[key] = cleanedValue;
          }
        } else if (!_.isNil(value) && value !== '') {
          acc[key] = value;
        }
        return acc;
      },
      {} as Record<string, any>
    );
  }

  const handleCreateCustomer = async (formData: CompleteCustomerFormData) => {
    if (!validateFormData()) {
      console.log('Form submitted successfully:', formData);
      return;
    }

    try {
      const filterCFAData = Array.isArray(formData?.allCfa)
        ? formData.allCfa.filter(
            (item) => item?.divisionCodes && item?.divisionCodes?.length > 0
          )
        : [];
      const customAttributes = customFields?.reduce(
        (acc, item) => {
          const id = item?.id || '';
          const value = item?.value;

          const hasValue =
            value !== null &&
            value !== undefined &&
            (typeof value === 'string' ? value.trim() !== '' : true);

          if (!item?.isRequired && !hasValue) {
            return acc;
          }

          if (item?.fieldType === FieldTypeEnum.MULTI_PICKLIST) {
            const selectedOptions = (value as AttributeOptionValue[])
              ?.filter((option) => option?.isSelected)
              .map((option) => option?.textOptionValue);

            if (item?.isRequired || selectedOptions.length > 0) {
              acc[id] = selectedOptions;
            }
          } else if (item?.fieldType === FieldTypeEnum.NUMBER) {
            const numericValue = Number(value);
            if (item?.isRequired || !isNaN(numericValue)) {
              acc[id] = isNaN(numericValue) ? 0 : numericValue;
            }
          } else {
            acc[id] = (value as string) || '';
          }

          return acc;
        },
        {} as Record<string, string | string[] | number>
      );

      let newCustomer: CreateCustomerRequest = {
        senderWorkspaceId: workspaceId || '',
        phone:
          isOpenDrawer.type === 'new'
            ? appendCountryCode(formData?.mobile)
            : formData.mobile,
        ...(formData?.mobile2 && {
          phone2:
            isOpenDrawer.type === 'new'
              ? appendCountryCode(formData?.mobile2)
              : formData.mobile2,
        }),
        customerDetails: {
          name: formData?.name,
          companyName: formData?.firmName,
          telephone:
            isOpenDrawer.type === 'new'
              ? appendCountryCode(formData?.mobile)
              : formData.mobile,
          email: formData?.email,
          CSTNumber: formData?.cst,
          gstin: formData?.gst,
          customerCode: formData?.code,
          ...(formData?.address1 && {
            physicalAddress: {
              address1: formData.address1 || '',
              address2: formData.address2 || '',
            },
          }),
          ...(isSwitchOn && {
            shippingAddress: {
              shippingAddress1:
                formData.address1 || formData?.shippingCity || '',
              shippingAddress2: formData.address2 || '',
              city: formData?.shippingCity || '',
              state: formData?.stateCode || formData?.state || '',
              countryCode: 'IN',
              pincode: formData?.pin,
            },
          }),

          ...((formData?.shippingAddress1 || formData?.shippingPin) && {
            shippingAddress: {
              shippingAddress1:
                formData?.shippingAddress1 || formData?.shippingCity || '',
              shippingAddress2: formData?.shippingAddress2 || '',
              city: formData?.shippingCity || '',
              state: formData?.shippingStateCode || formData?.state || '',
              countryCode: formData?.shippingCountry || '',
              pincode: formData?.shippingPin || '',
            },
          }),
          postalCode: formData?.pin,
          ...(formData?.language
            ? { languageCode: formData.language === 'English' ? 'en' : 'hi' }
            : {}),
          stateCode: formData?.stateCode,
          countryCode: 'IN',
          cityName: formData?.city,
          grossCreditLimit: formData?.creditLimit
            ? Number(formData.creditLimit)
            : undefined,
          creditLimitPeriod: formData?.creditLimitPeriod
            ? Number(formData.creditLimitPeriod)
            : undefined,
        },
        priceListCode: formData?.priceList?.code || undefined,
        priceListCriteria: formData?.priceList?.criteria || undefined,
        ...(filterCFAData &&
          filterCFAData.length > 0 && { cfa: filterCFAData }),
        customAttributes: customAttributes,
      };

      newCustomer = cleanObject(newCustomer);

      if (isOpenDrawer?.type === 'edit') {
        const inviteId = formData?.invited || customerDetailsResponse?.id || '';
        await updateCustomerAPI({
          workspaceId: workspaceId,
          inviteId,
          body: {
            ...newCustomer,
            inviteId,
            ...(customerDetailsResponse?.isArchive ? { isArchive: false } : {}),
          },
        })
          .unwrap()
          .then((res) => {
            console.log('res edit customer :');
            dispatch(
              showToast({
                message: 'Customer details updated!',
                type: ErrorVariants.SUCCESS,
                canDisplay: true,
                responseStatus: 'Success',
              })
            );
            if (isTourActive) {
              const checklistItemId = tourDataFromFirebase?.find(
                (tour) => tour.order === activeChecklistItemIndex
              )?.id;
              checklistItemId && updateTourProgress(checklistItemId);
            } else {
              updateTourItemsThroughNormalFlow(
                isTourActive,
                tourDataFromFirebase,
                2
              );
            }
          })
          .catch((err) => {
            console.error(
              'Error updating customer : ',
              err,
              ' with inviteId : ',
              formData?.invited || ''
            );
          });
      } else {
        await createNewCustomerAPI(newCustomer)
          .unwrap()
          .then((res) => {
            console.log('res create customer :', res);
            dispatch(
              showToast({
                message: 'Customer created successfully!',
                type: ErrorVariants.SUCCESS,
                canDisplay: true,
                responseStatus: 'Success',
              })
            );
          });
      }
    } catch (e) {
      console.log('error creating / editing customer : ', e);
    }
  };

  useEffect(() => {
    if (updateCustomerResponse?.isSuccess) {
      if (
        updateCustomerResponse?.data?.message ===
        'customer updated successfully'
      ) {
        setFormEdited?.(true);
        if (isTourActive) {
          if (activeTourStepIndex === 4) {
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === activeChecklistItemIndex
            )?.id;
            checklistItemId && updateTourProgress(checklistItemId);
            setIsCustomerDetailsDrawerOpen?.(false);
            dispatch(updateActiveTourTooltipIndex(activeTourStepIndex + 2));
          }
        } else {
          updateTourItemsThroughNormalFlow(false, tourDataFromFirebase, 2);
        }
        onCloseAddCustomerDrawer(true);
        dispatch(
          showToast({
            message: 'Customer edited successfully!',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      } else if (updateCustomerResponse?.data?.message?.message) {
        setErrorModal({
          show: true,
          message: updateCustomerResponse?.data?.message.message,
        });
      }
    }
    if (updateCustomerResponse?.isError) {
      setErrorModal({
        show: true,
        message: updateCustomerResponse?.data?.message,
      });
    }
  }, [updateCustomerResponse]);

  useEffect(() => {
    if (updateGroupMembersAPIResponse?.isSuccess) {
      dispatch(
        showToast({
          message: 'Customer added to group successfully!',
        })
      );
      getChannelDetails(currentChannelId);
    }
  }, [updateGroupMembersAPIResponse]);

  useEffect(() => {
    if (createNewCustomerAPIResponse?.isSuccess) {
      onCloseAddCustomerDrawer(true);
      dispatch(
        showToast({
          message: 'Customer created successfully!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );

      if (nonPlatformCustomerData?.id) {
        updateGroupMembersAPI({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            channelId: currentChannelId,
            workspaceId: workspaceId,
            groupMembers: {
              updateMembers: [
                {
                  customerId:
                    createNewCustomerAPIResponse?.data?.data?.inviteId,
                  id: nonPlatformCustomerData?.id,
                },
              ],
            },
          },
        });
      }

      dispatch(
        updateNonPlatformCustomerData({
          id: '',
          displayName: '',
          phoneNumber: '',
        })
      );
      setFormEdited?.(false);
      if (isTourActive) {
        if (activeTourStepIndex === 9) {
          const checklistItemId = tourDataFromFirebase?.find(
            (tour) => tour.order === activeChecklistItemIndex
          )?.id;
          console.log(
            'checklistItemId : from add customer : ',
            checklistItemId
          );
          checklistItemId && updateTourProgress(checklistItemId);
          dispatch(updateActiveTourTooltipIndex(activeTourStepIndex + 1));
          dispatch(updateShowChecklistCompletionModal(1));
        }
      } else {
        updateTourItemsThroughNormalFlow(false, tourDataFromFirebase, 3);
      }
    }
    if (
      createNewCustomerAPIResponse?.isError &&
      createNewCustomerAPIResponse?.error
    ) {
      setErrorModal({
        show: true,
        message: (createNewCustomerAPIResponse?.error as any)?.data?.message,
      });
    }
  }, [createNewCustomerAPIResponse]);

  const onCloseAddCustomerDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      getCustomers();
    }
  };

  useEffect(() => {
    if (customerDetailsResponse && isOpenDrawer.type === 'edit') {
      const details: CustomerSearchResponse = customerDetailsResponse;

      const divisions: { label: string; value: string }[] = [];
      customerDetailsResponse?.cfa?.forEach((cfa) => {
        cfa?.divisions?.forEach((div) => {
          if (
            !divisions?.find((existingDiv) => existingDiv?.value === div?.code)
          ) {
            divisions?.push({
              label: div?.name,
              value: div?.code,
            });
          }
        });
      });

      setFormData({
        ...formData,
        inviteId: details?.id,
        name: details?.name || '',
        code: details?.distributorCode || '',
        mobile: details?.invite?.phone || '',
        mobile2: details?.invite?.phone2 || '',
        email: details?.email || '',
        pin: details?.postalCode || '',
        city: details?.cityName || '',
        gst: details?.gstin || '',
        cst: details?.CSTNumber || '',
        firmName: details?.companyName || '',
        address1: details?.physicalAddress?.address1 || '',
        address2: details?.physicalAddress?.address2 || '',
        priceList: {
          code: details?.priceLists?.[0]?.id ?? '',
          name: details?.priceLists?.[0]?.name ?? '',
          criteria: details?.priceLists?.[0]?.criteria ?? '',
        },
        priceListDisable: details?.priceLists?.[0]?.id ? true : false,
        country: 'IN',
        state: details?.stateDetails?.name || '',
        shippingAddress1: details?.shippingAddress?.shippingAddress1 || '',
        shippingAddress2: details?.shippingAddress?.shippingAddress2 || '',
        shippingPin: details?.shippingAddress?.pincode || '',
        shippingCity: details?.shippingAddress?.city || '',
        shippingCountry: 'IN',
        creditLimit: details?.grossCreditLimit?.toString() || '',
        creditLimitPeriod: details?.creditLimitPeriod?.toString() || '',
        allCfa: transformData(details?.cfa) || [],
        cfas: details?.cfa || [],
        language: details?.languageCode === 'en' ? 'English' : 'Hindi',
        // Ensure missing required fields are provided
        segments: details?.segments || [],
        routes: details?.routes || [],
        teamMember: details?.teamMember || null,
        invited: details?.inviteId,
        customAttributes: details?.attributeValues,
      });
      const attributeValues = details.attributeValues || {};
      const fields = customFields.map((item) => {
        const attribute = attributeValues[item?.displayName || ''];
        let value;
        switch (item?.fieldType) {
          case FieldTypeEnum.TEXT:
          case FieldTypeEnum.NUMBER:
          case FieldTypeEnum.DATE:
          case FieldTypeEnum.PICKLIST:
            value =
              typeof attribute === 'string' || typeof attribute === 'number'
                ? attribute
                : '';
            break;
          case FieldTypeEnum.LIST:
            value = Array.isArray(attribute) ? attribute : [];
            break;
          case FieldTypeEnum.MULTI_PICKLIST:
            value =
              item?.attributeOptions?.map((option) => ({
                optionId: option?.optionId || '',
                textOptionValue: option?.textOptionValue || '',
                isSelected: Array.isArray(attribute)
                  ? attribute.includes(option?.textOptionValue)
                  : false,
              })) || [];
            break;
          default:
            value = '';
            break;
        }
        return {
          ...item,
          value: value,
        };
      });
      setCustomFields(fields);
    }
  }, [customerDetailsResponse, getCustomerDetailsIsLoading, isOpenDrawer]);

  useEffect(() => {
    if (isOpenDrawer.open) {
      fetchCustomerAttributesReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [isOpenDrawer]);

  useEffect(() => {
    if (
      fetchCustomerAttributesRes?.isSuccess &&
      fetchCustomerAttributesRes?.data
    ) {
      const data = fetchCustomerAttributesRes?.data;
      const attributes = data?.map((item) => {
        return {
          id: item?.id || '',
          displayName: item?.displayName || '',
          description: item?.description || '',
          fieldType: item?.dataType || '',
          isRequired: item?.isRequired || false,
          min: item?.validationRules?.min || 0,
          max: item?.validationRules?.max || 0,
          minLength: item?.validationRules?.minLength || 0,
          maxLength: item?.validationRules?.maxLength || 0,
          minDate: item?.validationRules?.minDate || '',
          maxDate: item?.validationRules?.maxDate || '',
          pattern: item?.validationRules?.pattern || '',
          attributeOptions:
            item?.attributeOptions?.map((option) => ({
              optionId: option?.id || '',
              textOptionValue: option?.textOptionValue || '',
              isSelected: false, // or 'false' if required
            })) || [],
          value:
            item?.dataType === FieldTypeEnum.MULTI_PICKLIST
              ? item?.attributeOptions?.map((option) => ({
                  optionId: option?.id || '',
                  textOptionValue: option?.textOptionValue || '',
                  isSelected: false,
                })) || []
              : '',
          timeFormat: item?.validationRules?.timeFormat as TimeFormatEnum,
        };
      });
      setCustomFields(attributes);
    }
  }, [fetchCustomerAttributesRes]);

  return (
    <Drawer
      open={isOpenDrawer?.open}
      onClose={() => onCloseAddCustomerDrawer(false)}
      transitionDuration={0}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
          zIndex: 999999,
          backgroundColor: 'none',
        },
      }}
    >
      {getCustomerDetailsIsLoading ? (
        <div className="customer-add-drawer-spinner">
          <TailSpin height={26} width={26} color={'#0000FF'} />
        </div>
      ) : customerDetailsError ? (
        <div className="customer-details-error-message">
          Something went wrong. Please try again later.
        </div>
      ) : (
        <>
          <CustomerForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={(formData) => {
              handleCreateCustomer(formData);
            }}
            isLoading={
              updateCustomerResponse.isLoading ||
              createNewCustomerAPIResponse.isLoading
            }
            onCancel={() => {
              onCloseAddCustomerDrawer(false);
              dispatch(updateActiveTourTooltipIndex(activeTourStepIndex + 1));
              isOpenDrawer?.type === 'edit' &&
                !editOpenedFromList &&
                setIsOpenDeatilsDrawer(true);
            }}
            isLoadingCustomer={getCustomerDetailsIsLoading}
            isEdit={isOpenDrawer?.type === 'edit'}
            isSwitchOn={isSwitchOn}
            setIsSwitchOn={setIsSwitchOn}
            customFields={customFields}
            updateCustomFieldValue={updateCustomFieldValue}
            openCustomFieldsDrawer={openCustomFieldsDrawer ?? (() => {})}
          />
          <WarningModal
            open={errorModal.show}
            onClose={() =>
              setErrorModal({
                show: false,
                message: '',
              })
            }
            heading={
              customerDetailsResponse
                ? 'Customer Update Failed!'
                : 'Customer Creation Failed!'
            }
            content={errorModal.message}
            cancelButton={{
              text: 'Discard',
              onPress: () => {
                setErrorModal({
                  show: false,
                  message: '',
                });
                onCloseAddCustomerDrawer(false);
              },
            }}
            primaryButton={{
              text: 'Continue Editing',
              onPress: () =>
                setErrorModal({
                  show: false,
                  message: '',
                }),
            }}
          />
        </>
      )}
    </Drawer>
  );
};
