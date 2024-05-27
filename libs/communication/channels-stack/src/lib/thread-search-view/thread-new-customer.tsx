import { getConfigByDrawerKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import { AllInclusiveDrawer, Strings, WarningModal } from '@zonofi/shared';
import * as React from 'react';

interface ThreadNewCustomerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormDetails {
  mobile: string;
  firmName: string;
  customerName: string;
}

export const ThreadNewCustomerDrawer = (props: ThreadNewCustomerProps) => {
  const { isOpen, onClose } = props;

  // Initial state for the form details
  const initialState: FormDetails = React.useMemo(() => {
    return {
      mobile: '',
      firmName: '',
      customerName: '',
    };
  }, []);

  const [errorModal, setErrorModal] = React.useState({
    show: false,
    message: '',
  });
  const [formEdited, setFormEdited] = React.useState(false);
  const [newMemberDetails, setNewMemberDetails] =
    React.useState<FormDetails>(initialState);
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
      console.log('validation failed: ', validation);
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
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
