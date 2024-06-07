import { SVGS } from '../assets';
import { Strings } from '../constants';
import { colors } from '../styles';

interface ThreadAction {
  leftIcon: JSX.Element;
  descText: string;
  onPress: () => void;
  isloading?: boolean;
  loaderColor?: string;
  textColor: string;
  showRightIcon: boolean;
}

export const getLeaveThreadActions = (
  showArchive: boolean,
  isActive: boolean,
  loading: boolean,
  onLeavePress: () => void,
  onArchivePress: () => void
): ThreadAction[] => {
  const threadActions: ThreadAction[] = [];

  const addAction = (
    leftIcon: JSX.Element,
    descText: string,
    onPress: () => void,
    isloading?: boolean,
    loaderColor?: string
  ) => {
    threadActions.push({
      leftIcon,
      descText,
      onPress,
      isloading,
      loaderColor,
      textColor: colors['lightTheme'].red70Opacity,
      showRightIcon: false,
    });
  };

  addAction(<SVGS.LeaveThread />, Strings.LEAVE_THREAD, onLeavePress);
  if (showArchive) {
    const archiveText = !isActive
      ? Strings.UNARCHIVE_THREAD
      : Strings.ARCHIVE_THREAD;

    addAction(
      <SVGS.Delete />,
      archiveText,
      onArchivePress,
      loading,
      colors['lightTheme'].red70Opacity
    );
  }

  return threadActions;
};
