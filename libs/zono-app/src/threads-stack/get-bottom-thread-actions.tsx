import { SVGS } from '../assets';
import { Strings } from '../constants';
import {
  ChannelTeamMember,
  ChannelTypeEnum,
  IssueRole,
  LoggedInUserType,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { hasValue } from '../helpers';
import { colors } from '../styles';
import { AdminType, InviteUserType } from '../types';

interface BottomThreadOption {
  leftIcon: JSX.Element;
  descText: string;
  onPress: () => void;
  textColor: string;
  showRightIcon: boolean;
  isloading?: boolean;
  loaderColor?: string;
}

interface CreateBottomThreadOptionsParams {
  loggedInUserType: LoggedInUserType;
  type: string;
  channelRole: string;
  memberSelected: any;
  customerSelected: any;
  isLoading: boolean;
  infoLoader: boolean;
  issueRoleLoading: boolean;
  setModalNum: (modalNum: number) => void;
  ChangeMemberRole: (role: string) => void;
  handleViewInfo: () => void;
  handleIssueThreadRole: (rype: IssueRole, id: string, role: string) => void;
}

export const createBottomThreadOptions = ({
  loggedInUserType,
  type,
  channelRole,
  memberSelected,
  customerSelected,
  isLoading,
  infoLoader,
  issueRoleLoading,
  setModalNum,
  ChangeMemberRole,
  handleViewInfo,
  handleIssueThreadRole,
}: CreateBottomThreadOptionsParams): BottomThreadOption[] => {
  const bottomOptions: BottomThreadOption[] = [];
  const isPrincipalOrIsCfa =
    loggedInUserType === InviteUserType.PRINCIPAL ||
    loggedInUserType === InviteUserType.CFA_LOWER;
  const addAction = (
    leftIcon: JSX.Element,
    descText: string,
    onPress: () => void,
    textColor: string,
    showRightIcon: boolean,
    isloading?: boolean,
    loaderColor?: string
  ) => {
    bottomOptions.push({
      leftIcon,
      descText,
      onPress,
      textColor,
      showRightIcon,
      isloading,
      loaderColor,
    });
  };

  addAction(
    <SVGS.SmallInfoIcon />,
    Strings.VIEW_INFO,
    handleViewInfo,
    colors['lightTheme'].secondaryBlack,
    false,
    infoLoader
  );

  const isRoleAdmin =
    memberSelected?.role === AdminType.ADMIN ||
    memberSelected?.role === AdminType.CUSTOMERADMIN;

  const handleRemoveAdmin = () => {
    isRoleAdmin
      ? ChangeMemberRole('RemoveAdmin')
      : ChangeMemberRole('MakeAdmin');
  };

  const handleRemoveThread = () => {
    addAction(
      <SVGS.RemoveThread />,
      Strings.REMOVE_THREAD,
      () => {
        setModalNum(2);
      },
      colors['lightTheme'].red70Opacity,
      false
    );
  };

  const addAdminOptions = () => {
    addAction(
      isRoleAdmin ? <SVGS.RemoveAsAdmin /> : <SVGS.MakeAsAdmin />,
      isRoleAdmin ? Strings.REMOVE_AS_ADMIN : Strings.MAKE_AS_ADMIN,
      handleRemoveAdmin,
      isRoleAdmin
        ? colors['lightTheme'].red70Opacity
        : colors['lightTheme'].secondaryBlack,
      false,
      isLoading,
      isRoleAdmin
        ? colors['lightTheme'].red70Opacity
        : colors['lightTheme'].secondaryBlack
    );
    handleRemoveThread();
  };

  if (
    type === ChannelTypeEnum.CUSTOMERTHREAD &&
    (isPrincipalOrIsCfa ||
      channelRole === AdminType.ADMIN ||
      channelRole === AdminType.CUSTOMERADMIN) &&
    hasValue(memberSelected)
  ) {
    if (!hasValue(customerSelected)) {
      addAdminOptions();
    }
  }

  if (isRoleAdmin && type === ChannelTypeEnum.ISSUETHREAD) {
    const isIssueRoleAssigned =
      memberSelected?.issueRole === IssueRole.ASSIGNED;
    addAction(
      isIssueRoleAssigned ? (
        <SVGS.RemoveThread />
      ) : (
        <SVGS.MakeAsAdmin />
      ),
      isIssueRoleAssigned ? Strings.REMOVE_FROM_ISSUE : Strings.ASSIGN_TO_ISSUE,
      () => {
        handleIssueThreadRole(
          memberSelected?.issueRole,
          memberSelected?.inviteId,
          memberSelected?.role
        );
      },
      isIssueRoleAssigned
        ? colors['lightTheme'].red70Opacity
        : colors['lightTheme'].secondaryBlack,
      false,
      issueRoleLoading,
      isIssueRoleAssigned
        ? colors['lightTheme'].red70Opacity
        : colors['lightTheme'].secondaryBlack
    );
  }

  if (
    (type === ChannelTypeEnum.ISSUETHREAD ||
      type === ChannelTypeEnum.GROUPTHREAD) &&
    hasValue(memberSelected)
  ) {
    if (!hasValue(customerSelected)) {
      addAdminOptions();
    }
  }
  return bottomOptions;
};
