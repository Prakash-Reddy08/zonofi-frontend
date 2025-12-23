import React, { useEffect, useState } from 'react';
import { ScreenWrapper } from '../../layout';
import {
  AssignDivisionModal,
  CFACard,
  CommonButton,
  FIELD_OPS_ROUTES,
  NetworkStatus,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import './add-cfa-screen.scss';
import {
  CfaData,
  clearCfaDivisions,
  clearSelectedCfas,
  dispatch,
  ErrorVariants,
  getCfaPayload,
  getDivisionsByCfaId,
  getNewCustomerPayload,
  getSearchKey,
  getSelectedCfas,
  getWorkspace,
  NewCustomerPayload,
  SelectedCfa,
  showToast,
  updateSelectedCfa,
  useAppSelector,
  useCreateNewCustomerMutation,
  useLazyGetCfaListQuery,
} from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { appendCountryCode } from '@zonofi/common';

const hasRequiredKeys = (payload: NewCustomerPayload) =>
  !!(
    payload?.customerName &&
    payload?.mobileNumber &&
    payload?.firmName &&
    payload?.address
  );

export const AddCfaScreen: React.FC = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const searchedKey = useAppSelector(getSearchKey) ?? '';
  const selectedCfas = useAppSelector(getSelectedCfas);
  const newCustomerPayload = useAppSelector(getNewCustomerPayload);
  const cfaPayload = useAppSelector(getCfaPayload);

  const [showSearch, setShowSearch] = useState(false);
  const [cfasData, setCfasData] = useState<CfaData[]>([]);
  const [showDivisionModal, setShowDivisionModal] = useState(false);
  const [currentSelectedCfa, setCurrentSelectedCfa] = useState<SelectedCfa>();

  const [fetchCFAsList, fetchCFAsListResponse] = useLazyGetCfaListQuery();
  const [createCustomer, createCustomerResponse] =
    useCreateNewCustomerMutation();

  useEffect(() => {
    if (workspace?.id) {
      fetchCFAsList({
        workspaceId: workspace.id,
        ...(searchedKey.length > 2 && { searchKey: searchedKey }),
      });
    }
  }, [searchedKey]);

  useEffect(() => {
    return () => {
      dispatch(clearCfaDivisions());
      dispatch(clearSelectedCfas());
    };
  }, []);

  useEffect(() => {
    if (fetchCFAsListResponse.isSuccess && fetchCFAsListResponse.data?.cfas) {
      setCfasData(fetchCFAsListResponse.data.cfas);
    }
  }, [fetchCFAsListResponse]);

  const onCfaSelect = (cfa: CfaData) => {
    dispatch(
      updateSelectedCfa({
        id: cfa.id,
        cfaName: cfa.supplierName,
        cfaCode: cfa.fulfillmentLocationCode,
      })
    );
  };

  const onEditOrAssignPress = (cfa: CfaData) => {
    setCurrentSelectedCfa({
      id: cfa.id,
      cfaName: cfa.supplierName,
      cfaCode: cfa.fulfillmentLocationCode,
    });
    setShowDivisionModal(true);
  };

  const assignedCfaCount = useAppSelector((state) =>
    selectedCfas.reduce((count, cfa) => {
      const divisions = getDivisionsByCfaId(state, cfa.id);
      return divisions?.length ? count + 1 : count;
    }, 0)
  );

  const onAssignCfaPress = () => {
    if (!hasRequiredKeys(newCustomerPayload)) return;
    console.log('cfaPayload=--==--=<>>', cfaPayload);
    createCustomer({
      senderWorkspaceId: workspace?.id,
      phone: appendCountryCode(newCustomerPayload.mobileNumber),
      customerDetails: {
        name: newCustomerPayload.customerName,
        companyName: newCustomerPayload.firmName,
        telephone: appendCountryCode(newCustomerPayload.mobileNumber),
        customerCode: newCustomerPayload.customerCode,
        importSource: 'manual',
        ...(newCustomerPayload?.emailId && {
          email: newCustomerPayload.emailId,
        }),
        ...(newCustomerPayload?.address && {
          physicalAddress: { address1: newCustomerPayload?.address },
        }),
        ...(newCustomerPayload?.isSameAddress && {
          shippingAddress: {
            shippingAddress1: newCustomerPayload?.address,
            countryCode: 'IN',
          },
        }),
      },
      cfa: cfaPayload,
    });
  };

  useEffect(() => {
    if (createCustomerResponse.isSuccess && createCustomerResponse.data?.data) {
      navigate(FIELD_OPS_ROUTES.ASSIGN_ROUTES);
      setTimeout(() => {
        dispatch(
          showToast({
            message: `${assignedCfaCount} CFAs assigned`,
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      }, 100);
    }
    if (createCustomerResponse.isError) {
      dispatch(
        showToast({
          message: 'Failed to create new customer',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [createCustomerResponse]);

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Add CFA',
          subtitle: workspace?.spaceName || '-',
          leftIcon: {
            onPress: () => navigate(-1),
          },
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
          ],
          search: {
            enabled: showSearch,
            placeholderText: 'Search for CFAs',
            onSearchAction: () => setShowSearch(false),
          },
        }}
        showSteps
        stepsProps={{ currentStep: 2 }}
      >
        <div className="add-cfa-screen">
          <div className="cfas-list__container">
            {cfasData.map((cfa) => (
              <CFACard
                key={cfa.id}
                data={cfa}
                onCfaSelect={onCfaSelect}
                onAssignDivisions={onEditOrAssignPress}
                onEditPress={onEditOrAssignPress}
              />
            ))}
          </div>

          {assignedCfaCount > 0 && (
            <div className="bottom-button--container">
              <CommonButton
                text={`Assign ${assignedCfaCount} CFA`}
                onPress={onAssignCfaPress}
                buttonStyle="bottom-button--container-view"
                spinnerColor="white"
                spinnerSize={20}
                loading={createCustomerResponse?.isLoading}
              />
            </div>
          )}
        </div>
      </ScreenWrapper>
      <AssignDivisionModal
        open={showDivisionModal}
        onClose={() => setShowDivisionModal(false)}
        currentSelectedCfa={currentSelectedCfa}
      />
    </>
  );
};
