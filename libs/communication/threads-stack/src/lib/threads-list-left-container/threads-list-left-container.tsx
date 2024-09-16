import React, { useMemo } from 'react';
import { Theme, ThemeContext, globalStyles } from '@zonofi/shared';
import { ThreadsSidePanelHeader } from './threads-side-panel-header';
import { ThreadsSidePanelList } from './threads-side-panel-list';
import { ThreadSidePanelClearFilter } from './threads-side-panel-clear-filter';
import Icon from 'react-native-easy-icon';
import {
  OrderAction,
  dispatch,
  getAllThreads,
  resetUpdateChannelListForUnread,
  updateChannelListSearchQuery,
  updateIsCreateNewThread,
  useAppSelector,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import { ThreadSideArchivedHeader } from './threads-side-archived-header';
import ThreadsTabNavigator from '../threads-tab-navigator/threads-tab-navigator';
import './styles.scss';

const orderTags = [
  OrderAction.orderToBeApproved,
  OrderAction.toBeInvoiced,
  OrderAction.sendPaymentRequest,
  OrderAction.paymentReceived,
];

const transactionsType = [];

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  createButton: {
    background: '#E0F1FF',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#4481B4',
    boxShadow: '0px 3px 12px #0000001F',
    borderRadius: '74px',
    opacity: 1,
    width: 135,
    height: 36,
    ...theme.fontConfig.semiBold,
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createButtonContainer: {
    zIndex: 999,
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexDirection: 'row',
    marginRight: 16,
    marginBottom: 16,
    cursor: 'pointer',
    bottom: '10px',
    right: '10px',
  },
});

export const ThreadsListLeftContainer: React.FC<{
  showOrderDrawer: boolean;
}> = ({ showOrderDrawer }) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const [selectedIds, setSelectedIds] = React.useState<string[]>(['all']);

  const allThreads = Object.values(useAppSelector(getAllThreads));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
  const isUUID = (str: string) => {
    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidPattern.test(str);
  };

  const [isArchivedShow, setIsArchivedShow] = React.useState(false)

  React.useEffect(() => {
    return () => {
      dispatch(updateChannelListSearchQuery(''));
      dispatch(resetUpdateChannelListForUnread());
    };
  }, []);

  const CreateThreadButton = () => {
    const createThreadHandler = () => {
      dispatch(updateIsCreateNewThread(true));
    };

    return (
      <div onClick={createThreadHandler} style={styles.createButtonContainer}>
        <div style={styles.createButton}>
          <Icon
            type="antdesign"
            style={{ marginRight: 8 }}
            name="pluscircle"
            color="#4481B4"
            size={16}
          />
          <div>Create Thread</div>
        </div>
      </div>
    );
  };
  const isTagsApplied = selectedIds?.some((x: any) => orderTags?.includes(x));
  const isTeamMemberApplied = selectedIds?.some((x) => isUUID(x));

  const issueThreadArchivedCount = useMemo(
    () =>
      allThreads
        ?.filter((thread) => thread?.type === ChannelTypeEnum.ISSUETHREAD)
        ?.filter((x) => !x?.isActive)?.length,
    [allThreads]
  );

  const appliedFiltersCount = isTagsApplied && isTeamMemberApplied ? 2 : 1;
  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
      }}
      className={` comms-threads-list-container ${
        showOrderDrawer ? 'comms-threads-list-container-collapse' : ''
      } `}
    >
      <ThreadsSidePanelHeader
        setSelectedIds={setSelectedIds}
        selectedIds={selectedIds}
        orderTags={orderTags}
      />
      <ThreadsTabNavigator />
      {selectedIds?.length > 0 && (isTagsApplied || isTeamMemberApplied) && (
        <ThreadSidePanelClearFilter
          numOfFilters={appliedFiltersCount}
          clearFilters={() => {
            setSelectedIds([]);
          }}
        />
      )}
      {threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD &&
        issueThreadArchivedCount &&
        issueThreadArchivedCount > 0 && (
          <ThreadSideArchivedHeader
            archivedCount={issueThreadArchivedCount}
            setIsArchivedShow={setIsArchivedShow}
          />
        )}
      <ThreadsSidePanelList selectedIds={selectedIds} isArchivedShow={isArchivedShow} orderTags={orderTags}  />
      {/* <CreateThreadButton /> */}
    </div>
  );
};


