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
  editCustomersContact,
  triggerCustomerSave,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { useState, useCallback, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { getPhoneMaxLength } from '@zonofi/common';
interface UseCustomerContactDrawerProps {
  onClose: () => void;
  open: {
    isOpen: boolean;
    status: string;
  };
  module: string;
}

interface customersOptions {
  id: string;
  companyName: string;
  mobile: string;
  title: string;
}

interface ValidationResult {
  error: boolean;
  message: string;
}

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

  const [addCustomerContact, addCustomerContactResponse] =
    useCreateCustomerContactMutation();
  //findCustomerContactResponse  calling twice so using ref handle it

  const [searchText, setSearchText] = useState<string>('');

  //inital inputFiledState
  const inputFiledsList = [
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

  //initalCommunicationState
  const communicationTagList = [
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
  ];

  const [inputFields, setInputFields] = useState<any[]>(inputFiledsList);
  const [communicationTags, setCommunicationTags] =
    useState(communicationTagList);

  const [findCustomerContact, findCustomerContactResponse] =
    useLazyFindCustomerContactQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const [options, setOptions] = useState<customersOptions[]>([]);

  useEffect(() => {
    if (open?.isOpen) {
      if (open?.status === 'new') {
        setInputFields(inputFiledsList);
        setCommunicationTags(communicationTagList);
        setActiveId('');
        return;
      }
      // This represents the component UPDATE phase after RTK store changes.(updateEditCustomersContact)
      const updatedInputFields = inputFiledsList.map((field) => {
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
      });

      setInputFields(updatedInputFields);
      setActiveId(activecustomerContactDetails?.id ?? '');

      // ✅ Update communication tags
      const updatedCommunicationTags = communicationTagList.map((tag) => ({
        ...tag,
        status: activecustomerContactDetails.communicationPreferences.includes(
          tag.text
        ),
      }));

      setCommunicationTags(updatedCommunicationTags);
    }
  }, [open]);

  // Debouncing- Thread add contact (search for customers invite)
  useEffect(() => {
    const handler = setTimeout(() => {
      const payloadObj = {
        workspaceId: workspaceId,
        includeCustomerGroupAssignments: 1,
        includeWorkspaceMembers: 1,
        searchKey: searchText,
        includeTeamCustomersMapping: true,
      };
      const fetchData = async () => {
        try {
          const res = await fetchCustomerSearchList(payloadObj);
          if (res?.isSuccess) {
            setOptions(
              res?.data?.customers?.map((each) => ({
                id: each?.id ?? '',
                companyName: each?.companyName ?? '',
                mobile: each?.mobile ?? '',
                title: each?.name ?? '',
              })) ?? []
            );
          }
        } catch {
          toast.error('Failed to fetch customers response');
        }
      };
      fetchData();
    }, 500);
    // UnMounting state
    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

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
  const toggleCommunicationTag = useCallback((index) => {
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
    try {
      const res = await findCustomerContact({
        params: {
          phone: `${updatedFields[2]?.value ?? ''}`,
          workspaceId: workspaceId,
          sellerWorkspaceId: workspaceId,
          ...(activeId && !activecustomerContactDetails?.new
            ? { contactId: activeId }
            : {}),
        },
      });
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
        if (open?.status !== 'new') {
          await dispatch(editCustomersContact(customerContact));
          toast.success('Updated Successfully');
          onClose();
        } else {
          // update the new customer to rtk store
          await dispatch(addCustomersContact(customerContact));

          // directly calling onSave fn from useGrowCustomer-details-screen.ts
          if (module === 'grow' || module === 'customerDetails') {
            await dispatch(triggerCustomerSave());
          }

          toast.success('Added Successfully');
          onClose();
        }
      } else {
        // For Comms
        try {
          await addCustomerContact({
            body: {
              mobile: customerContact?.mobile,
              workspaceId: workspaceId,
              ...(customerContact?.email
                ? { email: customerContact?.email }
                : {}),
              displayName: customerContact?.displayName,
              profileName: customerContact?.profileName,
              communicationPreferences: communicationPreferences,
              inviteId: customerSelection?.id,
            },
            params: {
              sellerWorkspaceId: workspaceId,
            },
          });
          toast.success('Added Successfully');
        } catch (error: any) {
          toast.error(error?.data?.message || 'Failed to add as contact');
        }
      }
    } catch {
      toast.error('Mobile number already exists.');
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
  };
};
