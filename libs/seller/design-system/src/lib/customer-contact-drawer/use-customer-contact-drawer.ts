import {
  CustomerContactDetailsProps,
  dispatch,
  useAppSelector,
  getActiveCustomerContactDetails,
  useLazyFindCustomerContactQuery,
  getWorkspaceId,
  useLazyGetCustomerListSearchQuery,
  useCreateCustomerContactMutation,
  addCustomerContacts,
  editCustomerContacts,
  triggerCustomerSave,
  useCustomerAsContactMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { useState, useCallback, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { getPhoneMaxLength } from '@zonofi/common';
import { isEmpty } from 'lodash';
import { triggerToastMessage } from '../trigger-toast-msg/triggr-toast-msg';

interface UseCustomerContactDrawerProps {
  onClose: () => void;
  open: {
    isOpen: boolean;
    status: string;
  };
  module: string;
}

interface CustomersOptions {
  id: string;
  companyName: string;
  mobile: string;
  title: string;
}

interface ValidationResult {
  error: boolean;
  message: string;
}

interface InputField {
  label: string;
  required: boolean;
  value: string;
  error: boolean;
  message: string;
  helperText: string;
  inputVariant: 'default' | 'phone';
  inputType: 'string' | 'number';
}

interface CommunicationTag {
  text: string;
  icon: string;
  status: boolean;
  para: string;
}

// Initial state kept outside the hook to avoid re-creating on every render
const INPUT_FIELDS_INITIAL_STATE: InputField[] = [
  {
    label: 'Display Name',
    required: true,
    value: '',
    error: false,
    message: 'Display Name is required',
    helperText: 'Shown across lists, invoices, and WhatsApp.',
    inputVariant: 'default',
    inputType: 'string',
  },
  {
    label: 'Profile Name',
    required: true,
    value: '',
    error: false,
    message: 'Profile Name is required',
    helperText: 'Internal label for search and tagging.',
    inputVariant: 'default',
    inputType: 'string',
  },
  {
    label: 'Mobile Number',
    required: true,
    value: '',
    error: false,
    message: 'Mobile Number is required',
    helperText: '',
    inputVariant: 'phone',
    inputType: 'number',
  },
  {
    label: 'Email ID',
    required: false,
    value: '',
    error: false,
    message: 'Email is required',
    helperText: '',
    inputVariant: 'default',
    inputType: 'string',
  },
];

const COMMUNICATION_TAGS_INITIAL_STATE: CommunicationTag[] = [
  {
    text: 'Order',
    icon: SHARED_SVGS?.Order,
    status: false,
    para: 'If enabled, the contact will receive order messages (confirmation, status, delivery updates).',
  },
  {
    text: 'Campaign',
    icon: SHARED_SVGS?.CampaignNewIcon,
    status: false,
    para: 'If enabled, the contact will receive catalogue messages (products, prices, offers, new stock).',
  },
  {
    text: 'Finance',
    icon: SHARED_SVGS?.FinanaceNewIcon,
    status: false,
    para: 'If enabled, the contact will receive finance messages (invoices, payment links, receipts, dues reminders).',
  },
];

export const useCustomerContactDrawer = ({
  onClose,
  open,
  module,
}: UseCustomerContactDrawerProps) => {
  const activecustomerContactDetails = useAppSelector(
    getActiveCustomerContactDetails
  );

  const [activeId, setActiveId] = useState<string>('');
  const [customerSelection, setCustomerSelection] = useState<{
    id: string;
    name: string;
  }>({
    id: '',
    name: '',
  });
  const digitMaxCount = getPhoneMaxLength();
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
  const [customerAsContactReq, customerAsContactResponse] =
    useCustomerAsContactMutation();

  const [addCustomerContact, addCustomerContactResponse] =
    useCreateCustomerContactMutation();
  //findCustomerContactResponse  calling twice so using ref handle it
  const hasProcessedResponse = useRef(false);

  const [searchText, setSearchText] = useState<string>('');
  const [inputFields, setInputFields] = useState<InputField[]>(
    INPUT_FIELDS_INITIAL_STATE
  );
  const [communicationTags, setCommunicationTags] = useState<
    CommunicationTag[]
  >(COMMUNICATION_TAGS_INITIAL_STATE);

  const [findCustomerContact, findCustomerContactResponse] =
    useLazyFindCustomerContactQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const [options, setOptions] = useState<CustomersOptions[]>([]);

  useEffect(() => {
    //if drawer is add new contact
    if (open?.status === 'new') {
      setInputFields(INPUT_FIELDS_INITIAL_STATE);
      setCommunicationTags(COMMUNICATION_TAGS_INITIAL_STATE);
      setActiveId('');
      return;
    }

    //else drawer from edit contact

    // ✅ Update input fields
    const updatedInputFields: InputField[] = INPUT_FIELDS_INITIAL_STATE.map(
      (field) => {
        switch (field.label) {
          case 'Display Name':
            return {
              ...field,
              value: activecustomerContactDetails.displayName || '',
              error: false,
            };
          case 'Profile Name':
            return {
              ...field,
              value: activecustomerContactDetails.profileName || '',
              error: false,
            };
          case 'Mobile Number':
            return {
              ...field,
              value: activecustomerContactDetails.mobile || '',
              error: false,
            };
          case 'Email ID':
            return {
              ...field,
              value: activecustomerContactDetails.email || '',
              error: false,
            };
          default:
            return field;
        }
      }
    );

    setInputFields(updatedInputFields);
    setActiveId(activecustomerContactDetails?.id ?? '');

    // ✅ Update communication tags
    const updatedCommunicationTags: CommunicationTag[] =
      COMMUNICATION_TAGS_INITIAL_STATE.map((tag) => ({
        ...tag,
        status: activecustomerContactDetails.communicationPreferences
          ? activecustomerContactDetails.communicationPreferences.includes(
              tag.text
            )
          : false,
      }));
    setCommunicationTags(updatedCommunicationTags);
  }, [open, activecustomerContactDetails]);

  //Thread add contact (search for customers invite - useEffect)
  useEffect(() => {
    const handler = setTimeout(() => {
      const payloadObj = {
        workspaceId: workspaceId,
        includeCustomerGroupAssignments: 1,
        includeWorkspaceMembers: 1,
        searchKey: searchText,
        includeTeamCustomersMapping: true,
      };

      fetchCustomerSearchList(payloadObj);
    }, 500); // debounce delay (ms)

    return () => {
      clearTimeout(handler);
    };
  }, [searchText, fetchCustomerSearchList, workspaceId]);

  useEffect(() => {
    hasProcessedResponse.current = false;
  }, [open.isOpen]);

  //Thread customer search useEffect
  useEffect(() => {
    if (customerSearchListRes?.isSuccess) {
      const customersList = customerSearchListRes?.data?.customers?.map(
        (each) => {
          return {
            id: each?.id ?? '',
            companyName: each?.companyName ?? '',
            mobile: each?.mobile ?? '',
            title: each?.name ?? '',
          };
        }
      );
      setOptions(customersList ?? []);
    }
  }, [customerSearchListRes]);

  useEffect(() => {
    if (addCustomerContactResponse?.isSuccess) {
      triggerToastMessage({
        message: `Added Successfully`,
        type: 'success',
      });

      onClose();
    } else if (addCustomerContactResponse?.isError) {
      triggerToastMessage({
        message:
          // @ts-expect-error: API error shape is not strictly typed here
          addCustomerContactResponse?.error?.data?.message ||
          'Failed to add contact',
        type: 'error',
      });
    }
  }, [addCustomerContactResponse]);
  const handleSuccess = async () => {
    if (hasProcessedResponse.current) return;
    hasProcessedResponse.current = true;
    const communicationPreferences = communicationTags
      .filter((tag) => tag?.status)
      .map((tag) => tag?.text);

    const customerContact: CustomerContactDetailsProps = {
      id: activeId ? activeId : uuidv4(),
      displayName: inputFields[0]?.value ?? '',
      profileName: inputFields[1]?.value ?? '',
      mobile: inputFields[2]?.value ?? '',
      email: inputFields[3]?.value ?? '',
      communicationPreferences,
      isPlatForm: false,
      ...(open?.status === 'new' ? { new: true } : {}),
    };
    if (module !== 'comms') {
      // For Customer drawer and Grow
      if (open?.status !== 'new' && !isEmpty(customerContact?.displayName)) {
        await dispatch(editCustomerContacts(customerContact));
        toast.success('Updated Successfully');
        if (module === 'customerDetails') {
          await dispatch(triggerCustomerSave());
        }
        onClose();
      } else if (!isEmpty(customerContact?.displayName)) {
        // update the new customer to rtk store
        await dispatch(addCustomerContacts(customerContact));

        // directly calling onSave fn from useGrowCustomer-details-screen.ts
        if (module === 'grow' || module === 'customerDetails') {
          console.log('triggerCustomerSave');
          await dispatch(triggerCustomerSave());
        }

        toast.success('Added Successfully');
        onClose();
      }
    } else {
      // For Comms
      addCustomerContact({
        body: {
          mobile: customerContact?.mobile ?? '',
          workspaceId: workspaceId,
          ...(customerContact?.email ? { email: customerContact?.email } : {}),
          displayName: customerContact?.displayName ?? '',
          profileName: customerContact?.profileName ?? '',
          communicationPreferences: communicationPreferences,
          inviteId: customerSelection?.id ?? '',
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  };

  const validationRules: Record<
    string,
    (value: string, isEdit: boolean) => ValidationResult
  > = {
    'Mobile Number': (val, isEdit) => {
      if (!val) {
        return { error: true, message: 'Mobile Number is required' };
      }
      return {
        error: val.length < digitMaxCount,
        message: 'Invalid Phone Number',
      };
    },

    'Email ID': (val, isEdit) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return {
        error: val.length > 0 && !emailRegex.test(val),
        message: 'Invalid Email',
      };
    },
  };

  // ✅ Update input field value
  const handleChange = useCallback(
    (index: number, newValue: string) => {
      setInputFields((prev) =>
        prev?.map((field, i) => {
          if (i !== index) return field;

          // Apply validation rule if exists
          if (
            validationRules[field.label] &&
            (field.label === 'Mobile Number' || field.label === 'Email ID')
          ) {
            const isEdit = open?.status !== 'new';
            const validationResult = validationRules[field.label](
              newValue,
              isEdit
            );

            return {
              ...field,
              value: newValue,
              error: validationResult.error,
              message: validationResult.message || field.message,
            };
          }

          return {
            ...field,
            value: newValue,
            error: false,
          };
        })
      );
    },
    [open?.status]
  );

  // ✅ Toggle communication tag status
  const toggleCommunicationTag = useCallback((index: number) => {
    setCommunicationTags((prev) =>
      prev.map((tag, i) =>
        i === index ? { ...tag, status: !tag.status } : tag
      )
    );
  }, []);

  const addContactFn = async () => {
    let hasError = false;
    const updatedFields = inputFields?.map((field) => {
      if (field?.required && !field?.value?.trim()) {
        hasError = true;
        return {
          ...field,
          error: true, // ✅ set error
        };
      }
      return field;
    });

    setInputFields((prev) => [...updatedFields]);
    // ❌ stop dispatch if validation fails
    if (hasError) return;
    if (module === 'CustomerasContact') {
      console.log('module contact trigger');
      try {
        customerAsContactReq({
          body: {
            targetCustomerInviteId: activecustomerContactDetails?.customerId,
            sourceCustomerInviteId: activecustomerContactDetails?.id,
            communicationPreferences:
              activecustomerContactDetails?.communicationPreferences,
            isActive: true,
            profileName: activecustomerContactDetails?.profileName,
            ...(activecustomerContactDetails?.email
              ? { email: activecustomerContactDetails?.email }
              : {}),
          },
          params: {
            sellerWorkspaceId: workspaceId,
          },
        });
        triggerToastMessage({
          message: `${activecustomerContactDetails?.profileName} added as contact`,
          type: 'success',
        });
        onClose();
      } catch {
        triggerToastMessage({
          message: `${activecustomerContactDetails?.profileName}Failed to added as contact`,
          type: 'error',
        });
      }
    } else {
      try {
        await findCustomerContact({
          params: {
            phone: `${updatedFields[2]?.value ?? ''}`,
            workspaceId: workspaceId,
            sellerWorkspaceId: workspaceId,
            ...(activeId && !activecustomerContactDetails?.new
              ? { contactId: activeId }
              : {}),
          },
        }).unwrap();
        handleSuccess();
      } catch (error: any) {
        hasProcessedResponse.current = false;
        toast.error(error?.data?.message || 'Failed to add as contact');
      }
    }
  };

  return {
    inputFields,
    communicationTags,
    handleChange,
    toggleCommunicationTag,
    addContactFn,
    customerSelection,
    setCustomerSelection,
    options,
    setSearchText,
    searchText,
    activecustomerContactDetails,
  };
};
