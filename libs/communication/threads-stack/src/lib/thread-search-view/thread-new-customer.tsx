import { triggerToast } from '@zonofi/seller-design-system';
import {
  ChannelTypeEnum,
  NotificationTypeEnum,
  OrderImportSourceEnum,
  dispatch,
  getConfigByDrawerKey,
  getWorkspaceId,
  updateCurrentChannel,
  upsertChannel,
  useAppSelector,
  useBulkCustomersUploadMutation,
  useCreateCustomerThreadMutation,
  useCreateNewCustomerMutation,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import { AllInclusiveDrawer, Strings, WarningModal } from '@zonofi/shared';
import * as React from 'react';

interface ThreadNewCustomerProps {
  isOpen: boolean;
  onClose: () => void;
  setSearchText?: () => void;
}

interface FormDetails {
  mobile: string;
  firmName: string;
  customerName: string;
  customerCode: string;
}

export const ThreadNewCustomerDrawer = (props: ThreadNewCustomerProps) => {
  const { isOpen, onClose, setSearchText } = props;

  const [createCustomerThreadApi, createCustomerThreadApiRes] =
    useCreateNewCustomerMutation();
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
    // createCustomerThreadApi({
    //   sellerWorkspaceId: workSpaceId,
    //   customers: [
    //     {
    //       phone: '091' + newMemberDetails.mobile,
    //       senderWorkspaceId: workSpaceId,
    //       customerDetails: {
    //         name: newMemberDetails.customerName,
    //         companyName: newMemberDetails.firmName,
    //         customerCode: newMemberDetails.customerCode,
    //       },
    //     },
    //   ],
    // });

    createCustomerThreadApi({
      senderWorkspaceId: workSpaceId,
      phone: '091' + newMemberDetails.mobile,
      customerDetails: {
        name: newMemberDetails.customerName,
        companyName: newMemberDetails.firmName,
        customerCode: newMemberDetails.customerCode,
        importSource: OrderImportSourceEnum.MANUAL,
      },
    });
  };

  React.useEffect(() => {
    if (createCustomerThreadApiRes?.error) {
      setErrorModal({
        show: true,
        message:
          (createCustomerThreadApiRes?.error as any)?.data?.message || '',
      });
    }

    if (createCustomerThreadApiRes.isSuccess) {
      const customerCompanyName = createCustomerThreadApiRes?.data?.data?.customerDetails?.companyName
      // let customerNameRes = '';
      // if (
      //   createCustomerThreadApiRes?.data?.message 
      // ) {
      //   const customerGroup = data?.createdCustomers || data?.updatedCustomers;

      //   customerNameRes = customerGroup?.[0]?.customerDetails?.companyName;
        onClose();
        triggerToast({
          title: 'New Customer Added',
          body: `New customer ${customerCompanyName} has been added to the customer and a new thread has been created.`,
          orderId: '',
          inviteId: '',
          notificationType: NotificationTypeEnum.CUSTOMERTHREAD,
          channelId: '',
          poFileId: '',
          orderType: '',
        });
      // } else if (createCustomerThreadApiRes?.data?.errors[0]?.message) {
      //   setErrorModal({
      //     show: true,
      //     message: createCustomerThreadApiRes?.data?.errors[0]?.message,
      //   });
      // }

      // const thread = data?.customerThread;
      // const { id: threadId } = thread || {};
      // dispatch(
      //   upsertChannel({
      //     [threadId]: {
      //       ...thread,
      //       type: ChannelTypeEnum.CUSTOMERTHREAD,
      //       customerId: inviteIdRes,
      //       isActive: true,
      //     },
      //   })
      // );
      // dispatch(updateCurrentChannel(threadId));
      setSearchText && setSearchText();
    }
  }, [createCustomerThreadApiRes]);

  return (
    <>
      <AllInclusiveDrawer
        open={isOpen}
        closeDrawer={() => {
          onClose();
          setSearchText && setSearchText();
        }}
        type={'new'}
        isError={false}
        btnIsLoading={false}
        btnText={'Add Customer'}
        isBtnDisabled={
          newMemberDetails.customerCode === '' ||
          newMemberDetails.customerName === '' ||
          newMemberDetails.firmName === '' ||
          newMemberDetails.mobile === ''
        }
        onSubmit={() => onFormSubmit()}
        tabs={tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName={Strings.CUSTOMER}
        isLoading={createCustomerThreadApiRes?.isLoading}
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
            setSearchText && setSearchText();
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
