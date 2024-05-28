import {
  getConfigByDrawerKey,
  getWorkspaceId,
  useAppSelector,
  useCreateCustomerThreadMutation,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import { AllInclusiveDrawer, Strings, WarningModal } from '@zonofi/shared';
import * as React from 'react';

interface ThreadNewCustomerProps {
  isOpen: boolean;
  onClose: () => void;
  setSearchText: () => void;
}

interface FormDetails {
  mobile: string;
  firmName: string;
  customerName: string;
  customerCode: string;
}

export const ThreadNewCustomerDrawer = (props: ThreadNewCustomerProps) => {
  const { isOpen, onClose, setSearchText } = props;
  const [createCustomerThread, response] = useCreateCustomerThreadMutation();

  // Initial state for the form details
  const initialState: FormDetails = React.useMemo(() => {
    return {
      mobile: '',
      firmName: '',
      customerName: '',
      customerCode: '',
    };
  }, []);

  const [errorModal, setErrorModal] = React.useState<{
    show: boolean;
    message: string;
  }>({
    show: false,
    message: '',
  });
  const [formEdited, setFormEdited] = React.useState(false);
  const [newMemberDetails, setNewMemberDetails] =
    React.useState<FormDetails>(initialState);
  const workSpaceId = useAppSelector(getWorkspaceId);

  // onChange function for the inputs
  const onChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited(true);
    setNewMemberDetails((prevState) => {
      return { ...prevState, [name]: e.target.value };
    });
  };

  React.useEffect(() => {
    console.log("🚀 ~ React.useEffect ~ response:", response);
    // if (response?.error) {
    //   setErrorModal({
    //     show: true,
    //     message: (response?.error as any)?.data?.message || '',
    //   });
    // }
  }, [response]);

  // getting the drawerConfig
  const drawerConfig = useAppSelector(
    getConfigByDrawerKey('ThreadNewCustomerConfig')
  );

  const { tabs, inputValidator } = useDrawer({
    drawerConfig,
    onChange,
    formDetails: newMemberDetails,
  });

  const onFormSubmit = () => {
    const validation = inputValidator();
    if (!validation?.isValid) {
      // console.log('validation failed: ', validation);
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }
    createCustomerThread({
      phone: '091' + newMemberDetails.mobile,
      isActive: true,
      senderWorkspaceId: workSpaceId,
      customerDetails: {
        name: newMemberDetails.customerName,
        companyName: newMemberDetails.firmName,
        distributorCode: newMemberDetails.customerCode,
      },
    });

    if (!response?.error) {
      onClose();
      setSearchText();
    }
  };

  return (
    <>
      <AllInclusiveDrawer
        open={isOpen}
        closeDrawer={() => onClose()}
        type={'new'}
        isError={false}
        btnIsLoading={false}
        btnText={'Add Customer'}
        isBtnDisabled={!formEdited}
        onSubmit={() => onFormSubmit()}
        tabs={tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName={Strings.CUSTOMER}
        isLoading={false}
      />
      <WarningModal
        open={errorModal.show}
        onClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        heading={'Customer Creation Failed!'}
        content={errorModal.message}
        cancelButton={{
          text: 'Discard',
          onPress: () => {
            setErrorModal({
              show: false,
              message: '',
            });
            onClose();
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
