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
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { useState, useCallback, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { i18nService } from '@zonofi/i18n';
import { v4 as uuidv4 } from 'uuid';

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
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();

  const [addCustomerContact, addCustomerContactResponse] =
    useCreateCustomerContactMutation();
  const hasProcessedResponse = useRef(false);
  const [searchText, setSearchText] = useState<string>('');
  const inputFiledsList = [
    {
      label: 'Display Name',
      required: true,
      value: '',
      error: false,
      message: 'Please enter displayName',
      helperText: 'Shown across lists, invoices, and WhatsApp.',
    },
    {
      label: 'Profile Name',
      required: true,
      value: '',
      error: false,
      message: 'Please enter profile name',
      helperText: 'Internal label for search and tagging.',
    },
    {
      label: 'Mobile Number',
      required: true,
      value: '',
      error: false,
      message: 'Please enter mobile number',
      helperText: '',
    },
    {
      label: 'Email',
      required: false,
      value: '',
      error: false,
      message: '',
      helperText: '',
    },
  ];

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
  console.log(inputFields, 'return the inputFileds');

  const [options, setOptions] = useState<customersOptions[]>([]);

  useEffect(() => {
    if (open?.status === 'new') {
      setInputFields(inputFiledsList);
      setCommunicationTags(communicationTagList);
      return;
    }

    // ✅ Update input fields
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
        case 'Email':
          return {
            ...field,
            value: activecustomerContactDetails.email || '',
            error: false,
          };
        default:
          return field;
      }
    });

    setInputFields((prev) => [...updatedInputFields]);
    setActiveId(activecustomerContactDetails?.id ?? '');

    // ✅ Update communication tags
    const updatedCommunicationTags = communicationTagList.map((tag) => ({
      ...tag,
      status: activecustomerContactDetails.communicationPreferences.includes(
        tag.text
      ),
    }));

    setCommunicationTags((prev) => [...updatedCommunicationTags]);
  }, [open]);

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
      clearTimeout(handler); // cleanup on every searchText change
    };
  }, [searchText]);
  useEffect(() => {
    hasProcessedResponse.current = false;
  }, [open.isOpen]);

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
      toast.success('Added Successfully');
      onClose();
    }
  }, [addCustomerContactResponse]);

  useEffect(() => {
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
        mobile: `${i18nService.getCurrentDialCode()}${inputFields[2]?.value ?? ''}`,
        email: inputFields[3]?.value ?? '',
        communicationPreferences,
        isPlatForm: false,
        ...(open?.status === 'new' ? { new: true } : {}),
      };
      console.log(customerContact, 'return the customerContact');
      if (module !== 'comms') {
        // For Customer drawer and Grow
        if (open?.status !== 'new') {
          await dispatch(editCustomersContact(customerContact));
        } else {
          await dispatch(addCustomersContact(customerContact));
        }

        toast.success('Added Successfully');
        onClose();
      } else {
        // For Comms
        addCustomerContact({
          body: {
            mobile: customerContact?.mobile,
            workspaceId: workspaceId,
            email: customerContact?.email,
            displayName: customerContact?.displayName,
            profileName: customerContact?.profileName,
            communicationPreferences: communicationPreferences,
            inviteId: customerSelection?.id,
          },
          params: {
            sellerWorkspaceId: workspaceId,
          },
        });
      }
    };
    if (findCustomerContactResponse?.isSuccess) {
      handleSuccess();
      console.log(
        inputFields,
        'return the inputFiledsssss',
        hasProcessedResponse
      );
    } else if (findCustomerContactResponse?.isError) {
      hasProcessedResponse.current = false;
      toast.error('Mobile number already exists.');
    }
  }, [findCustomerContactResponse?.data]);

  // ✅ Update input field value
  const handleChange = useCallback((index, newValue) => {
    setInputFields((prev) =>
      prev?.map((field, i) =>
        i === index
          ? {
              ...field,
              value: newValue,
              error: false, // ✅ clear error
            }
          : field
      )
    );
  }, []);

  // ✅ Toggle communication tag status
  const toggleCommunicationTag = useCallback((index) => {
    setCommunicationTags((prev) =>
      prev.map((tag, i) =>
        i === index ? { ...tag, status: !tag.status } : tag
      )
    );
  }, []);

  const addContactFn = async () => {
    console.log('addContactFn');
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
    findCustomerContact({
      params: {
        phone: `${i18nService.getCurrentDialCode()}${updatedFields[2]?.value ?? ''}`,
        workspaceId: workspaceId,
        sellerWorkspaceId: workspaceId,
        ...(activeId ? { contactId: activeId } : {}),
      },
    });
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
