import {
  CustomerContactDetailsProps,
  dispatch,
  useAppSelector,
  getActiveCustomerContactDetails,
  getWorkspaceId,
  addCustomerContact,
  editCustomerContact,
  triggerCustomerSave,
  useLazyFindCustomerContactQuery,
  useLazyGetCustomerListSearchQuery,
  useCreateCustomerContactMutation,
  useCustomerAsContactMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { getPhoneMaxLength } from '@zonofi/common';
import { isEmpty } from 'lodash';
import { triggerToastMessage } from '../trigger-toast-msg/triggr-toast-msg';

interface UseCustomerContactDrawerProps {
  onClose: () => void;
  open: { isOpen: boolean; status: string };
  module: string;
}

interface CustomerOption {
  id: string;
  companyName: string;
  mobile: string;
  title: string;
}

interface InputFieldConfig {
  label: string;
  required: boolean;
  value: string;
  error: boolean;
  message: string;
  helperText: string;
  inputVariant: string;
  inputType: string;
}

const INITIAL_INPUT_FIELDS: InputFieldConfig[] = [
  {
    label: 'Name',
    required: true,
    value: '',
    error: false,
    message: 'Name is required',
    helperText: 'Shown across lists, invoices, and WhatsApp.',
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

const getCommunicationTagList = () => [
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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEBOUNCE_MS = 500;

export const useCustomerContactDrawer = ({
  onClose,
  open,
  module,
}: UseCustomerContactDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const activeContact = useAppSelector(getActiveCustomerContactDetails);
  const digitMaxCount = getPhoneMaxLength();

  const [activeId, setActiveId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [inputFields, setInputFields] = useState<InputFieldConfig[]>(
    () => INITIAL_INPUT_FIELDS
  );
  const [communicationTags, setCommunicationTags] = useState(
    getCommunicationTagList
  );
  const [customerSelection, setCustomerSelection] = useState({
    id: '',
    name: '',
  });
  const [options, setOptions] = useState<CustomerOption[]>([]);

  const hasProcessedResponse = useRef(false);

  const [findCustomerContact, findCustomerContactResult] =
    useLazyFindCustomerContactQuery();
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
  const [createContactApi, createContactApiResult] =
    useCreateCustomerContactMutation();
  const [customerAsContactReq] = useCustomerAsContactMutation();

  const validationRules = useMemo(
    () => ({
      'Mobile Number': (val: string) =>
        !val
          ? { error: true, message: 'Mobile Number is required' }
          : {
              error: val.length < digitMaxCount,
              message: 'Invalid Phone Number',
            },
      'Email ID': (val: string) => ({
        error: val.length > 0 && !EMAIL_REGEX.test(val),
        message: 'Invalid Email',
      }),
    }),
    [digitMaxCount]
  );

  // Sync form when drawer opens or active contact changes (edit mode)
  useEffect(() => {
    if (open?.status === 'new') {
      setInputFields(INITIAL_INPUT_FIELDS.map((f) => ({ ...f })));
      setCommunicationTags(getCommunicationTagList());
      setActiveId('');
      return;
    }
    setInputFields(
      INITIAL_INPUT_FIELDS.map((f) => ({
        ...f,
        value:
          f.label === 'Name'
            ? (activeContact.name ?? '')
            : f.label === 'Mobile Number'
              ? (activeContact.mobile ?? '')
              : (activeContact.email ?? ''),
        error: false,
      }))
    );
    setCommunicationTags(
      getCommunicationTagList().map((tag) => ({
        ...tag,
        status:
          activeContact.communicationPreferences?.includes(tag.text) ?? false,
      }))
    );
    setActiveId(activeContact?.id ?? '');
  }, [open?.status, open?.isOpen, activeContact?.id]);

  useEffect(() => {
    hasProcessedResponse.current = false;
  }, [open.isOpen]);

  // Debounced customer search (comms module)
  useEffect(() => {
    const t = setTimeout(() => {
      fetchCustomerSearchList({
        workspaceId,
        includeCustomerGroupAssignments: 1,
        includeWorkspaceMembers: 1,
        searchKey: searchText,
      });
    }, DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [searchText, workspaceId, fetchCustomerSearchList]);

  useEffect(() => {
    if (!customerSearchListRes?.isSuccess) return;
    const list =
      customerSearchListRes.data?.customers?.map((each) => ({
        id: each?.id ?? '',
        companyName: each?.companyName ?? '',
        mobile: each?.mobile ?? '',
        title: each?.name ?? '',
      })) ?? [];
    setOptions(list);
  }, [customerSearchListRes]);

  // Comms API success/error toasts
  useEffect(() => {
    if (createContactApiResult?.isSuccess) {
      triggerToastMessage({ message: 'Added Successfully', type: 'success' });
      onClose();
    } else if (createContactApiResult?.isError) {
      triggerToastMessage({
        message:
          (createContactApiResult?.error as { data?: { message?: string } })
            ?.data?.message ?? 'Failed to add contact',
        type: 'error',
      });
    }
  }, [
    createContactApiResult?.isSuccess,
    createContactApiResult?.isError,
    createContactApiResult?.error,
    onClose,
  ]);

  const buildContactFromFields = useCallback(
    (isNew: boolean): CustomerContactDetailsProps => ({
      id: activeId || uuidv4(),
      name: inputFields[0]?.value?.trim() ?? '',
      mobile: inputFields[1]?.value?.trim() ?? '',
      email: inputFields[2]?.value?.trim() ?? '',
      communicationPreferences: communicationTags
        .filter((t) => t.status)
        .map((t) => t.text),
      isPlatForm: false,
      ...(isNew ? { new: true } : {}),
    }),
    [activeId, inputFields, communicationTags]
  );

  const handleSuccess = useCallback(async () => {
    if (hasProcessedResponse.current) return;
    hasProcessedResponse.current = true;

    const contact = buildContactFromFields(open?.status === 'new');
    if (isEmpty(contact.name)) return;

    if (module === 'comms') {
      createContactApi({
        body: {
          mobile: contact.mobile ?? '',
          workspaceId,
          ...(contact.email ? { email: contact.email } : {}),
          name: contact.name ?? '',
          communicationPreferences: contact.communicationPreferences ?? [],
          inviteId: customerSelection?.id ?? '',
        },
        params: { sellerWorkspaceId: workspaceId },
      });
      return;
    }

    if (open?.status !== 'new') {
      dispatch(editCustomerContact(contact));
      toast.success('Updated Successfully');
      if (module === 'customerDetails') dispatch(triggerCustomerSave());
      onClose();
      return;
    }

    dispatch(addCustomerContact(contact));
    if (module === 'grow' || module === 'customerDetails') {
      dispatch(triggerCustomerSave());
    }
    toast.success('Added Successfully');
    onClose();
  }, [
    open?.status,
    module,
    customerSelection?.id,
    workspaceId,
    buildContactFromFields,
    onClose,
    createContactApi,
  ]);

  const handleChange = useCallback(
    (index: number, newValue: string) => {
      setInputFields((prev) =>
        prev.map((field, i) => {
          if (i !== index) return field;
          const rule =
            validationRules[field.label as keyof typeof validationRules];
          if (!rule) return { ...field, value: newValue, error: false };
          const result = rule(newValue);
          return {
            ...field,
            value: newValue,
            error: result.error,
            message: result.message || field.message,
          };
        })
      );
    },
    [validationRules]
  );

  const toggleCommunicationTag = useCallback((index: number) => {
    setCommunicationTags((prev) =>
      prev.map((tag, i) =>
        i === index ? { ...tag, status: !tag.status } : tag
      )
    );
  }, []);

  const addContactFn = useCallback(async () => {
    const withErrors = inputFields.map((field) => ({
      ...field,
      error: !!field.required && !field.value?.trim(),
    }));
    setInputFields(withErrors);
    if (withErrors.some((f) => f.error)) return;

    if (module === 'CustomerasContact') {
      try {
        const prefs = communicationTags
          .filter((t) => t.status)
          .map((t) => t.text);
        await customerAsContactReq({
          body: {
            targetCustomerInviteId: activeContact?.customerId,
            sourceCustomerInviteId: activeContact?.id,
            communicationPreferences: prefs,
            isActive: true,
            ...(inputFields[0]?.value && { name: inputFields[0].value }),
            ...(inputFields[2]?.value && { email: inputFields[2].value }),
          },
          params: { sellerWorkspaceId: workspaceId },
        }).unwrap();
        triggerToastMessage({
          message: `${activeContact?.name ?? activeContact?.companyName} added as contact`,
          type: 'success',
        });
        onClose();
      } catch (err: unknown) {
        const msg =
          (err as { data?: { message?: string } })?.data?.message ??
          `${activeContact?.name ?? 'Contact'} failed to add as contact`;
        triggerToastMessage({ message: msg, type: 'error' });
      }
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await findCustomerContact({
        params: {
          phone: inputFields[1]?.value ?? '',
          workspaceId,
          sellerWorkspaceId: workspaceId,
          ...(activeId && !activeContact?.new ? { contactId: activeId } : {}),
        },
      }).unwrap();
      handleSuccess();
    } catch (err: unknown) {
      hasProcessedResponse.current = false;
      toast.error(
        (err as { data?: { message?: string } })?.data?.message ??
          'Failed to add as contact'
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [
    inputFields,
    module,
    communicationTags,
    activeContact,
    activeId,
    workspaceId,
    isSubmitting,
    findCustomerContact,
    customerAsContactReq,
    handleSuccess,
    onClose,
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
    activecustomerContactDetails: activeContact,
    isSubmitting,
  };
};
