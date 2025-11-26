import { SelectChangeEvent } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  Division,
  DivisionFormDetails,
  HeadDivision,
  HeadDivisionFormDetails,
  dispatch,
  getConfigByDrawerKey,
  getPrincipalWorkspaceDetails,
  getWorkspace,
  isOpenDrawerProps,
  showToast,
  useAppSelector,
  useCreateHeadDivisionMutation,
  useCreateOrUpdateDivisionMutation,
  useLazyGetHeadDivisionsQuery,
  ErrorVariants,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import { AllInclusiveDrawer, WarningModal } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';

interface DivisionAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
  getDivisions: () => any;
  getHeadDivisions: () => any;
  selectedTab: number;
  selectedDivisionDetails: Division | undefined;
  selectedHeadDivisionDetails: HeadDivision | undefined;
  resetSelected: () => any;
  bulkDivisionEdit?: boolean;
  bulkDivisionData?: any;
  handleBulkEdit?: (data: any) => void;
}

export const DivisionAddDrawer: React.FC<DivisionAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getDivisions,
  getHeadDivisions,
  selectedTab,
  selectedDivisionDetails,
  selectedHeadDivisionDetails,
  resetSelected,
  bulkDivisionEdit,
  bulkDivisionData,
  handleBulkEdit,
}: DivisionAddDrawerProps) => {
  const [activeHeadDivision, setActiveHeadDivision] =
    useState<HeadDivisionFormDetails>({
      name: '',
      code: '',
    });

  const [activeDivision, setActiveDivision] = useState<DivisionFormDetails>({
    name: '',
    code: '',
    headDivision: {
      label: '',
      value: '',
    },
  });

  const [bulkDivisionRow, setBulkDivisionRow] = useState<any>(bulkDivisionData);

  const [createOrUpdateDivisionAPI, createOrUpdateDivisionAPIResponse] =
    useCreateOrUpdateDivisionMutation();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();
  const [createHeadDivisionAPI, createHeadDivisionAPIResponse] =
    useCreateHeadDivisionMutation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const headDivisionDrawerConfig = useAppSelector(
    getConfigByDrawerKey('HeadDivisionDrawer')
  );
  const divisionDrawerConfig = useAppSelector(
    getConfigByDrawerKey('DivisionDrawer')
  );
  const companyCode = useAppSelector(getWorkspace)?.code;

  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });
  const [headDivisionOptions, setHeadDivisionOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);

  const onOpenHeadDivisionDropdown = () => {
    listHeadDivisionAPI(selectedPrincipal.sellerId);
  };

  const onChangeHeadDivision = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited(true);
    setActiveHeadDivision((prevState: any) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
    setBulkDivisionRow((prevState: any) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const onChangeDivision = (
    e:
      | React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
      | SelectChangeEvent<string>,
    name: string
  ) => {
    setFormEdited(true);
    setActiveDivision((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
    setBulkDivisionRow((prevState: any) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const headDivisiondrawer = useDrawer({
    drawerConfig: headDivisionDrawerConfig,
    onChange: onChangeHeadDivision,
    formDetails: bulkDivisionEdit ? bulkDivisionRow : activeHeadDivision,
    tabIcons: [
      { icon: SVGS.Details, focused: SVGS.DetailsGreen },
      { icon: SVGS.OtherInfo, focused: SVGS.OtherInfoGreen },
    ],
  });

  const dropdownOptions = {
    headDivision: headDivisionOptions,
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
    setActiveDivision((prevState) => {
      return {
        ...prevState,
        [name]: selectedOption,
      };
    });
    setBulkDivisionRow((prevState: any) => {
      return {
        ...prevState,
        [name]: selectedOption,
      };
    });
  };

  const divisiondrawer = useDrawer({
    drawerConfig: divisionDrawerConfig,
    onChange: onChangeDivision,
    onChangeDropdown: onChangeDropdown,
    onChangeCheckboxDropdown: onChangeDivision,
    formDetails: bulkDivisionEdit ? bulkDivisionRow : activeDivision,
    tabIcons: [
      { icon: SVGS.Details, focused: SVGS.DetailsGreen },
      { icon: SVGS.OtherInfo, focused: SVGS.OtherInfoGreen },
    ],
    dropdownOptions: {
      headDivision: headDivisionOptions,
    },
    onOpenDropdown: {
      headDivision: onOpenHeadDivisionDropdown,
    },
    dropdownLoading: {
      headDivision: listHeadDivisionAPIResponse?.isLoading,
    },
  });

  const onCloseAddDivisionDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    resetSelected();
    if (refreshList) {
      if (selectedTab === 0) {
        getHeadDivisions();
      } else {
        getDivisions();
      }
    } else {
      setActiveDivision({
        name: '',
        code: '',
        headDivision: {
          label: '',
          value: '',
        },
      });
      setActiveHeadDivision({
        name: '',
        code: '',
      });
      setBulkDivisionRow({
        name: '',
        code: '',
        headDivision: {
          label: '',
          value: '',
        },
      });
    }
  };

  const onSubmitDivision = () => {
    const validation =
      selectedTab === 1
        ? divisiondrawer?.inputValidator()
        : headDivisiondrawer?.inputValidator();
    if (!validation?.isValid) {
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }
    let body: any = {
      name: activeDivision?.name,
      companyCode: companyCode,
      code: activeDivision?.code,
      headDivisionCode: activeDivision?.headDivision?.value,
    };

    if (activeDivision?.id !== '') {
      body = {
        ...body,
        id: activeDivision?.id,
      };
    }

    createOrUpdateDivisionAPI({
      workspaceId: selectedPrincipal?.sellerId,
      body: body,
    });
  };

  const onSubmitHeadDivision = () => {
    const validation = headDivisiondrawer?.inputValidator();
    if (!validation?.isValid) {
      console.log('validation failed: ', validation);
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }
    let body: any = {
      name: activeHeadDivision?.name,
      code: activeHeadDivision?.code,
      companyCode: companyCode,
      workspaceId: selectedPrincipal?.sellerId,
    };

    if (activeHeadDivision?.id !== '') {
      body = {
        ...body,
        id: activeHeadDivision?.id,
      };
    }

    createHeadDivisionAPI({
      workspaceId: selectedPrincipal?.sellerId,
      body: body,
    });
  };

  const onSubmitBulkEdit = () => {
    const validation =
      selectedTab === 1
        ? divisiondrawer?.inputValidator()
        : headDivisiondrawer?.inputValidator();
    if (!validation?.isValid) {
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }
    const obj =
      selectedTab === 1
        ? {
            id: bulkDivisionRow?.id,
            divisionName: bulkDivisionRow?.name,
            divisionCode: bulkDivisionRow?.code,
            headDivisionName: bulkDivisionRow?.headDivision,
          }
        : {
            id: bulkDivisionRow?.id,
            headDivisionName: bulkDivisionRow?.name
              ? bulkDivisionRow?.name
              : '',
            headDivisionCode: bulkDivisionRow?.code,
          };
    handleBulkEdit && handleBulkEdit(obj);
    onCloseAddDivisionDrawer(true);
    setFormEdited(false);
  };

  useEffect(() => {
    if (selectedDivisionDetails) {
      setHeadDivisionOptions([
        {
          label: selectedDivisionDetails?.headDivision?.name ?? '',
          value: selectedDivisionDetails?.headDivision?.code ?? '',
        },
      ]);
      setActiveDivision({
        id: selectedDivisionDetails?.id,
        name: selectedDivisionDetails?.name,
        code: selectedDivisionDetails?.code,
        headDivision: {
          label: selectedDivisionDetails?.headDivision?.name ?? '',
          value: selectedDivisionDetails?.headDivision?.code ?? '',
        },
      });
    }
  }, [selectedDivisionDetails]);

  useEffect(() => {
    if (selectedHeadDivisionDetails) {
      setActiveHeadDivision({
        id: selectedHeadDivisionDetails?.id,
        name: selectedHeadDivisionDetails?.name,
        code: selectedHeadDivisionDetails?.code,
      });
    }
  }, [selectedHeadDivisionDetails]);

  useEffect(() => {
    if (listHeadDivisionAPIResponse?.isSuccess) {
      const headDivisionList = listHeadDivisionAPIResponse?.data?.map(
        (headDivision) => {
          return { value: headDivision?.code, label: headDivision?.name };
        }
      );
      setHeadDivisionOptions((prevState) => {
        return headDivisionList;
      });
    }
  }, [listHeadDivisionAPIResponse]);

  useEffect(() => {
    if (selectedTab === 1) {
      setHeadDivisionOptions([bulkDivisionData?.headDivision]);
    }
    setBulkDivisionRow(bulkDivisionData);
  }, [bulkDivisionData]);

  useEffect(() => {
    if (createOrUpdateDivisionAPIResponse?.isSuccess) {
      if (
        (createOrUpdateDivisionAPIResponse?.data as any)?.status ===
          'created' ||
        (createOrUpdateDivisionAPIResponse?.data as any)?.status === 'updated'
      ) {
        if (activeDivision?.id) {
          dispatch(
            showToast({
              message: 'Division details updated!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        } else {
          dispatch(
            showToast({
              message: 'Division created successfully!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        }
        onCloseAddDivisionDrawer(true);
        setFormEdited(false);
      }
    } else if (createOrUpdateDivisionAPIResponse?.isError) {
      setErrorModal({
        show: true,
        message: (createOrUpdateDivisionAPIResponse?.error as any)?.data
          ?.message,
      });
    }
  }, [createOrUpdateDivisionAPIResponse]);

  useEffect(() => {
    if (createHeadDivisionAPIResponse?.isSuccess) {
      if (
        (createHeadDivisionAPIResponse?.data as any)?.status === 'created' ||
        (createHeadDivisionAPIResponse?.data as any)?.status === 'updated'
      ) {
        if (activeHeadDivision?.id) {
          dispatch(
            showToast({
              message: 'Header Division details updated!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        } else {
          dispatch(
            showToast({
              message: 'Header Division created successfully!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        }
        onCloseAddDivisionDrawer(true);
        setFormEdited(false);
      }
    } else if (createHeadDivisionAPIResponse?.isError) {
      setErrorModal({
        show: true,
        message: (createOrUpdateDivisionAPIResponse?.error as any)?.data
          ?.message,
      });
    }
  }, [createHeadDivisionAPIResponse]);

  return (
    <>
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddDivisionDrawer}
        type={isOpenDrawer?.type}
        isLoading={false}
        isError={false}
        btnIsLoading={
          (createOrUpdateDivisionAPIResponse?.isLoading ||
            createHeadDivisionAPIResponse?.isLoading) ??
          false
        }
        btnText={
          createOrUpdateDivisionAPIResponse?.isLoading ||
          createHeadDivisionAPIResponse?.isLoading
            ? 'Please Wait...'
            : 'Save'
        }
        isBtnDisabled={!formEdited}
        onSubmit={
          bulkDivisionEdit
            ? onSubmitBulkEdit
            : selectedTab === 0
              ? onSubmitHeadDivision
              : onSubmitDivision
        }
        tabs={selectedTab === 0 ? headDivisiondrawer.tabs : divisiondrawer.tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName={selectedTab === 0 ? 'Head Division' : 'Division'}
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
          activeDivision?.id
            ? 'Division Update Failed!'
            : 'Division Creation Failed!'
        }
        content={errorModal.message}
        cancelButton={{
          text: 'Discard',
          onPress: () => {
            setErrorModal({
              show: false,
              message: '',
            });
            onCloseAddDivisionDrawer(false);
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
