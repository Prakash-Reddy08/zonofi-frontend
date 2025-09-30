import { useEffect, useState } from 'react';
import {
  CustomFieldsForm,
  CustomFieldsFormErrors,
  ErrorObj,
  ErrorToast,
  FieldTypeEnum,
  InputTypeEnum,
  ToastType,
} from '../common';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import {
  AttributeOption,
  DataTypeEnum,
  getWorkspaceId,
  TimeFormatEnum,
  useAppSelector,
  useCreateAttributeMutation,
  useLazyFetchSingleAttributeQuery,
  useUpdateAttributeMutation,
  ValidationRules,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import dayjs from 'dayjs';

const customFieldsFormInitialState = {
  displayName: '',
  description: '',
  fieldType: {
    label: 'Text',
    value: 'text',
    icon: SHARED_SVGS.FieldTypeTextIconComponent,
  },
  fieldProps: {},
};

const errorObjInitialState: ErrorObj = { isError: false, errorMsg: '' };

const customFieldsFormErrorsInitialState: CustomFieldsFormErrors = {
  displayName: errorObjInitialState,
  description: errorObjInitialState,
  fieldType: errorObjInitialState,
  fieldProps: {},
};

interface useAddNewCustomFieldsProps {
  onCloseDrawer: () => void;
  editDetails: {
    id: string;
    type: 'create' | 'edit';
  };
  setToastObj: (val: { displayToast: boolean; toastMessage: string }) => void;
}

export const useAddNewCustomFields = ({
  onCloseDrawer,
  editDetails,
  setToastObj,
}: useAddNewCustomFieldsProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [customFieldsFormData, setCustomFieldsFormData] =
    useState<CustomFieldsForm>(customFieldsFormInitialState);

  const [customFieldsFormErrors, setCustomFieldsFormErrors] =
    useState<CustomFieldsFormErrors>(customFieldsFormErrorsInitialState);
  const [isDisplayNameHover, setIsDisplayNameHover] = useState<boolean>(false);
  const [isDescriptionHover, setIsDescriptionHover] = useState<boolean>(false);
  const [errorToast, setErrorToast] = useState<ErrorToast>({
    toastTitle: '',
    toastMsg: '',
    toastOpen: false,
    toastType: ToastType.ERROR,
  });

  const [createAttributeReq, createAttributeRes] = useCreateAttributeMutation();
  const [updateAttributeReq, updateAttributeRes] = useUpdateAttributeMutation();
  const [fetchSingleAttributeReq, fetchSingleAttributeRes] =
    useLazyFetchSingleAttributeQuery();

  const fieldTypes = [
    {
      label: 'Text',
      value: 'text',
      icon: SHARED_SVGS.FieldTypeTextIconComponent,
    },
    {
      label: 'Number',
      value: 'number',
      icon: SHARED_SVGS.FieldTypeNumberIconComponent,
    },
    {
      label: 'Date',
      value: 'date',
      icon: SHARED_SVGS.FieldTypeDateIconComponent,
    },
    {
      label: 'Dropdown',
      value: 'dropdown',
      icon: SHARED_SVGS.FieldTypeDropdownIconComponent,
    },
    {
      label: 'Checkbox',
      value: 'checkbox',
      icon: SHARED_SVGS.FieldTypeCheckboxIconComponent,
    },
    {
      label: 'Time',
      value: 'time',
      icon: SHARED_SVGS.FieldTypeTimeIconComponent,
    },
    {
      label: 'List',
      value: 'list',
      icon: SHARED_SVGS.FieldTypeDropdownIconComponent,
    },
  ];

  const requiredFieldPropsMap: Record<string, string[]> = {
    text: ['inputType'],
    number: [],
    date: [],
    dropdown: [],
    time: [],
    checkbox: [],
  };

  const apiTypeToFieldTypeMap: Record<
    string,
    {
      label: string;
      value: string;
      icon: React.FunctionComponent<
        React.SVGProps<SVGSVGElement> & {
          title?: string;
        }
      >;
    }
  > = {
    text: {
      label: 'Text',
      value: 'text',
      icon: SHARED_SVGS.FieldTypeTextIconComponent,
    },
    number: {
      label: 'Number',
      value: 'number',
      icon: SHARED_SVGS.FieldTypeNumberIconComponent,
    },
    date: {
      label: 'Date',
      value: 'date',
      icon: SHARED_SVGS.FieldTypeDateIconComponent,
    },
    picklist: {
      label: 'Dropdown',
      value: 'dropdown',
      icon: SHARED_SVGS.FieldTypeDropdownIconComponent,
    },
    multi_picklist: {
      label: 'Checkbox',
      value: 'checkbox',
      icon: SHARED_SVGS.FieldTypeCheckboxIconComponent,
    },
    time: {
      label: 'Time',
      value: 'time',
      icon: SHARED_SVGS.FieldTypeTimeIconComponent,
    },
    list: {
      label: 'List',
      value: 'list',
      icon: SHARED_SVGS.FieldTypeDropdownIconComponent,
    },
  };

  const fieldTypeToDataTypeMap: Record<string, DataTypeEnum> = {
    text: DataTypeEnum.Text,
    number: DataTypeEnum.Number,
    date: DataTypeEnum.Date,
    dropdown: DataTypeEnum.Dropdown,
    checkbox: DataTypeEnum.Checkbox,
    list: DataTypeEnum.List,
    time: DataTypeEnum.Time,
  };

  const updateFormData = (key: keyof CustomFieldsForm, value: any): void => {
    setCustomFieldsFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateFieldProps = (key: string, value: any): void => {
    setCustomFieldsFormData((prev) => ({
      ...prev,
      fieldProps: {
        ...prev.fieldProps,
        [key]: value,
      },
    }));
  };

  const handleAddDropdownOption = () => {
    const dropdownOptions =
      customFieldsFormData.fieldProps.dropdownOptions || [];

    const newOption = {
      id: Date.now().toString(),
      content: '',
    };

    updateFieldProps('dropdownOptions', [...dropdownOptions, newOption]);
  };

  const handleEditDropdownOption = (index: number, value: string) => {
    const dropdownOptions =
      customFieldsFormData.fieldProps.dropdownOptions || [];
    const updatedOptions = [...dropdownOptions];
    updatedOptions[index] = { ...updatedOptions[index], content: value };
    updateFieldProps('dropdownOptions', updatedOptions);
  };

  const handleDeleteDropdownOption = (indexToDelete: number) => {
    const dropdownOptions =
      customFieldsFormData.fieldProps.dropdownOptions || [];

    if (dropdownOptions.length === 1) {
      // Only one option left — clear its content instead of deleting
      const clearedOption = [{ ...dropdownOptions[0], content: '' }];
      updateFieldProps('dropdownOptions', clearedOption);
      return;
    }

    const updatedOptions = dropdownOptions.filter(
      (_, index) => index !== indexToDelete
    );
    updateFieldProps('dropdownOptions', updatedOptions);
  };

  const handleClearAllDropdownOptions = () => {
    const newOption = {
      id: Date.now().toString(),
      content: '',
    };
    updateFieldProps('dropdownOptions', [newOption]);
  };

  const handleDropdownDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const items = customFieldsFormData.fieldProps.dropdownOptions || [];

    if (active.id !== over?.id) {
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over?.id);

      const reordered = arrayMove(items, oldIndex, newIndex);
      updateFieldProps('dropdownOptions', reordered);
    }
  };

  const handleAddCheckboxOption = () => {
    const checkboxOptions =
      customFieldsFormData.fieldProps.checkboxOptions || [];

    const newOption = {
      id: Date.now().toString(),
      content: '',
    };

    updateFieldProps('checkboxOptions', [...checkboxOptions, newOption]);
  };

  const handleEditCheckboxOption = (index: number, value: string) => {
    const checkboxOptions = customFieldsFormData.fieldProps.checkboxOptions;
    const updatedOptions = [...checkboxOptions];
    updatedOptions[index] = { ...updatedOptions[index], content: value };
    updateFieldProps('checkboxOptions', updatedOptions);
  };

  const handleDeleteCheckboxOption = (indexToDelete: number) => {
    const checkboxOptions =
      customFieldsFormData.fieldProps.checkboxOptions || [];

    if (checkboxOptions.length === 1) {
      const clearedOption = [{ ...checkboxOptions[0], content: '' }];
      updateFieldProps('checkboxOptions', clearedOption);
      return;
    }
    const updatedOptions = checkboxOptions.filter(
      (_, index) => index !== indexToDelete
    );

    updateFieldProps('checkboxOptions', updatedOptions);
  };

  const handleClearAllCheckboxOptions = () => {
    const newOption = {
      id: Date.now().toString(),
      content: '',
    };
    updateFieldProps('checkboxOptions', [newOption]);
  };

  const handleCheckboxDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const items = customFieldsFormData.fieldProps.checkboxOptions;

    if (active.id !== over?.id) {
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over?.id);

      const reordered = arrayMove(items, oldIndex, newIndex);
      updateFieldProps('checkboxOptions', reordered);
    }
  };

  const validateForm = () => {
    const errors: CustomFieldsFormErrors = {};
    const requiredProps =
      requiredFieldPropsMap[customFieldsFormData.fieldType.value] || [];

    if (!customFieldsFormData.displayName?.trim()) {
      errors.displayName = {
        isError: true,
        errorMsg: 'Display Name is Required',
      };
    }

    const fieldPropsErrors: Record<string, ErrorObj> = {};
    for (const key of requiredProps) {
      if (!customFieldsFormData.fieldProps?.[key]) {
        fieldPropsErrors[key] = {
          isError: true,
          errorMsg: `${key} is required.`,
        };
      }
    }

    if (
      customFieldsFormData.fieldProps?.inputType === InputTypeEnum.TEXTBOX &&
      !customFieldsFormData.fieldProps?.pattern?.trim()
    ) {
      fieldPropsErrors['pattern'] = {
        isError: true,
        errorMsg: 'Pattern is required',
      };
    } else {
      delete fieldPropsErrors['pattern'];
    }

    if (Object.keys(fieldPropsErrors).length > 0) {
      errors.fieldProps = fieldPropsErrors;
    }

    setCustomFieldsFormErrors(errors);

    return (
      Object.keys(errors).length === 0 &&
      Object.keys(fieldPropsErrors).length === 0
    );
  };

  const onClickSave = () => {
    if (validateForm()) {
      let validationRules: ValidationRules = {};
      let attributeOptions: AttributeOption[] = [];
      if (customFieldsFormData.fieldType.value === 'text') {
        validationRules = {
          pattern:
            customFieldsFormData.fieldProps.inputType === InputTypeEnum.TEXTBOX
              ? customFieldsFormData.fieldProps.pattern
              : customFieldsFormData.fieldProps.inputType,
          ...(customFieldsFormData.fieldProps.isCharacterLimit
            ? {
                minLength: Number(customFieldsFormData.fieldProps.minLength),
                maxLength: Number(customFieldsFormData.fieldProps.maxLength),
              }
            : {}),
        };
      } else if (customFieldsFormData.fieldType.value === 'number') {
        validationRules = {
          ...(customFieldsFormData.fieldProps.minValue && {
            min: Number(customFieldsFormData.fieldProps.minValue),
          }),
          ...(customFieldsFormData.fieldProps.maxValue && {
            max: Number(customFieldsFormData.fieldProps.maxValue),
          }),
        };
      } else if (customFieldsFormData.fieldType.value === 'date') {
        validationRules = {
          ...(customFieldsFormData.fieldProps.startDate && {
            minDate: dayjs(customFieldsFormData.fieldProps.startDate).format(
              'YYYY-MM-DD'
            ),
          }),
          ...(customFieldsFormData.fieldProps.endDate && {
            maxDate: dayjs(customFieldsFormData.fieldProps.endDate).format(
              'YYYY-MM-DD'
            ),
          }),
        };
      } else if (customFieldsFormData.fieldType.value === 'checkbox') {
        attributeOptions = customFieldsFormData.fieldProps?.checkboxOptions
          ?.filter((item) => item.content && item.content.trim() !== '')
          .map((item) => {
            const option: { textOptionValue: string; id?: string } = {
              textOptionValue: item.content,
            };
            if (item?.attributeId) {
              option.id = item.attributeId;
            }
            return option;
          });
      } else if (customFieldsFormData.fieldType.value === 'dropdown') {
        attributeOptions = customFieldsFormData.fieldProps?.dropdownOptions
          ?.filter((item) => item.content && item.content.trim() !== '')
          .map((item) => {
            const option: { textOptionValue: string; id?: string } = {
              textOptionValue: item.content,
            };
            if (item?.attributeId) {
              option.id = item.attributeId;
            }
            return option;
          });
      } else if (customFieldsFormData.fieldType.value === 'time') {
        validationRules = {
          ...(customFieldsFormData.fieldProps.timeFormat && {
            timeFormat: customFieldsFormData.fieldProps.timeFormat,
          }),
        };
      }
      console.log('validationRules: ', validationRules);
      if (editDetails?.type === 'create') {
        createAttributeReq({
          params: {
            sellerWorkspaceId: workspaceId,
            workspaceId: workspaceId,
          },
          body: {
            name: customFieldsFormData.displayName,
            displayName: customFieldsFormData.displayName,
            description: customFieldsFormData.description,
            isRequired: customFieldsFormData.fieldProps.isRequired ?? false,
            workspaceId: workspaceId,
            attributeKey: customFieldsFormData.displayName.replace(/ /g, '_'),
            dataType:
              fieldTypeToDataTypeMap[customFieldsFormData.fieldType.value],
            validationRules: validationRules,
            attributeOptions: attributeOptions,
          },
        });
      } else if (editDetails?.type === 'edit') {
        updateAttributeReq({
          params: {
            sellerWorkspaceId: workspaceId,
            workspaceId: workspaceId,
          },
          body: {
            id: customFieldsFormData.id,
            name: customFieldsFormData.displayName,
            displayName: customFieldsFormData.displayName,
            description: customFieldsFormData.description,
            isRequired: customFieldsFormData.fieldProps.isRequired ?? false,
            workspaceId: workspaceId,
            attributeKey: customFieldsFormData.displayName.replace(' ', '_'),
            dataType:
              fieldTypeToDataTypeMap[customFieldsFormData.fieldType.value],
            validationRules: validationRules,
            attributeOptions: attributeOptions,
          },
        });
      }
    } else {
      console.log('customFieldsFormErrors: ', customFieldsFormErrors);
    }
  };

  useEffect(() => {
    if (editDetails?.type === 'create') {
      updateFormData('fieldProps', {});
      if (customFieldsFormData.fieldType.value === 'dropdown') {
        handleAddDropdownOption();
      } else if (customFieldsFormData.fieldType.value === 'checkbox') {
        handleAddCheckboxOption();
      }
    }
    setCustomFieldsFormErrors((prev) => ({
      ...prev,
      fieldProps: {},
    }));
  }, [customFieldsFormData.fieldType]);

  useEffect(() => {
    console.log('customFieldFormData: ', customFieldsFormData);
  }, [customFieldsFormData]);

  useEffect(() => {
    if (createAttributeRes?.isSuccess && createAttributeRes?.data) {
      setToastObj({
        displayToast: true,
        toastMessage: 'Custom Field Created Successfully',
      });
      onCloseDrawer();
    } else if (createAttributeRes?.isError) {
      setErrorToast({
        toastTitle: 'Error',
        toastMsg: (createAttributeRes?.error as any)?.data?.message?.message,
        toastOpen: true,
        toastType: ToastType.ERROR,
      });
    }
  }, [createAttributeRes]);

  useEffect(() => {
    if (updateAttributeRes?.isSuccess && updateAttributeRes?.data) {
      setToastObj({
        displayToast: true,
        toastMessage: 'Custom Field Updated Successfully',
      });
      onCloseDrawer();
    } else if (updateAttributeRes?.isError) {
      setErrorToast({
        toastTitle: 'Error',
        toastMsg: (updateAttributeRes?.error as any)?.data?.message?.message,
        toastOpen: true,
        toastType: ToastType.ERROR,
      });
    }
  }, [updateAttributeRes]);

  useEffect(() => {
    if (editDetails.type === 'edit') {
      fetchSingleAttributeReq({
        id: editDetails.id,
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [editDetails]);

  useEffect(() => {
    if (fetchSingleAttributeRes?.isSuccess && fetchSingleAttributeRes?.data) {
      const data = fetchSingleAttributeRes?.data;
      let fieldProps = {};
      if (data.dataType === FieldTypeEnum.TEXT) {
        const isValidEnumPattern =
          data?.validationRules?.pattern === InputTypeEnum.ALPHABETIC ||
          data?.validationRules?.pattern === InputTypeEnum.ALPHANUMERIC;

        fieldProps = {
          isRequired: data?.isRequired,
          inputType: isValidEnumPattern
            ? data?.validationRules?.pattern
            : InputTypeEnum.TEXTBOX,
          pattern: !isValidEnumPattern
            ? data?.validationRules?.pattern
            : undefined,
          isCharacterLimit:
            data?.validationRules?.maxLength ||
            data?.validationRules?.minLength,
          minLength: data?.validationRules?.minLength || '',
          maxLength: data?.validationRules?.maxLength || '',
        };
      } else if (data.dataType === FieldTypeEnum.NUMBER) {
        fieldProps = {
          isRequired: data?.isRequired,
          minValue: data?.validationRules?.min || '',
          maxValue: data?.validationRules?.max || '',
        };
      } else if (data.dataType === FieldTypeEnum.PICKLIST) {
        fieldProps = {
          isRequired: data?.isRequired,
          dropdownOptions: data?.attributeOptions?.map((item) => {
            return {
              id: item?.id,
              content: item?.textOptionValue,
              attributeId: item?.id,
            };
          }),
        };
      } else if (data.dataType === FieldTypeEnum.MULTI_PICKLIST) {
        fieldProps = {
          isRequired: data?.isRequired,
          checkboxOptions: data?.attributeOptions?.map((item) => {
            return {
              id: item?.id,
              content: item?.textOptionValue,
              attributeId: item?.id,
            };
          }),
        };
      } else if (data.dataType === FieldTypeEnum.DATE) {
        fieldProps = {
          isRequired: data?.isRequired,
          ...(data?.validationRules?.minDate && {
            startDate: dayjs(data?.validationRules?.minDate).format(
              'DD-MM-YYYY'
            ),
          }),
          ...(data?.validationRules?.maxDate && {
            endDate: dayjs(data?.validationRules?.maxDate).format('DD-MM-YYYY'),
          }),
        };
      } else if (data.dataType === FieldTypeEnum.TIME) {
        const timeFormat = data?.validationRules?.timeFormat || '';
        fieldProps = {
          isRequired: data?.isRequired,
          timeFormat:
            timeFormat === TimeFormatEnum.TWELVE_HOUR
              ? TimeFormatEnum.TWELVE_HOUR
              : timeFormat === TimeFormatEnum.TWENTY_FOUR_HOUR
                ? TimeFormatEnum.TWENTY_FOUR_HOUR
                : '',
        };
      } else if (data.dataType === FieldTypeEnum.LIST) {
        fieldProps = {
          isRequired: data?.isRequired,
        };
      }

      const formData: CustomFieldsForm = {
        id: data?.id || '',
        displayName: data?.displayName || '',
        description: data?.description || '',
        fieldType: apiTypeToFieldTypeMap[data?.dataType],
        fieldProps: fieldProps,
      };

      setCustomFieldsFormData(formData);
    }
  }, [fetchSingleAttributeRes]);

  return {
    fieldTypes,
    onClickSave,
    isDisplayNameHover,
    isDescriptionHover,
    setIsDisplayNameHover,
    setIsDescriptionHover,
    errorToast,
    setErrorToast,
    customFieldsFormErrors,
    isAttributeBeingAdded: createAttributeRes?.isLoading,
    updateFormData,
    updateFieldProps,
    customFieldsFormData,
    handleAddDropdownOption,
    handleEditDropdownOption,
    handleDeleteDropdownOption,
    handleClearAllDropdownOptions,
    handleDropdownDragEnd,
    handleAddCheckboxOption,
    handleEditCheckboxOption,
    handleDeleteCheckboxOption,
    handleClearAllCheckboxOptions,
    handleCheckboxDragEnd,
  };
};
