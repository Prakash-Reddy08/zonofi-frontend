import { SelectChangeEvent } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  DivisionFormDetails,
  getConfigByDrawerKey,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useCreateOrUpdateDivisionMutation,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import { AllInclusiveDrawer, Modal, WarningModal } from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';

interface isOpenDrawerProps {
  open: boolean;
  type: 'edit' | 'details' | 'new';
}

interface DivisionAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
  selectedTab: number;
  selectedDivisionDetails: any;
}

export const DivisionAddDrawer: React.FC<any> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  selectedTab,
  selectedDivisionDetails,
}: DivisionAddDrawerProps) => {
  const [headDivisionDetails, setHeadDivisionDetails] = useState<any>({
    name: '',
    code: '',
    companyCode: '',
  });
  const [divisionDetails, setDivisionDetails] = useState<DivisionFormDetails>({
    name: '',
    code: '',
    headDivision: '',
  });

  const [createOrUpdateDivisionAPI, createOrUpdateDivisionAPIResponse] =
    useCreateOrUpdateDivisionMutation();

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

  const divisiondrawer = useDrawer({
    drawerConfig: divisionDrawerConfig,
    onChange: onChangeDivision,
    onChangeDropdown: onChangeDivision,
    onChangeCheckboxDropdown: onChangeDivision,
    formDetails: divisionDetails,
    tabIcons: [
      { icon: SVGS.Details, focused: SVGS.DetailsGreen },
      { icon: SVGS.OtherInfo, focused: SVGS.OtherInfoGreen },
    ],
    dropdownOptions: {
      headDivision: ['Cross Div Pharma', 'Common Division CHC'],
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

  console.log('divisionDetails: ', divisionDetails);

  const onCloseAddDivisionDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      // getDivisions();
    } else {
      setDivisionDetails({
        name: '',
        code: '',
        headDivision: '',
      });
      setHeadDivisionDetails({});
    }
  };

  const drawerName = useMemo(() => {
    return selectedTab === 0 ? 'Head Division' : 'Division';
  }, [selectedTab]);

  const onSubmitDivision = () => {
    createOrUpdateDivisionAPI({
      code: divisionDetails?.code,
      headDivisionCode: divisionDetails?.headDivision,
      name: divisionDetails?.name,
      companyCode: companyCode,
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
    if (createOrUpdateDivisionAPIResponse?.isSuccess) {
      //   if (createOrUpdateDivisionAPIResponse?.data?.message === 'success') {
      //     if (divisionDetails?.id) {
      //       dispatch(
      //         showToast({
      //           message: 'Division details updated!',
      //           type: ErrorVariants.SUCCESS,
      //           canDisplay: true,
      //           responseStatus: 'Success',
      //         })
      //       );
      //     } else {
      //       dispatch(
      //         showToast({
      //           message: 'Division created successfully!',
      //           type: ErrorVariants.SUCCESS,
      //           canDisplay: true,
      //           responseStatus: 'Success',
      //         })
      //       );
      //     }
      //     onCloseAddDivisionDrawer(true);
      //     setFormEdited(false);
      //   }
    } else if (createOrUpdateDivisionAPIResponse?.isError) {
      setErrorModal({
        show: true,
        message: (createOrUpdateDivisionAPIResponse?.error as any)?.data
          ?.message,
      });
    }
  }, [createOrUpdateDivisionAPIResponse]);

  return (
    <>
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddDivisionDrawer}
        type={isOpenDrawer?.type}
        isLoading={false}
        isError={false}
        btnIsLoading={false}
        btnText={false ? 'Please Wait...' : 'Save'}
        isBtnDisabled={false}
        onSubmit={selectedTab === 0 ? () => {} : onSubmitDivision}
        tabs={selectedTab === 0 ? headDivisiondrawer.tabs : divisiondrawer.tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName={drawerName}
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
