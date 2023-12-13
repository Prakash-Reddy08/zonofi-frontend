import { CustomHeader } from '@zonofi/seller-design-system';
import {
  InputField,
  LinearGradientCard,
  TableSkeleton,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { SupportUserList } from './supportUsersList';
import {
  TeamMember,
  getConfigByTableKey,
  getSearchKey,
  useAppSelector,
  useLazyGetUserSupportListQuery,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MuiModal from '@mui/material/Modal';
import { Menu, MenuItem } from '@mui/material';
import './style.css';

interface CreateSupportUser {
  fullName: string;
  mobileNumber: string;
  emailAdress: string;
  // roles: any;
  // customer: any;
  // employeeCode: string;
  // expiryDate: any;
}
// interface SupportUsers {}

const MASK_PATTERN = '9999999999';
export const SupportUsers: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const searchTerm = useAppSelector(getSearchKey);
  const [fetchsupportList, supportListResponse] =
    useLazyGetUserSupportListQuery();
  const columnConfig = useAppSelector(getConfigByTableKey('supportUser'));
  const [supportUserList, setSupportUserList] = React.useState<TeamMember[]>(
    []
  );
  const [showCreateUserModal, setShowCreateUserModal] = React.useState(false);

  const [userDetails, setuserDetails] = React.useState<CreateSupportUser>({
    fullName: '',
    mobileNumber: '',
    emailAdress: '',
  });
  const getSupportListData = () => {
    return Object.values(supportListResponse.data ?? {})?.filter(
      (user) => user.role === 'support'
    );
  };

  const styles: Record<string, React.CSSProperties> = {
    addUserText: {
      fontFamily: theme.fontConfig.regular.fontFamily,
      fontWeight: '600',
      fontSize: 16,
      color: theme.secondary,
    },
    createUserText: {
      fontFamily: theme.fontConfig.semiBold.fontFamily,
      fontWeight: '800',
      fontSize: 16,
      color: colors.pianoBlack.color,
    },
    detailsInfo: {
      fontFamily: theme.fontConfig.regular.fontFamily,
      fontWeight: '400',
      fontSize: 12,
      color: colors.gray.primary,
    },
  };

  React.useEffect(() => {
    fetchsupportList('');
  }, []);

  React.useEffect(() => {
    if (supportListResponse.isSuccess) {
      setSupportUserList(getSupportListData);
    }
  }, [supportListResponse]);

  React.useEffect(() => {
    if (searchTerm && searchTerm?.length > 1 && supportUserList.length > 0) {
      setSupportUserList(
        supportUserList.filter(
          (item) =>
            item?.firstName
              ?.toLowerCase()
              ?.includes(searchTerm.toLocaleLowerCase()) ||
            item?.mobile
              ?.toLowerCase()
              ?.includes(searchTerm.toLocaleLowerCase()) ||
            item?.email?.toLowerCase()?.includes(searchTerm.toLocaleLowerCase())
        )
      );
    } else if (searchTerm?.length === 0) {
      setSupportUserList(getSupportListData());
    }
  }, [searchTerm]);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      // style={{
      //   flex: 1,
      // }}
    >
      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 10,
          width: '98.6%',
          height: '97.5%',
        }}
      >
        <View style={{ paddingVertical: 8, marginHorizontal: 12 }}>
          <CustomHeader
            heading={{ text: 'User' }}
            left={['heading']}
            right={['search', 'filter', 'break', 'other']}
            filter={{}}
            search={{
              searchData: [],
              handleKeyEnter: () => {},
              showSearchCard: false,
              placeholderText: 'Search by user, mobile number and email Id',
              searchKeyboardHandler: false,
            }}
            extraJSXElements={[
              <div>
                <div
                  style={styles.addUserText}
                  // @ts-ignore
                  onClick={handleClick}
                  className="add-user"
                >
                  + Add New User
                </div>
                <Menu
                  id="basic-menu"
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                  MenuListProps={{
                    'aria-labelledby': 'basic-button',
                  }}
                >
                  <div
                    style={{
                      padding: '6px',
                      backgroundColor: 'white',
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                    }}
                  >
                    <div>
                      <div style={styles.createUserText}>
                        Create Support User
                      </div>
                      <div style={styles.detailsInfo}>
                        Get started by entering the support user details you
                        want to create.
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                      }}
                    >
                      <InputField
                        label={'Full Name*'}
                        containerStyle={{
                          flex: 1,
                          marginRight: 10,
                        }}
                        textStyle={{
                          fontSize: 14,
                        }}
                        inputHeight={50}
                        onChangeText={(item) =>
                          setuserDetails((prevState) => ({
                            ...prevState,
                            fullName: item,
                          }))
                        }
                      />
                      <InputField
                        label={'Mobile Number*'}
                        containerStyle={{
                          flex: 1,
                        }}
                        textStyle={{
                          fontSize: 14,
                        }}
                        prefixStyles={{ height: 18, alignItems: 'center' }}
                        displayError={false}
                        mask={{
                          mask: MASK_PATTERN,
                        }}
                        // prefix="091"
                        maxLength={10}
                        inputHeight={50}
                        onChangeText={(item) => {
                          setuserDetails((prevState) => ({
                            ...prevState,
                            mobileNumber: item,
                          }));
                        }}
                      />
                      <InputField
                        label={'Email Address*'}
                        containerStyle={{
                          flex: 1,
                        }}
                        textStyle={{
                          fontSize: 14,
                        }}
                        displayError={false}
                        inputHeight={50}
                        onChangeText={(item) =>
                          setuserDetails((prevState) => ({
                            ...prevState,
                            emailAdress: item,
                          }))
                        }
                      />
                    </div>
                  </div>
                </Menu>
              </div>,
            ]}
          />
        </View>
        {supportListResponse?.isUninitialized ||
        supportListResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <SupportUserList
            teamInvitesList={supportUserList}
            columnConfig={columnConfig}
          />
        )}
      </LinearGradientCard>
      <MuiModal
        sx={{
          width: 548,
          height: 495,
          top: '12%',
          left: '80%',
        }}
        open={showCreateUserModal}
        onClose={() => {
          setShowCreateUserModal(false);
        }}
      >
        <div style={{ backgroundColor: 'white', width: '330px' }}>
          <div>
            <div>Create Support User</div>
            <div>
              Get started by entering the support user details you want to
              create.
            </div>
          </div>
        </div>
      </MuiModal>
    </LinearGradient>
  );
};
