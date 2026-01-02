import {
  CustomerContactDetailsProps,
  dispatch,
  addEditCustomersContact,
  useAppSelector,
  getActiveCustomerContactDetails,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { useState, useCallback, useEffect } from 'react';

interface UseCustomerContactDrawerProps {
  onClose: () => void;
  open: {
    isOpen: boolean;
    status: string;
  };
}

export const useCustomerContactDrawer = ({
  onClose,
  open,
}: UseCustomerContactDrawerProps) => {
  const activecustomerContactDetails = useAppSelector(
    getActiveCustomerContactDetails
  );
  const inputFiledsList = [
    {
      label: 'Display Name',
      required: true,
      value: '',
      error: false,
      message: 'Please enter displayName',
    },
    {
      label: 'Profile Name',
      required: true,
      value: '',
      error: false,
      message: 'Please enter profile name',
    },
    {
      label: 'Mobile Number',
      required: true,
      value: '',
      error: false,
      message: 'Please enter mobile number',
    },
    { label: 'Email', required: false, value: '', error: false, message: '' },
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

  useEffect(() => {
    if (!activecustomerContactDetails?.id || open?.status === 'new') return;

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

    setInputFields(updatedInputFields);

    // ✅ Update communication tags
    const updatedCommunicationTags = communicationTagList.map((tag) => ({
      ...tag,
      status: activecustomerContactDetails.communicationPreferences.includes(
        tag.text
      ),
    }));

    setCommunicationTags(updatedCommunicationTags);
  }, [activecustomerContactDetails]);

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

    setInputFields(updatedFields);
    // ❌ stop dispatch if validation fails
    if (hasError) return;
    const communicationPreferences = communicationTags
      .filter((tag) => tag?.status)
      .map((tag) => tag?.text);

    // ✅ dispatch only if valid
    const customerContact: CustomerContactDetailsProps = {
      id: '',
      displayName: updatedFields[0]?.value ?? '',
      profileName: updatedFields[1]?.value ?? '',
      mobile: updatedFields[2]?.value ?? '',
      email: updatedFields[3]?.value ?? '',
      communicationPreferences,
      isPlatForm: false,
    };
    await dispatch(addEditCustomersContact(customerContact));
    onClose();
  };

  return {
    inputFields,
    communicationTags,
    handleChange,
    toggleCommunicationTag,
    addContactFn,
  };
};
