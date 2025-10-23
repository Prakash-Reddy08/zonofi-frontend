import React, { useContext, useEffect, useMemo, useState } from 'react';
import { SelectChangeEvent } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  CfaFormDetails,
  CfaUpdateRequest,
  LocationDetails,
  dispatch,
  getConfigByDrawerKey,
  getWorkspaceId,
  isOpenDrawerProps,
  showToast,
  useAppSelector,
  useCreateCfaMutation,
  useLazyGetAllStatesQuery,
  ErrorVariants,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import {
  AllInclusiveDrawer,
  PriceListDropdown,
  ThemeContext,
  WarningModal,
} from '@zonofi/shared';
import { isEmpty } from 'lodash';

interface CfaAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
  getCfas: () => any;
  cfaResponse: LocationDetails | undefined;
  getCfaResponseIsLoading: boolean;
  bulkCfaEdit?: boolean;
  currentBulkEdit?: any;
  handleBulkEdit?: (val: any) => any;
}

export const CfaAddDrawer: React.FC<CfaAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getCfas,
  cfaResponse,
  getCfaResponseIsLoading,
  bulkCfaEdit,
  currentBulkEdit,
  handleBulkEdit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [disableCfa, setDisableCfa] = useState(false);
  const drawerConfig = useAppSelector(getConfigByDrawerKey('CFADrawer'));
  const [createCfaAPI, createCfaAPIResponse] = useCreateCfaMutation();

  const detailsInitialState = useMemo(() => {
    return {
      name: '',
      code: '',
      phone: '',
      email: '',
      address: '',
      pin: '',
      city: '',
      state: {
        label: '',
        value: '',
      },
      physicalAddress: '',
      country: 'IN',
      divisions: '',
      customers: '',
      businessPan: '',
      gstNumber: '',
      priceList: {
        code: '',
        name: '',
      },
    };
  }, []);

  const [cfaDetails, setCfaDetails] =
    useState<CfaFormDetails>(detailsInitialState);
  const [formEdited, setFormEdited] = useState(false);
  const [bulkEditRow, setBulkEditRow] =
    useState<CfaFormDetails>(currentBulkEdit);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });
  const [stateOptions, setStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);
  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();

  const workspaceId = useAppSelector(getWorkspaceId);

  const onOpenStatesDropdown = () => {
    getStatesAPI();
  };

  const onCloseAddCfaDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      getCfas();
    } else {
      setCfaDetails(detailsInitialState);
      if (bulkCfaEdit) {
        setBulkEditRow(detailsInitialState);
      }
    }
  };

  const onChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited(true);
    setCfaDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
    if (bulkCfaEdit) {
      setBulkEditRow((prevState: any) => {
        return {
          ...prevState,
          [name]: e.target.value,
        };
      });
    }
  };

  const handlePhoneBlur = (fieldName: string) => (fullPhoneNumber: string) => {
    setFormEdited(true);
    setCfaDetails((prevState) => {
      return {
        ...prevState,
        [fieldName]: fullPhoneNumber,
      };
    });
  };

  const dropdownOptions = {
    state: stateOptions,
  };

  const onChangeDropdown = (e: SelectChangeEvent<string>, name: string) => {
    //@ts-ignore
    const selectedDropdownOptions = dropdownOptions[name];
    let selectedOption = {
      label: '',
      value: '',
    };

    selectedDropdownOptions?.forEach(
      (option: { value: string; label: string }) => {
        if (option?.value === e.target.value) {
          selectedOption = option;
        }
      }
    );
    setFormEdited(true);
    setCfaDetails((prevState) => {
      return {
        ...prevState,
        [name]: selectedOption,
      };
    });
    if (bulkCfaEdit) {
      setBulkEditRow((prevState: any) => {
        return {
          ...prevState,
          [name]: selectedOption,
        };
      });
    }
  };

  const { tabs, inputValidator } = useDrawer({
    customSectionComponent: {
      priceList: (
        <PriceListDropdown
          screen="CFA"
          onChange={(e) => {
            setFormEdited(true);
            setCfaDetails((prevState) => {
              return {
                ...prevState,
                priceList: {
                  code: e?.id,
                  name: e?.title,
                },
              };
            });
          }}
          value={{
            id: cfaDetails?.priceList?.code || '',
            title: cfaDetails?.priceList?.name || '',
          }}
          priceListDisable={disableCfa}
        />
      ),
    },
    drawerConfig,
    onChange,
    formDetails: bulkCfaEdit ? bulkEditRow : cfaDetails,
    dropdownOptions: {
      state: dropdownOptions?.state,
    },
    onOpenDropdown: {
      state: onOpenStatesDropdown,
    },
    dropdownLoading: {
      state: getStatesAPIResponse?.isLoading,
    },
    onChangeDropdown: onChangeDropdown,
    tabIcons: [
      { icon: SVGS.Details, focused: SVGS.DetailsGreen },
      { icon: SVGS.OtherInfo, focused: SVGS.OtherInfoGreen },
    ],
    disabledInputs: {
      country: true,
    },
    onPhoneBlur: {
      phone: handlePhoneBlur('phone'),
    },
  });

  const onSave = () => {
    const validation = inputValidator();
    if (!validation?.isValid) {
      console.log('validation failed: ', validation);
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }
    let newCfa: CfaUpdateRequest = {
      supplierName: cfaDetails?.name ?? '',
      fulfillmentLocationCode: cfaDetails?.code ?? '',
      fulfillmentAddress: cfaDetails?.address ?? '',
      GSTNumber: cfaDetails?.gstNumber ?? '',
      businessPan: cfaDetails?.businessPan ?? '',
      postalCode: cfaDetails?.pin ?? '',
      stateCode: cfaDetails?.state?.value ?? '',
      country: 'IN',
      workspaceId: workspaceId ?? '',
      cityName: cfaDetails?.city ?? '',
      phone: cfaDetails?.phone ?? '',
      email: cfaDetails?.email ?? '',
      physicalAddress: {
        address1:
          typeof cfaDetails?.physicalAddress === 'string'
            ? cfaDetails?.physicalAddress
            : '',
      },
      priceListCode: cfaDetails?.priceList?.code ?? '',
    };

    if (cfaDetails?.id !== '') {
      newCfa = {
        id: cfaDetails?.id,
        ...newCfa,
      };
    }

    createCfaAPI({
      workspaceId: workspaceId,
      body: Object.fromEntries(
        Object.entries(newCfa).filter(([, v]) => !isEmpty(v))
      ) as CfaUpdateRequest,
    });
  };

  const onBulkEditSave = () => {
    const validation = inputValidator();
    if (!validation?.isValid) {
      console.log('validation failed: ', validation);
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }
    const editedCfa: any = {
      id: bulkEditRow?.id,
      cfaName: bulkEditRow?.name,
      cfaCode: bulkEditRow?.code,
      fulfillmentAddress: bulkEditRow?.address,
      GSTNumber: bulkEditRow?.gstNumber,
      businessPan: bulkEditRow?.businessPan,
      pinCode: bulkEditRow?.pin,
      state: bulkEditRow?.state,
      country: bulkEditRow?.country,
      city: bulkEditRow?.city,
      mobileNumber: bulkEditRow?.phone ?? '',
      email: bulkEditRow?.email ?? '',
    };
    handleBulkEdit && handleBulkEdit(editedCfa);
    onCloseAddCfaDrawer(true);
    setFormEdited(false);
  };

  useEffect(() => {
    if (cfaResponse && isOpenDrawer.type === 'edit') {
      setStateOptions([
        {
          value: cfaResponse?.state?.stateCode ?? '',
          label: cfaResponse?.state?.name ?? '',
        },
      ]);
      setCfaDetails((prevState) => ({
        ...prevState,
        name: cfaResponse?.supplierName,
        code: cfaResponse?.fulfillmentLocationCode,
        phone: cfaResponse?.phone,
        email: cfaResponse?.email,
        address: cfaResponse?.fulfillmentAddress,
        pin: cfaResponse?.postalCode,
        city: cfaResponse?.cityName ?? '',
        state: {
          label: cfaResponse?.state?.name ?? '',
          value: cfaResponse?.state?.stateCode ?? '',
        },
        country: 'IN',
        divisions: cfaResponse?.numberOfDivisions?.toString() ?? '',
        customers: cfaResponse?.numberOfCustomers?.toString() ?? '',
        businessPan: cfaResponse?.businessPan,
        gstNumber: cfaResponse?.GSTNumber,
        id: cfaResponse?.id,
        physicalAddress: cfaResponse?.physicalAddress?.address1 ?? '',
        priceList: {
          ...prevState?.priceList,
          code: cfaResponse?.priceLists?.[0]?.id || '',
          name: cfaResponse?.priceLists?.[0]?.name || '',
        },
      }));
      setDisableCfa(cfaResponse?.priceLists?.[0]?.id ? true : false);
    }
  }, [cfaResponse, getCfaResponseIsLoading]);

  useEffect(() => {
    setStateOptions([currentBulkEdit?.state]);
    if (bulkCfaEdit) {
      setBulkEditRow({
        id: currentBulkEdit?.id,
        name: currentBulkEdit?.name,
        code: currentBulkEdit?.code,
        phone: currentBulkEdit?.phone,
        email: currentBulkEdit.email,
        address: currentBulkEdit?.address,
        pin: currentBulkEdit?.pin,
        city: currentBulkEdit?.city,
        state: currentBulkEdit.state,
        country: currentBulkEdit?.country,
        divisions: currentBulkEdit?.divisions ?? '',
        customers: currentBulkEdit?.customers ?? '',
        businessPan: currentBulkEdit?.businessPan ?? '',
        gstNumber: currentBulkEdit?.gstNumber ?? '',
        physicalAddress: currentBulkEdit?.physicalAddress ?? '',
      });
    }
  }, [bulkCfaEdit, currentBulkEdit]);

  useEffect(() => {
    if (getStatesAPIResponse?.isSuccess) {
      let list: {
        value: string;
        label: string;
      }[] = [];
      getStatesAPIResponse?.data?.forEach((state) => {
        if (state?.name && state?.stateCode) {
          list.push({
            label: state?.name,
            value: state?.stateCode,
          });
        }
      });
      setStateOptions(list);
    }
  }, [getStatesAPIResponse]);

  useEffect(() => {
    if (createCfaAPIResponse?.isSuccess) {
      if (
        (createCfaAPIResponse?.data as any)?.status === 'created' ||
        (createCfaAPIResponse?.data as any)?.status === 'updated'
      ) {
        if (cfaDetails?.id) {
          dispatch(
            showToast({
              message: 'CFA details updated!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        } else {
          dispatch(
            showToast({
              message: 'CFA created successfully!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        }
        onCloseAddCfaDrawer(true);
        setFormEdited(false);
      }
    } else if (createCfaAPIResponse?.isError) {
      setErrorModal({
        show: true,
        message: (createCfaAPIResponse?.error as any)?.data?.message,
      });
    }
  }, [createCfaAPIResponse]);

  return (
    <>
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddCfaDrawer}
        type={isOpenDrawer?.type}
        isLoading={getCfaResponseIsLoading}
        isError={false}
        btnIsLoading={createCfaAPIResponse?.isLoading}
        btnText={createCfaAPIResponse?.isLoading ? 'Please Wait...' : 'Save'}
        isBtnDisabled={!formEdited}
        onSubmit={bulkCfaEdit ? onBulkEditSave : onSave}
        tabs={tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName="CFA"
      />
      <WarningModal
        open={errorModal.show}
        onClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        heading={cfaDetails?.id ? 'CFA Update Failed!' : 'CFA Creation Failed!'}
        content={errorModal.message}
        cancelButton={{
          text: 'Discard',
          onPress: () => {
            setErrorModal({
              show: false,
              message: '',
            });
            onCloseAddCfaDrawer(false);
            setFormEdited(false);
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
  );
};
