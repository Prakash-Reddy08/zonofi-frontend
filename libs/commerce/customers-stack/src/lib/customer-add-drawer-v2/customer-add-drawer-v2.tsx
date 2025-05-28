import React, { useEffect, useState } from 'react';
import {
  isOpenDrawerProps,
  Customer,
  CustomerSearchResponse,
  useGetCategoriesMutation,
  useAssignCategoryToProductMutation,
  dispatch,
  showToast,
  ErrorVariants,
  getWorkspaceId,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  CreateCustomerRequest,
  useLazySearchCustomerQuery,
  useAddCustomersMutation,
  useCreateNewCustomerMutation,
  OrderImportSourceEnum,
  useLazyFetchAllAttributesQuery,
  TimeFormatEnum,
  updateActiveTourTooltipIndex,
  getActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
  getActiveChecklistItemIndex,
  getTourDataFromFirbase,
  useOrgsUpdateCustomersMutation,
  getIsTourActive,
} from '@zonofi/seller-rtk-store';
import { TailSpin } from 'react-loader-spinner';
import { Drawer } from '@mui/material';
import { CustomerForm } from './components/CustomerForm/CustomerForm';
import dayjs from 'dayjs';
import {
  AttributeOptionValue,
  CompleteCustomerFormData,
  CustomerAttribute,
} from './types';
import { number } from 'prop-types';
import _ from 'lodash';
import { WarningModal } from '@zonofi/shared';
import { FieldTypeEnum } from './components/OtherDetails/custom-fields-tab/common/interface';
import { updateTourProgress } from '@zonofi/seller-tour-stack';

interface CustomerAddDrawerV2Props {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => void;
  getCustomers: () => void;
  customerDetailsResponse: CustomerSearchResponse;
  getCustomerDetailsIsLoading: boolean;
  customerDetailsDivisionSummary: CustomerSearchResponse | undefined;
  selectedId: number;
  setIsOpenDeatilsDrawer: (val: boolean) => void;
  editOpenedFromList: boolean;
  setFormEdited?: any;
  customerDetailsError?: any;
  eachCustomerCode?: string;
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
  selectedId,
  setIsOpenDeatilsDrawer,
  editOpenedFromList,
  setFormEdited,
  customerDetailsError,
  eachCustomerCode,
  setIsCustomerDetailsDrawerOpen,
  openCustomFieldsDrawer,
}) => {
  // RTK Queries
  const [createCustomersAPI, createCustomersAPIResponse] =
    useAddCustomersMutation();
  const [createNewCustomerAPI, createNewCustomerAPIResponse] =
    useCreateNewCustomerMutation();
  const [assignCategoriesToProduct] = useAssignCategoryToProductMutation();
  const [listCategoriesAPI] = useGetCategoriesMutation();
  const [fetchCustomerAttributesReq, fetchCustomerAttributesRes] =
    useLazyFetchAllAttributesQuery();
  const [isSwitchOn, setIsSwitchOn] = useState(true);
  const [updateCustomerAPI, updateCustomerResponse] =
    useOrgsUpdateCustomersMutation();

  // Selectors
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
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

  const transformData = (cfaList) => {
    const hashCode = (str: string) => {
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0;
      }
      return hash;
    };

    const result = {};

    cfaList.forEach((cfa) => {
      const key = hashCode(cfa.id); // Convert UUID to a numeric key
      const divisions = cfa.divisions.map((division) => ({
        name: division.name,
        code: division.code,
      }));

      result[key] = divisions;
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

    // if (!formData.email.trim()) {
    //   setErrorModal({
    //     show: true,
    //     message: 'Email is required.',
    //   });
    //   return false;
    // }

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

  const handleCreateCustomer = async (formData: CompleteCustomerFormData) => {
    if (!validateFormData()) {
      console.log('Form submitted successfully:', formData);
      return;
    }
    function cleanObject(obj: any): any {
      if (!_.isPlainObject(obj)) return obj;

      return Object.entries(obj).reduce((acc, [key, value]) => {
        if (_.isPlainObject(value)) {
          const cleanedValue = cleanObject(value);
          if (!_.isEmpty(cleanedValue)) {
            acc[key] = cleanedValue;
          }
        } else if (!_.isNil(value) && value !== '') {
          acc[key] = value;
        }
        return acc;
      }, {} as Record<string, any>);
    }

    try {
      const filterCFAData = Array.isArray(formData?.allCfa)
        ? formData.allCfa.filter(
            (item) => item?.divisionCodes && item?.divisionCodes?.length > 0
          )
        : [];
      const customAttributes = customFields?.reduce((acc, item) => {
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
      }, {} as Record<string, string | string[] | number>);

      let newCustomer: CreateCustomerRequest = {
        senderWorkspaceId: workspaceId || '',
        phone: '091' + formData?.mobile,
        phone2: formData?.mobile2 ? '091' + formData?.mobile2 : undefined,
        customerDetails: {
          name: formData?.name,
          companyName: formData?.firmName,
          telephone: '091' + formData?.mobile,
          email: formData?.email,
          CSTNumber: formData?.cst,
          gstin: formData?.gst,
          // ...(formData?.dlNumber
          //   ? { dlNumber: formData?.dlNumber }
          //   : {}),
          // ...(formData?.dlExpiry
          //   ? {
          //       dlExpiry: dayjs(formData.dlExpiry, 'DD/MM/YYYY').format(
          //         'YYYY-MM-DD'
          //       ),
          //     }
          //   : {}),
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

      if (customerDetails?.id !== '') {
        newCustomer = {
          ...newCustomer,
          inviteId: formData?.invited || customerId.toString() || '',
          customerDetails: {
            ...newCustomer?.customerDetails,
            id: customerDetails?.id,
            inviteId: customerDetails?.inviteId,
            importSource: OrderImportSourceEnum.MANUAL,
          },
        };
      }
      newCustomer = cleanObject(newCustomer);

      // createCustomerAPI({
      //   workspaceId: workspaceId,
      //   body: newCustomer,
      // });

      if (isOpenDrawer?.type === 'edit') {
        // const payload = {
        //   sellerWorkspaceId: workspaceId,
        //   customers: [newCustomer],
        // };

        await updateCustomerAPI({
          workspaceId: workspaceId,
          inviteId: formData?.invited || customerId.toString() || '',
          body: newCustomer,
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
            isTourActive &&
              (() => {
                const checklistItemId = tourDataFromFirebase?.find(
                  (tour) => tour.order === activeChecklistItemIndex
                )?.id;
                checklistItemId && updateTourProgress(checklistItemId);
              })();
          })
          .catch((err) => {
            console.error(
              'Error updating customer : ',
              err,
              ' with inviteId : ',
              formData?.invited || customerId.toString() || ''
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

    // const isCFAError = formData.division && formData.cfas?.length === 0;
    // // Return early if there's a CFA error
    // if (isCFAError) {
    //   dispatch(
    //     showToast({
    //       message: 'Please select at least one CFA when division is selected',
    //       type: ErrorVariants.DANGER,
    //       canDisplay: true,
    //       responseStatus: 'Error',
    //     })
    //   );
    //   return;
    // }
    // try {
    //   // Create product variant with all fields
    //   const customerVariant = {
    //     name: formData?.name,
    //     firmName: formData?.firmName,
    //     mobile: formData?.mobile,
    //     mobile2: formData?.mobile2,
    //     email: formData?.email,
    //     code: formData?.code,
    //     segments: formData?.segments,
    //     routes: formData?.code,
    //     teamMember: formData?.teamMember,
    //     address1: formData?.address1,
    //     address2: formData?.address2,
    //     pin: formData?.pin,
    //     city: formData?.city,
    //     state: formData.state,
    //     country: formData.country,
    //     id: 0,
    //   };
    //   //   const productVariant = {
    //   //     name: formData?.title,
    //   //     sku: formData?.sku,
    //   //     sortOrder: Number(formData?.sortOrder) || 0,
    //   //     shortName: formData?.title,
    //   //     shortDescription: formData?.description,
    //   //     taxCategoryCode: formData?.taxCategory,
    //   //     hsnCode: formData?.hsn,
    //   //     baseUom: formData?.baseUom,
    //   //     packSize: Number(formData?.packSize),
    //   //     minOrderQty: 1, // Default value
    //   //     maxOrderQty: Number(formData?.maxOrderQty),
    //   //     qtyMultiplier: Number(formData?.qtyMultiplier),
    //   //     grossWeight: Number(formData?.grossWeight),
    //   //     netWeight: Number(formData?.netWeight),
    //   //     volume: Number(formData?.volume),
    //   //     warrentyInformation: '', // Add if needed
    //   //     condition: formData?.conditions,
    //   //     facets: [],
    //   //     MRP: Number(formData?.mrp) * 100,
    //   //     PTR: 0, // Add if needed
    //   //     price: Number(formData?.price) * 100,
    //   //     upcCode: formData?.upc,
    //   //     stock: 0, // Add if needed
    //   //     ZINS: false, // Add if needed
    //   //     listPrice: 0,
    //   //     sales: 0, // Add if needed
    //   //     minRemShelfLife: Number(formData?.shelfLife),
    //   //     expiryDate: formData?.expiryDate
    //   //       ? dayjs(formData?.expiryDate).format('YYYY-MM-DD')
    //   //       : '',
    //   //     manufacturingDate: '', // Add if needed
    //   //     bestBeforeOrAfter: formData?.expiryBeforeAfter?.value,
    //   //     bestAfter: formData?.period?.value,
    //   //     quantity: Number(formData?.boxQty),
    //   //     id: undefined,
    //   //   };
    //   // if (isOpenDrawer?.type === 'edit') {
    //   //   customerVariant.id = selectedId;
    //   // }
    //   // const divisionCFACodes = formData.cfas?.map((cfa) => ({
    //   //   divisionCode: formData.division,
    //   //   cfaCode: cfa.cfaCode,
    //   //   isActive: true,
    //   // }));
    //   // // Create main product payload
    //   // const createBody: CreateCustomerRequest = {
    //   //   phone: formData?.mobile,
    //   //   phone2: formData?.mobile2,
    //   //   companyCode: formData.code,
    //   //   isActive: '',
    //   //   cfa: [],
    //   //   location: [],
    //     // parentSku: formData?.sku,
    //     // name: formData?.title,
    //     // productVariants: [productVariant],
    //     // customFields: {},
    //     // productAttributes: [
    //     //   {
    //     //     baseUom: formData?.uom?.value ?? '0',
    //     //     packSize: Number(formData?.packSize),
    //     //   },
    //     // ],
    //     // divisionCFACodes: divisionCFACodes,
    //   };
    //   // Create product
    //   // await createCustomersAPI({
    //   //   workspaceId: selectedPrincipal?.sellerId,
    //   //   //@ts-ignore
    //   //   body: createBody,
    //   // })
    //   //   .unwrap()
    //   //   .then((res) => {
    //   //     console.log(res, 'res');
    //   //   });
    //   // dispatch(
    //   //   showToast({
    //   //     message: 'Customer created successfully!',
    //   //     type: ErrorVariants.SUCCESS,
    //   //     canDisplay: true,
    //   //     responseStatus: 'Success',
    //   //   })
    //   // );
    //   // onCloseAddCustomerDrawer(true);
    // } catch (error: any) {
    //   dispatch(
    //     showToast({
    //       message: error?.data?.message || 'Failed to create Customer',
    //       type: ErrorVariants.DANGER,
    //       canDisplay: true,
    //       responseStatus: 'Error',
    //     })
    //   );
    // }
  };
  useEffect(() => {
    if (updateCustomerResponse?.isSuccess) {
      if (
        updateCustomerResponse?.data?.message ===
        'customer updated successfully'
      ) {
        setFormEdited(true);
        isTourActive &&
          (() => {
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === activeChecklistItemIndex
            )?.id;
            checklistItemId && updateTourProgress(checklistItemId);
          })();
        setIsCustomerDetailsDrawerOpen?.(false);
        dispatch(updateActiveTourTooltipIndex(activeTourStepIndex + 2));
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
      setFormEdited(false);
      if (isTourActive && activeTourStepIndex === 9) {
        const checklistItemId = tourDataFromFirebase?.find(
          (tour) => tour.order === activeChecklistItemIndex
        )?.id;
        console.log('checklistItemId : from add customer : ', checklistItemId);
        checklistItemId && updateTourProgress(checklistItemId);
        dispatch(updateActiveTourTooltipIndex(activeTourStepIndex + 1));
        dispatch(updateShowChecklistCompletionModal(1));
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

  // React.useEffect(() => {
  //   if (createCustomersAPIResponse?.isSuccess) {
  //     if (isOpenDrawer?.type === 'edit') {
  //       setIsOpenDeatilsDrawer(true);
  //       getCustomers();
  //     }
  //   }
  // }, [createCustomersAPIResponse?.isSuccess]);

  const onCloseAddCustomerDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      getCustomers();
    }
  };

  const [getCustomerDetails, customerDetailsRes] = useLazySearchCustomerQuery();
  const customerId = selectedPrincipal?.inviteId;

  React.useEffect(() => {
    if (selectedId) {
      getCustomerDetails({
        workspaceId: workspaceId,
        inviteId: customerId?.toString(),
        includeInactive: true,
        includeCFA: true,
        includeAttributes: true,
        customerCode: eachCustomerCode,
      });
    }
  }, [selectedId, workspaceId, customerId, getCustomers]);

  const customerDetails =
    customerDetailsRes?.data?.customers?.[0]?.customerVariants?.[0] ?? null;

  // Add useEffect to set form data when customerDetails is available
  React.useEffect(() => {
    if (customerDetails && isOpenDrawer?.type === 'edit') {
      setFormData({
        // Basic details
        name: customerDetails.name || '',
        firmName: customerDetails.firmName || '',
        mobile: customerDetails.mobile || '',
        mobile2: customerDetails.mobile2 || '',
        email: customerDetails.email || '',
        code: customerDetails.code || '',
        stateCode: customerDetails?.stateDetails?.code,
        // Segments/Routes
        segments: customerDetails || '',
        routes: customerDetails || '',
        stateName: customerDetails?.stateDetails?.name,
        // Team Member
        teamMember: customerDetails.teamMember || '',

        // Address
        address1: customerDetails.address1 || '',
        address2: customerDetails.address2 || '',
        pin: customerDetails.pin || '',
        city: customerDetails.city || '',
        state: customerDetails.state || '',
        country: customerDetails.country || '',

        // Shipping Address
        shippingAddress1: customerDetails.shippingAddress1 || '',
        shippingAddress2: customerDetails.shippingAddress2 || '',
        shippingPin: customerDetails.shippingPin || '',
        shippingCity: customerDetails.shippingCity || '',
        shippingState: customerDetails.shippingState || '',
        shippingCountry: customerDetails.shippingCountry || 'IN',
        shippingStateCode: customerDetails.shippingAddress1 || '',
        shippingStateName: customerDetails.shippingState || '',

        // Credit settings
        creditLimit: customerDetails.creditLimit || '',
        creditLimitPeriod: customerDetails.creditLimitPeriod || '',

        // License Details
        gst: customerDetails.gst || '',
        cst: customerDetails.cst || '',

        cfas:
          customerDetailsRes?.data?.cfaSummary?.map(
            (cfa: {
              cfaCode: any;
              cfaId: any;
              supplierName: any;
              minOrderQty: any;
            }) => ({
              cfaCode: cfa.cfaCode,
              id: cfa.cfaId,
              supplierName: cfa.supplierName,
              minOrderQty: cfa.minOrderQty,
            })
          ) || [],

        division: customerDetails.division?.[0]?.divisionCode
          ? customerDetails?.division[0]?.divisionCode
          : '',
        language: '',
        customAttributes: customerDetails?.attributeValues || {},
      });
    }
  }, [customerDetailsRes]);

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

      // setStateOptions([
      //   {
      //     value: details?.stateDetails?.stateCode ?? '',
      //     label: details?.stateDetails?.name ?? '',
      //   },
      // ]);
      // setShippingStateOptions([
      //   {
      //     value: details?.shippingAddress?.state ?? '',
      //     label: details?.shippingAddress?.state ?? '',
      //   },
      // ]);
      setFormData({
        ...formData,
        name: details?.name || '',
        code: details?.distributorCode || '',
        mobile: details?.invite?.phone?.substring(3) || '',
        mobile2: details?.invite?.phone2?.substring(3) || '',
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
        language: details?.languageCode === 'en' ? 'English' : 'Hindi',
        // Ensure missing required fields are provided
        segments: details?.segments || [],
        routes: details?.routes || [],
        teamMember: details?.teamMember || null,
        invited: details?.inviteId,
        customAttributes: details?.attributeValues,
      });
    }
  }, [customerDetailsResponse, getCustomerDetailsIsLoading]);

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

  useEffect(() => {
    const attributeValues = formData.customAttributes || {};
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
  }, [formData.customAttributes]);

  useEffect(() => {
    console.log('customfields: ', customFields);
  }, [customFields]);

  return (
    <Drawer
      open={isOpenDrawer?.open}
      onClose={() => onCloseAddCustomerDrawer(false)}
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
      ) : (
        // eslint-disable-next-line react/jsx-no-useless-fragment
        <>
          {customerDetailsError ? (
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
                  createCustomersAPIResponse.isLoading ||
                  createNewCustomerAPIResponse.isLoading
                }
                onCancel={() => {
                  onCloseAddCustomerDrawer(false);
                  dispatch(
                    updateActiveTourTooltipIndex(activeTourStepIndex + 1)
                  );
                  isOpenDrawer?.type === 'edit' &&
                    !editOpenedFromList &&
                    setIsOpenDeatilsDrawer(true);
                }}
                existingCustomer={customerDetailsResponse?.[0]}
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
                  customerDetails?.id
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
                    // setFormEdited(false);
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
        </>
      )}
    </Drawer>
  );
};
