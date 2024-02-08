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
  showToast,
  useAppSelector,
  useCreateCfaMutation,
  useLazyGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import {
  AllInclusiveDrawer,
  ErrorVariants,
  ThemeContext,
  WarningModal,
} from '@zonofi/shared';

interface isOpenDrawerProps {
  open: boolean;
  type: 'edit' | 'details' | 'new';
}

interface CfaAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
  getCfas: () => any;
  cfaResponse: LocationDetails;
  getCfaResponseIsLoading: boolean;
}

export const CfaAddDrawer: React.FC<CfaAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getCfas,
  cfaResponse,
  getCfaResponseIsLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
      country: 'IN',
      divisions: '',
      customers: '',
      businessPan: '',
      gstNumber: '',
    };
  }, []);

  const [cfaDetails, setCfaDetails] =
    useState<CfaFormDetails>(detailsInitialState);
  const [formEdited, setFormEdited] = useState(false);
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
  };

  const { tabs } = useDrawer({
    drawerConfig,
    onChange,
    formDetails: cfaDetails,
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
  });

  const onSave = () => {
    let newCfa: CfaUpdateRequest = {
      supplierName: cfaDetails?.name,
      fulfillmentLocationCode: cfaDetails?.code,
      fulfillmentAddress: cfaDetails?.address,
      GSTNumber: cfaDetails?.gstNumber,
      businessPan: cfaDetails?.businessPan,
      postalCode: cfaDetails?.pin,
      stateCode: cfaDetails?.state?.value,
      country: 'IN',
      workspaceId: workspaceId,
      cityName: cfaDetails?.city,
      phone: cfaDetails?.phone ?? '',
      email: cfaDetails?.email ?? '',
    };

    if (cfaDetails?.id !== '') {
      newCfa = {
        id: cfaDetails?.id,
        ...newCfa,
      };
    }

    createCfaAPI({
      workspaceId: workspaceId,
      body: newCfa,
    });
  };

  useEffect(() => {
    if (cfaResponse) {
      setStateOptions([
        {
          value: cfaResponse?.state?.stateCode ?? '',
          label: cfaResponse?.state?.name ?? '',
        },
      ]);
      setCfaDetails({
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
      });
    }
  }, [cfaResponse, getCfaResponseIsLoading]);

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
        isBtnDisabled={false}
        onSubmit={onSave}
        tabs={tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName="CFA"
      />
      <WarningModal
        show={errorModal.show}
        onClickClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        title={cfaDetails?.id ? 'CFA Update Failed!' : 'CFA Creation Failed!'}
        description={errorModal.message}
        btnLeftText={'Discard'}
        btnLeftOnClick={() => {
          setErrorModal({
            show: false,
            message: '',
          });
          onCloseAddCfaDrawer(false);
          setFormEdited(false);
        }}
        btnRightText={'Continue Editing'}
        btnRightOnClick={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
      />
    </>
  );
};
