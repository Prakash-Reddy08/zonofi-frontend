import { SVGS } from '../assets';
import { Strings } from '../constants';
import { ChannelTypeEnum } from '@zonofi/seller-rtk-store';
import { hasValue } from '../helpers';
import { colors } from '../styles';
import { AdminType } from '../types';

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
  isLoading: boolean;
  infoLoader: boolean;
  setModalNum: (modalNum: number) => void;
  ChangeMemberRole: (role: string) => void;
  handleViewInfo: () => void;
}

export const createBottomThreadOptions = ({
  type,
  channelRole,
  memberSelected,
  isLoading,
  infoLoader,
  setModalNum,
  ChangeMemberRole,
  handleViewInfo,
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

  if (
    type === ChannelTypeEnum.CUSTOMERTHREAD &&
    (channelRole === AdminType.ADMIN ||
      channelRole === AdminType.CUSTOMERADMIN) &&
    hasValue(memberSelected) &&
    hasValue(memberSelected?.role)
  ) {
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

    if (memberSelected?.role === 'MEMBER' || memberSelected?.role === null) {
      handleRemoveThread();
    }
  }

  if (
    (type === ChannelTypeEnum.ISSUETHREAD ||
      type === ChannelTypeEnum.GROUPTHREAD) &&
    hasValue(memberSelected) &&
    hasValue(memberSelected?.role)
  ) {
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

    if (memberSelected?.role === 'MEMBER' || memberSelected?.role === null) {
      handleRemoveThread();
    }
  }
  return bottomOptions;
};
