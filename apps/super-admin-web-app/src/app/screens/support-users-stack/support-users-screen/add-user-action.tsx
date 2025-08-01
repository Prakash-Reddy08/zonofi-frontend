import { Menu } from '@mui/material';
import {
  useAddSupportUserMutation,
  useLazyGetSupportUserQuery,
  useUpdateSupportUserMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  InputField,
  Strings,
  Theme,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { ClipBoardLine } from '@zonofi/super-admin-components';
import {
  emailValidate,
  getConfigValue,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/common';
import { Prev } from 'react-bootstrap/esm/PageItem';

interface CreateUser {
  fullName: string;
  mobileNumber: string;
  emailAdress: string;
}

interface Props {
  getUserList: () => void;
  supportUserId?: string;
  openAddSupportUserModal: {
    isOpen: boolean;
    text: 'New' | 'Edit';
  };
  setOpenSupportUserModal: (openAddSupportUserModal: {
    isOpen: boolean;
    text: 'New' | 'Edit';
  }) => void;
  setSupportUserId: (userId: string) => void;
}

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  addUserText: {
    fontFamily: theme.fontConfig.regular.fontFamily,
    fontWeight: '600',
    fontSize: 16,
    color: theme.secondary,
    border: '1px solid white',
    padding: '8px',
    cursor: 'pointer',
  },
  createUserText: {
    fontFamily: theme.fontConfig.semiBold.fontFamily,
    fontWeight: '800',
    fontSize: 16,
    color: colors.raisinBlack.secondary,
  },
  detailsInfo: {
    fontFamily: theme.fontConfig.regular.fontFamily,
    fontWeight: '400',
    fontSize: 12,
    color: colors.gray.primary,
    lineHeight: '1.5em',
    height: '3em',
  },
  addUserTextFocus: {
    fontFamily: theme.fontConfig.regular.fontFamily,
    fontWeight: '600',
    fontSize: 16,
    color: theme.secondary,
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: theme.secondary,
    borderRadius: '4px',
    backgroundColor: theme.blurBackground.color,
    padding: '8px',
    cursor: 'pointer',
  },
});

export const AddUserAction: React.FC<Props> = ({
  getUserList,
  supportUserId = '',
  openAddSupportUserModal,
  setOpenSupportUserModal,
  setSupportUserId,
}) => {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);
  const [createUser, createUserResponse] = useAddSupportUserMutation();
  const [fetchSupportUser, fetchSupportUserResponse] =
    useLazyGetSupportUserQuery();

  const appUrl = getConfigValue('LOGIN');
  const initialUserDetails = {
    fullName: '',
    mobileNumber: '',
    emailAdress: '',
  };
  const initialUserInputError = {
    fullName: false,
    mobileNumber: false,
    emailAdress: false,
  };
  const [userDetails, setUserDetails] =
    React.useState<CreateUser>(initialUserDetails);
  const [userInputError, setUserInputError] = React.useState(
    initialUserInputError
  );
  const [showInviteDetails, setShowInviteDetails] = React.useState(false);

  // const [isOpenActionPop, setIsOpenActionPop] = useState<boolean>(false);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const [updateSupportUser, updateSupportUserResponse] =
    useUpdateSupportUserMutation();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenSupportUserModal({
      isOpen: true,
      text: supportUserId ? 'Edit' : 'New',
    });

    setShowInviteDetails(false);
  };
  const handleClose = () => {
    setOpenSupportUserModal({
      isOpen: false,
      text: 'New',
    });
    setSupportUserId('');
  };
  const onCreateUser = () => {
    const body = {
      firstName: userDetails?.fullName,
      mobile: `091${userDetails?.mobileNumber}`,
      email: userDetails?.emailAdress,
      role: 'support',
      ...(supportUserId && { workspaceId: supportUserId }),
    };
    if (supportUserId) {
      updateSupportUser(body);
    }
    createUser(body);
  };

  React.useEffect(() => {
    if (supportUserId) {
      fetchSupportUser({
        supportUserId: supportUserId,
      });
    }
  }, [supportUserId]);

  React.useEffect(() => {
    if (fetchSupportUserResponse?.isSuccess) {
      setUserDetails((prev) => ({
        ...prev,
        fullName: fetchSupportUserResponse?.data?.workspace?.user?.firstName,
        mobileNumber:
          fetchSupportUserResponse?.data?.workspace?.user?.mobile.subString(3),
        emailAdress: fetchSupportUserResponse?.data?.workspace?.user?.email,
      }));
      // setIsOpenActionPop(true);
    }
  }, [fetchSupportUserResponse]);

  const inputList = [
    {
      label: 'Full Name*',
      key: 'fullName',
      validationRules: [valueRequired],
    },
    {
      label: 'Mobile Number*',
      key: 'mobileNumber',
      validationRules: [valueRequired, mobileNumberValidate],
      prefix: Strings.MOBILE_PREFIX,
      prefixStyles: {
        paddingTop: 10,
      },
      maxLength: 10,
    },
    {
      label: 'Email*',
      key: 'emailAdress',
      validationRules: [valueRequired, emailValidate],
    },
  ];
  const isUserActionDisable = React.useMemo(
    () =>
      !userInputError.emailAdress ||
      !userInputError.fullName ||
      !userInputError.mobileNumber,
    [userInputError]
  );

  const inviteDetails = React.useMemo(
    () => [
      { header: 'Login URL', text: appUrl },
      {
        header: 'Mobile Number (Login Id)',
        text: createUserResponse.data?.user?.mobile ?? '',
      },
      {
        header: 'Email Address (Login Id)',
        text: createUserResponse.data?.user?.email ?? '',
      },
    ],
    [createUserResponse]
  );

  const createUserContent = () => {
    return (
      <form
        style={{
          padding: '16px',
          paddingBottom: '10px',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}
      >
        <div>
          <div style={styles.createUserText}>
            {Strings.CREATE_USER.replace('X', 'Support')}
          </div>
          <div style={styles.detailsInfo}>
            {Strings.USER_FORM_DETAIL.replace('X', 'support')}
          </div>
        </div>
        {inputList.map((inputProps) => (
          <InputField
            {...inputProps}
            containerStyle={{ flex: 1 }}
            textStyle={{ fontSize: 14 }}
            inputHeight={50}
            errorStyles={{
              color: colors.zonoRed.color1,
            }}
            autofocus={false}
            onValidate={(isValid: boolean) =>
              setUserInputError((prev) => ({
                ...prev,
                [inputProps.key]: isValid,
              }))
            }
            onChangeText={(item: string) => {
              setUserDetails((prevState) => ({
                ...prevState,
                [inputProps.key]: item,
              }));
            }}
          />
        ))}
        <Button
          variant={isUserActionDisable ? 'plain' : 'gradient'}
          text={createUserResponse.isLoading ? 'Loading...' : 'Create'}
          onPress={onCreateUser}
          gradientColors={Object.values(theme.gradientButton)}
          plainColor={theme.disabledButton.background}
          textStyle={{
            ...theme.fontConfig.regular,
            color: isUserActionDisable
              ? theme.disabledButton.text
              : colors.white.color,
            fontSize: 16,
            textAlign: 'center',
          }}
          disabled={isUserActionDisable}
          outerStyle={{ marginTop: 10 }}
        />
      </form>
    );
  };

  const inviteDetailsContent = () => {
    return (
      <div
        style={{
          padding: '16px',
          paddingBottom: '10px',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}
      >
        <div style={styles.createUserText}>
          You have successfully created user
        </div>
        <div style={styles.detailsInfo}>
          Share the below credentials with support user to access the Zono
          Digital.
        </div>
        {inviteDetails.map((inviteDetailsProps) => (
          <ClipBoardLine {...inviteDetailsProps} />
        ))}
      </div>
    );
  };

  React.useEffect(() => {
    if (createUserResponse.isSuccess) {
      setShowInviteDetails(true);
      getUserList();
    }
    if (createUserResponse.isSuccess || createUserResponse.isError) {
      setUserInputError(initialUserInputError);
      setUserDetails(initialUserDetails);
    }
  }, [createUserResponse]);

  return (
    <div>
      <div
        ref={anchorRef}
        style={
          openAddSupportUserModal?.isOpen
            ? styles.addUserTextFocus
            : styles.addUserText
        }
        // @ts-ignore
        onClick={handleClick}
      >
        {supportUserId ? 'Edit' : '+ Add'} New User
      </div>
      <Menu
        id="basic-menu"
        anchorEl={anchorRef.current}
        open={openAddSupportUserModal?.isOpen}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
      >
        {showInviteDetails ? inviteDetailsContent() : createUserContent()}
      </Menu>
    </div>
  );
};
