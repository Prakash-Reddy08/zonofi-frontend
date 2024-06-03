import { SVGS } from '../assets';
import { Strings } from '../constants';
import { ChannelTypeEnum } from '@zonofi/seller-rtk-store';
import { hasValue } from '../helpers';
import { colors } from '../styles';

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
  type: string;
  channelRole: string;
  memberSelected: any;
  customerSelected: any;
  changeMemberCustomerRoleResponse: ChangeMemberCustomerRoleResponse | null;
  setSnapPoints: (snapPoints: string[]) => void;
  setModalNum: (modalNum: number) => void;
  snapPoints: string[];
  ChangeMemberRole: (role: string) => void;
}

interface ChangeMemberCustomerRoleResponse {
  isLoading: boolean;
}

export const createBottomThreadOptions = ({
  type,
  channelRole,
  memberSelected,
  changeMemberCustomerRoleResponse,
  setSnapPoints,
  setModalNum,
  snapPoints,
  ChangeMemberRole,
}: CreateBottomThreadOptionsParams): BottomThreadOption[] => {
  const bottomOptions: BottomThreadOption[] = [];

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
    () => console.log('----VIEW_INFO pressed'),
    colors['lightTheme'].secondaryBlack,
    false
  );
  const handleRemoveAdmin = () => {
    memberSelected?.role === 'ADMIN' || memberSelected?.role === 'CUSTOMERADMIN'
      ? ChangeMemberRole('RemoveAdmin')
      : ChangeMemberRole('MakeAdmin');
  };

  const handleRemoveThread = () => {
    addAction(
      <SVGS.RemoveThread />,
      Strings.REMOVE_THREAD,
      () => {
        setSnapPoints(snapPoints);
        setModalNum(2);
      },
      colors['lightTheme'].red70Opacity,
      false
    );
  };

  if (
    type === ChannelTypeEnum.CUSTOMERTHREAD &&
    channelRole === 'ADMIN' &&
    hasValue(memberSelected)
  ) {
    addAction(
      memberSelected?.role === 'ADMIN' ||
        memberSelected?.role === 'CUSTOMERADMIN' ? (
        <SVGS.RemoveAsAdmin />
      ) : (
        <SVGS.MakeAsAdmin />
      ),
      memberSelected?.role === 'ADMIN' ||
        memberSelected?.role === 'CUSTOMERADMIN'
        ? Strings.REMOVE_AS_ADMIN
        : Strings.MAKE_AS_ADMIN,
      handleRemoveAdmin,
      memberSelected?.role === 'ADMIN' ||
        memberSelected?.role === 'CUSTOMERADMIN'
        ? colors['lightTheme'].red70Opacity
        : colors['lightTheme'].secondaryBlack,
      false,
      changeMemberCustomerRoleResponse?.isLoading,
      memberSelected?.role === 'ADMIN' ||
        memberSelected?.role === 'CUSTOMERADMIN'
        ? colors['lightTheme'].red70Opacity
        : colors['lightTheme'].secondaryBlack
    );

    if (memberSelected?.role === 'MEMBER' || memberSelected?.role === null) {
      handleRemoveThread();
    }
  }

  if (
    (type === ChannelTypeEnum.ISSUETHREAD ||
      type === ChannelTypeEnum.GROUPTHREAD) &&
    hasValue(memberSelected)
  ) {
    addAction(
      memberSelected?.role === 'ADMIN' ||
        memberSelected?.role === 'CUSTOMERADMIN' ? (
        <SVGS.RemoveAsAdmin />
      ) : (
        <SVGS.MakeAsAdmin />
      ),
      memberSelected?.role === 'ADMIN' ||
        memberSelected?.role === 'CUSTOMERADMIN'
        ? Strings.REMOVE_AS_ADMIN
        : Strings.MAKE_AS_ADMIN,
      handleRemoveAdmin,
      memberSelected?.role === 'ADMIN' ||
        memberSelected?.role === 'CUSTOMERADMIN'
        ? colors['lightTheme'].red70Opacity
        : colors['lightTheme'].secondaryBlack,
      false,
      changeMemberCustomerRoleResponse?.isLoading,
      memberSelected?.role === 'ADMIN' ||
        memberSelected?.role === 'CUSTOMERADMIN'
        ? colors['lightTheme'].red70Opacity
        : colors['lightTheme'].secondaryBlack
    );

    if (memberSelected?.role === 'MEMBER' || memberSelected?.role === null) {
      handleRemoveThread();
    }
  }
  return bottomOptions;
};
