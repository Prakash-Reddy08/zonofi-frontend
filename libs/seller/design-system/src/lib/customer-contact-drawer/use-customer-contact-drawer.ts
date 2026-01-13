import {
  CustomerContactDetailsProps,
  dispatch,
  useAppSelector,
  getActiveCustomerContactDetails,
  useLazyFindCustomerContactQuery,
  getWorkspaceId,
  useLazyGetCustomerListSearchQuery,
  useCreateCustomerContactMutation,
  addCustomersContact,
  editAllCustomerContacts,
  triggerCustomerSave,
  useCustomerAsContactMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { getPhoneMaxLength } from '@zonofi/common';
import { isEmpty } from 'lodash';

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
  inputVariant: string;
  inputType: string;
}

interface CommunicationTag {
  text: string;
  icon: string;
  status: boolean;
  para: string;
}

export const useCustomerContactDrawer = ({
  onClose,
  open,
  module,
}: UseCustomerContactDrawerProps) => {
  const activecustomerContactDetails = useAppSelector(
    getActiveCustomerContactDetails
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const digitMaxCount = getPhoneMaxLength();

  // API hooks
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
  const [customerAsContactReq] = useCustomerAsContactMutation();
  const [addCustomerContact, addCustomerContactResponse] =
    useCreateCustomerContactMutation();
  const [findCustomerContact] = useLazyFindCustomerContactQuery();

  // State
  const [activeId, setActiveId] = useState<string>('');
  const [customerSelection, setCustomerSelection] = useState({
    id: '',
    name: '',
  });
  const [searchText, setSearchText] = useState<string>('');
  const [options, setOptions] = useState<CustomersOptions[]>([]);

  const hasProcessedResponse = useRef(false);

  // Memoized initial states
  const initialInputFields = useMemo<InputField[]>(
    () => [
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
    ],
    []
  );

  const initialCommunicationTags = useMemo<CommunicationTag[]>(
    () => [
      {
        text: 'Order',
        icon: SHARED_SVGS?.Order,
        status: false,
        para: 'If enabled, the contact will receive order messages (confirmation, status, delivery updates).',
      },
      {
        text: 'Campaign',
        icon: SHARED_SVGS?.Order,
        status: false,
        para: 'If enabled, the contact will receive catalogue messages (products, prices, offers, new stock).',
      },
      {
        text: 'Finance',
        icon: SHARED_SVGS?.Order,
        status: false,
        para: 'If enabled, the contact will receive finance messages (invoices, payment links, receipts, dues reminders).',
      },
    ],
    []
  );

  const [inputFields, setInputFields] =
    useState<InputField[]>(initialInputFields);
  const [communicationTags, setCommunicationTags] = useState<
    CommunicationTag[]
  >(initialCommunicationTags);

  // Validation rules
  const validationRules = useMemo<
    Record<string, (value: string) => ValidationResult>
  >(
    () => ({
      'Mobile Number': (val) => {
        if (!val) return { error: true, message: 'Mobile Number is required' };
        return {
          error: val.length < digitMaxCount,
          message: 'Invalid Phone Number',
        };
      },
      'Email ID': (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return {
          error: val.length > 0 && !emailRegex.test(val),
          message: 'Invalid Email',
        };
      },
    }),
    [digitMaxCount]
  );

  // Initialize/reset form based on drawer status
  useEffect(() => {
    if (open?.status === 'new') {
      setInputFields(initialInputFields);
      setCommunicationTags(initialCommunicationTags);
      setActiveId('');
      return;
    }

    // Map active contact details to input fields
    const fieldValueMap: Record<string, string> = {
      'Display Name': activecustomerContactDetails.displayName || '',
      'Profile Name': activecustomerContactDetails.profileName || '',
      'Mobile Number': activecustomerContactDetails.mobile || '',
      'Email ID': activecustomerContactDetails.email || '',
    };

    setInputFields(
      initialInputFields.map((field) => ({
        ...field,
        value: fieldValueMap[field.label] || '',
        error: false,
      }))
    );

    setActiveId(activecustomerContactDetails?.id ?? '');

    // Update communication tags
    const preferences =
      activecustomerContactDetails.communicationPreferences || [];
    setCommunicationTags(
      initialCommunicationTags.map((tag) => ({
        ...tag,
        status: preferences.includes(tag.text),
      }))
    );
  }, [
    open,
    activecustomerContactDetails,
    initialInputFields,
    initialCommunicationTags,
  ]);

  // Debounced customer search
  useEffect(() => {
    const handler = setTimeout(() => {
      if (!searchText.trim()) return;

      fetchCustomerSearchList({
        workspaceId,
        includeCustomerGroupAssignments: 1,
        includeWorkspaceMembers: 1,
        searchKey: searchText,
        includeTeamCustomersMapping: true,
      });
    }, 500);

    return () => clearTimeout(handler);
  }, [searchText, workspaceId, fetchCustomerSearchList]);

  // Reset processed flag when drawer opens
  useEffect(() => {
    hasProcessedResponse.current = false;
  }, [open.isOpen]);

  // Handle customer search results
  useEffect(() => {
    if (customerSearchListRes?.isSuccess) {
      const customersList =
        customerSearchListRes.data?.customers?.map((each) => ({
          id: each?.id ?? '',
          companyName: each?.companyName ?? '',
          mobile: each?.mobile ?? '',
          title: each?.name ?? '',
        })) ?? [];

      setOptions(customersList);
    }
  }, [customerSearchListRes]);

  // Handle add contact response
  useEffect(() => {
    if (addCustomerContactResponse?.isSuccess) {
      toast.success('Added Successfully');
      onClose();
    } else if (addCustomerContactResponse?.isError) {
      toast.error('Failed to add as contact');
    }
  }, [addCustomerContactResponse, onClose]);

  // Handle form submission success
  const handleSuccess = useCallback(async () => {
    if (hasProcessedResponse.current) return;
    hasProcessedResponse.current = true;

    const communicationPreferences = communicationTags
      .filter((tag) => tag.status)
      .map((tag) => tag.text);

    const customerContact: CustomerContactDetailsProps = {
      id: activeId || uuidv4(),
      displayName: inputFields[0]?.value ?? '',
      profileName: inputFields[1]?.value ?? '',
      mobile: inputFields[2]?.value ?? '',
      email: inputFields[3]?.value ?? '',
      communicationPreferences,
      isPlatForm: false,
      ...(open?.status === 'new' && { new: true }),
    };

    if (module !== 'comms') {
      // For Customer drawer and Grow
      if (open?.status !== 'new' && !isEmpty(customerContact.displayName)) {
        await dispatch(editAllCustomerContacts(customerContact));
        toast.success('Updated Successfully');

        if (module === 'customerDetails') {
          await dispatch(triggerCustomerSave());
        }
        onClose();
      } else if (!isEmpty(customerContact.displayName)) {
        await dispatch(addCustomersContact(customerContact));

        if (module === 'grow' || module === 'customerDetails') {
          await dispatch(triggerCustomerSave());
        }

        toast.success('Added Successfully');
        onClose();
      }
    } else {
      // For Comms
      addCustomerContact({
        body: {
          mobile: customerContact.mobile,
          workspaceId,
          ...(customerContact.email && { email: customerContact.email }),
          displayName: customerContact.displayName,
          profileName: customerContact.profileName,
          communicationPreferences,
          inviteId: customerSelection.id,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [
    communicationTags,
    activeId,
    inputFields,
    open?.status,
    module,
    customerSelection.id,
    workspaceId,
    onClose,
    addCustomerContact,
  ]);

  // Handle input field changes
  const handleChange = useCallback(
    (index: number, newValue: string) => {
      setInputFields((prev) =>
        prev.map((field, i) => {
          if (i !== index) return field;

          // Apply validation if rule exists
          const validationRule = validationRules[field.label];
          if (
            validationRule &&
            (field.label === 'Mobile Number' || field.label === 'Email ID')
          ) {
            const validationResult = validationRule(newValue);
            return {
              ...field,
              value: newValue,
              error: validationResult.error,
              message: validationResult.message || field.message,
            };
          }

          return { ...field, value: newValue, error: false };
        })
      );
    },
    [validationRules]
  );

  // Toggle communication tag
  const toggleCommunicationTag = useCallback((index: number) => {
    setCommunicationTags((prev) =>
      prev.map((tag, i) =>
        i === index ? { ...tag, status: !tag.status } : tag
      )
    );
  }, []);

  // Main add contact function
  const addContactFn = useCallback(async () => {
    // Validate required fields
    let hasError = false;
    const updatedFields = inputFields.map((field) => {
      if (field.required && !field.value.trim()) {
        hasError = true;
        return { ...field, error: true };
      }
      return field;
    });

    setInputFields(updatedFields);
    if (hasError) return;

    if (module === 'CustomerasContact') {
      try {
        await customerAsContactReq({
          body: {
            targetCustomerInviteId: activecustomerContactDetails?.customerId,
            sourceCustomerInviteId: activecustomerContactDetails?.id,
            communicationPreferences:
              activecustomerContactDetails?.communicationPreferences,
            isActive: true,
            profileName: activecustomerContactDetails?.profileName,
            ...(activecustomerContactDetails?.email && {
              email: activecustomerContactDetails.email,
            }),
          },
          params: {
            sellerWorkspaceId: workspaceId,
          },
        }).unwrap();

        toast.success('Successfully Updated');
      } catch {
        toast.error('Failed to add as contact');
      }
    } else {
      try {
        await findCustomerContact({
          params: {
            phone: updatedFields[2]?.value ?? '',
            workspaceId,
            sellerWorkspaceId: workspaceId,
            ...(activeId &&
              !activecustomerContactDetails?.new && { contactId: activeId }),
          },
        }).unwrap();

        handleSuccess();
      } catch (error: any) {
        hasProcessedResponse.current = false;
        toast.error(error?.data?.message || 'Failed to add as contact');
      }
    }
  }, [
    inputFields,
    module,
    activecustomerContactDetails,
    workspaceId,
    activeId,
    customerAsContactReq,
    findCustomerContact,
    handleSuccess,
  ]);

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
