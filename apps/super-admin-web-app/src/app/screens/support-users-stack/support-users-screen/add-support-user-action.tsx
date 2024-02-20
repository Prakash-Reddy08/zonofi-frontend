import { Menu } from '@mui/material';
import { useAddSupportUserMutation } from '@zonofi/seller-rtk-store';
import {
  Button,
  InputField,
  Strings,
  ThemeContext,
  colors,
  emailValidate,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { ClipBoardLine } from '@zonofi/super-admin-components';

interface CreateSupportUser {
  fullName: string;
  mobileNumber: string;
  emailAdress: string;
}

interface Props {
  getSupportList: () => void;
}
export const AddSupportUserAction: React.FC<Props> = ({ getSupportList }) => {
  const { theme } = useContext(ThemeContext);
  const [createUser, createUserResponse] = useAddSupportUserMutation();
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
    React.useState<CreateSupportUser>(initialUserDetails);
  const [userInputError, setUserInputError] = React.useState(
    initialUserInputError
  );
  const [showInviteDetails, setShowInviteDetails] = React.useState(false);

  const [userInputListElement, setUserInputListElement] =
    React.useState<null | HTMLElement>(null);
  const isOpenActionPop = Boolean(userInputListElement);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setUserInputListElement(event.currentTarget);
    setShowInviteDetails(false);
  };
  const handleClose = () => {
    setUserInputListElement(null);
  };
  const onCreateUser = () => {
    const body = {
      firstName: userDetails?.fullName,
      mobile: `091${userDetails?.mobileNumber}`,
      role: 'support',
      email: userDetails?.emailAdress,
    };
    createUser(body);
  };

  const styles: Record<string, React.CSSProperties> = {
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
      border: '1px solid #4481B480',
      borderRadius: '4px',
      backgroundColor: '#4481B41A',
      padding: '8px',
      cursor: 'pointer',
    },
  };
  const inputList = [
    {
      label: 'Full Name*',
      key: 'Full Name*',
      containerStyle: { flex: 1 },
      textStyle: { fontSize: 14 },
      inputHeight: 50,
      errorStyles: {
        color: colors.zonoRed.color1,
      },
      validationRules: [valueRequired],
      onValidate: (isValid: boolean) =>
        setUserInputError((prev) => ({ ...prev, fullName: isValid })),
      onChangeText: (item: string) => {
        setUserDetails((prevState) => ({
          ...prevState,
          fullName: item,
        }));
      },
    },
    {
      label: 'Mobile Number*',
      key: 'Mobile Number',
      containerStyle: { flex: 1 },
      textStyle: { fontSize: 14 },
      inputHeight: 50,
      errorStyles: {
        color: colors.zonoRed.color1,
      },
      autofocus: false,
      validationRules: [valueRequired, mobileNumberValidate],
      onValidate: (isValid: boolean) =>
        setUserInputError((prev) => ({ ...prev, mobileNumber: isValid })),
      onChangeText: (item: string) => {
        setUserDetails((prevState) => ({
          ...prevState,
          mobileNumber: item,
        }));
      },
      prefix: Strings.MOBILE_PREFIX,
      prefixStyles: {
        paddingTop: 10,
      },
      maxLength: 10,
    },
    {
      label: 'Email*',
      key: 'Email*',
      containerStyle: { flex: 1 },
      textStyle: { fontSize: 14 },
      inputHeight: 50,
      errorStyles: {
        color: colors.zonoRed.color1,
      },
      validationRules: [valueRequired, emailValidate],
      onValidate: (isValid: boolean) =>
        setUserInputError((prev) => ({ ...prev, emailAdress: isValid })),
      onChangeText: (item: string) => {
        setUserDetails((prevState) => ({
          ...prevState,
          emailAdress: item,
        }));
      },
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
      { header: 'Login URL', text: 'https://app-qa.beta.pharmconnect.com' },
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
        <div>
          <div style={styles.createUserText}>Create Support User</div>
          <div style={styles.detailsInfo}>
            Get started by entering the support user details you want to create.
          </div>
        </div>
        {inputList.map((inputProps) => (
          <InputField {...inputProps} />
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
      </div>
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
          Share the below credentials with support user to access the
          PharmConncet.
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
      getSupportList();
    }
    if (createUserResponse.isSuccess || createUserResponse.isError) {
      setUserInputError(initialUserInputError);
      setUserDetails(initialUserDetails);
    }
  }, [createUserResponse]);

  return (
    <div>
      <div
        style={isOpenActionPop ? styles.addUserTextFocus : styles.addUserText}
        // @ts-ignore
        onClick={handleClick}
      >
        + Add New User
      </div>
      <Menu
        id="basic-menu"
        anchorEl={userInputListElement}
        open={isOpenActionPop}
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
