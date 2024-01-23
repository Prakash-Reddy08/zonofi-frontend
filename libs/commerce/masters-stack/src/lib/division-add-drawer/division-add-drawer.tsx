import { SelectChangeEvent } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  DivisionFormDetails,
  HeadDivisionFormDetails,
  dispatch,
  getConfigByDrawerKey,
  getPrincipalWorkspaceDetails,
  getWorkspace,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useCreateHeadDivisionMutation,
  useCreateOrUpdateDivisionMutation,
  useLazyGetHeadDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import {
  AllInclusiveDrawer,
  ErrorVariants,
  Modal,
  WarningModal,
} from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';

interface isOpenDrawerProps {
  open: boolean;
  type: 'edit' | 'details' | 'new';
}

interface DivisionAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
  getDivisions: () => any;
  getHeadDivisions: () => any;
  selectedTab: number;
  selectedDivisionDetails: any;
}

export const DivisionAddDrawer: React.FC<any> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getDivisions,
  getHeadDivisions,
  selectedTab,
  selectedDivisionDetails,
}: DivisionAddDrawerProps) => {
  const [headDivisionDetails, setHeadDivisionDetails] =
    useState<HeadDivisionFormDetails>({
      name: '',
      code: '',
    });
  const [divisionDetails, setDivisionDetails] = useState<DivisionFormDetails>({
    name: '',
    code: '',
    headDivision: {
      label: '',
      value: '',
    },
  });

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
    setHeadDivisionDetails((prevState: any) => {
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
    setDivisionDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const headDivisiondrawer = useDrawer({
    drawerConfig: headDivisionDrawerConfig,
    onChange: onChangeHeadDivision,
    formDetails: headDivisionDetails,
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
    setDivisionDetails((prevState) => {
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
    formDetails: divisionDetails,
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
    customOptionsComponent: {
      // headDivision: (option) => (
      //   <AvatarNameStatus
      //     companyName={option}
      //     profilePic={undefined}
      //     status={undefined}
      //     onClick={() => {}}
      //     isHyperLink={false}
      //     textOverflowLimit={40}
      //     rootStyle={{
      //       display: 'flex',
      //       flexDirection: 'row',
      //       alignItems: 'center',
      //     }}
      //   />
      // ),
    },
  });

  const onCloseAddDivisionDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      if (selectedTab === 0) {
        getHeadDivisions();
      } else {
        getDivisions();
      }
    } else {
      setDivisionDetails({
        name: '',
        code: '',
        headDivision: {
          label: '',
          value: '',
        },
      });
      setHeadDivisionDetails({
        name: '',
        code: '',
      });
    }
  };

  const onSubmitDivision = () => {
    createOrUpdateDivisionAPI({
      workspaceId: selectedPrincipal?.sellerId,
      body: {
        name: divisionDetails?.name,
        companyCode: companyCode,
        code: divisionDetails?.code,
        headDivisionCode: divisionDetails?.headDivision?.value,
      },
    });
  };

  const onSubmitHeadDivision = () => {
    createHeadDivisionAPI({
      workspaceId: selectedPrincipal?.sellerId,
      body: {
        name: headDivisionDetails?.name,
        code: headDivisionDetails?.code,
        companyCode: companyCode,
      },
    });
  };

  useEffect(() => {
    if (selectedDivisionDetails) {
      setDivisionDetails({
        ...selectedDivisionDetails,
      });
    }
  }, [selectedDivisionDetails]);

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
    if (createOrUpdateDivisionAPIResponse?.isSuccess) {
      if (
        (createOrUpdateDivisionAPIResponse?.data as any)?.status === 'created'
      ) {
        if (divisionDetails?.id) {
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
      if ((createHeadDivisionAPIResponse?.data as any)?.status === 'created') {
        // if (divisionDetails?.id) {
        //   dispatch(
        //     showToast({
        //       message: 'Division details updated!',
        //       type: ErrorVariants.SUCCESS,
        //       canDisplay: true,
        //       responseStatus: 'Success',
        //     })
        //   );
        // } else {
        dispatch(
          showToast({
            message: 'Head Division created successfully!',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
        // }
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

  console.log('divisionDetails: ', divisionDetails);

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
        isBtnDisabled={false}
        onSubmit={selectedTab === 0 ? onSubmitHeadDivision : onSubmitDivision}
        tabs={selectedTab === 0 ? headDivisiondrawer.tabs : divisiondrawer.tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName={selectedTab === 0 ? 'Head Division' : 'Division'}
      />
      <Modal
        open={errorModal.show}
        onClickClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        modalContent={
          <WarningModal
            title={
              divisionDetails?.id
                ? 'Division Update Failed!'
                : 'Division Creation Failed!'
            }
            description={errorModal.message}
            btnLeftText={'Discard'}
            btnLeftOnClick={() => {
              setErrorModal({
                show: false,
                message: '',
              });
              onCloseAddDivisionDrawer(false);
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
        }
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </>
  );
};
