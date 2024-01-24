import { SVGS } from '@zonofi/commerce-design-system';
import {
  CfaFormDetails,
  CustomerFormDetails,
  LocationDetails,
  getConfigByDrawerKey,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useCreateCfaMutation,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import { AllInclusiveDrawer, ThemeContext, WarningModal } from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';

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
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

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
      country: '',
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

  const onCloseAddCfaDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      // getProducts();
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

  const { tabs } = useDrawer({
    drawerConfig,
    onChange,
    formDetails: cfaDetails,
    tabIcons: [
      { icon: SVGS.Details, focused: SVGS.DetailsGreen },
      { icon: SVGS.OtherInfo, focused: SVGS.OtherInfoGreen },
    ],
  });

  const onSave = () => {
    createCfaAPI({
      workspaceId: selectedPrincipal?.sellerId,
      body: {
        supplierName: cfaDetails?.name,
        fulfillmentLocationCode: cfaDetails?.code,
        fulfillmentAddress: cfaDetails?.address,
        GSTNumber: cfaDetails?.gstNumber,
        businessPan: cfaDetails?.businessPan,
        postalCode: cfaDetails?.pin,
        stateId: cfaDetails?.state?.value,
        country: cfaDetails?.country,
      },
    });
  };

  useEffect(() => {
    if (cfaResponse) {
      setCfaDetails({
        name: cfaResponse?.supplierName,
        code: cfaResponse?.fulfillmentLocationCode,
        phone: cfaResponse?.phone,
        email: cfaResponse?.email,
        address: cfaResponse?.fulfillmentAddress,
        pin: cfaResponse?.postalCode,
        city: cfaResponse?.city?.name,
        state: {
          label: cfaResponse?.state?.name ?? '',
          value: cfaResponse?.state?.stateCode ?? '',
        },
        country: cfaResponse?.country,
        divisions: cfaResponse?.numberOfDivisions?.toString() ?? '',
        customers: cfaResponse?.numberOfCustomers?.toString() ?? '',
        businessPan: cfaResponse?.businessPan,
        gstNumber: cfaResponse?.businessPan,
        id: cfaResponse?.id,
      });
    }
  }, [cfaResponse]);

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
        title={
          cfaDetails?.id
            ? 'Customer Update Failed!'
            : 'Customer Creation Failed!'
        }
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
