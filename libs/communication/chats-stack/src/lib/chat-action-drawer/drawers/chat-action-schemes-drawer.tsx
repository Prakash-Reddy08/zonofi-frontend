import React, { useContext, useEffect, useMemo, useState } from 'react';
import { ChatDrawer, ViewVariant } from './chat-drawer';
import {
  AllInclusiveTable,
  ChatActionNoteOption,
  ChatActionType,
  MessageType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import {
  SchemeListMessageItem,
  getWorkspaceId,
  useAppSelector,
  Scheme,
  useGetAllSchemesMutation,
  dispatch,
  updateChatActionDrawer,
  getChatActionDrawer,
  getCurrentChannel,
  getPaginationKey,
  updatePaginationKey,
  getConfigByTableKey,
} from '@zonofi/seller-rtk-store';
import { ChatActionSchemeCard } from '../cards';
import { Drawer } from '@mui/material';
import { Avatar } from '../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { CustomHeader } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';

interface ChatActionSchemesDrawerProps {
  publishMessage: (
    type: MessageType,
    data: SchemeListMessageItem[],
    text?: string
  ) => void;
}

export const ChatActionSchemesDrawer: React.FC<
  ChatActionSchemesDrawerProps
> = ({ publishMessage }) => {
  const theme = useContext(ThemeContext).theme;

  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId, customerId } = currentChannel || {};
  const pagination = useAppSelector(getPaginationKey);

  const [listOptions, setListOptions] = useState<Scheme[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<Scheme[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [addNoteToggle, setAddNoteToggle] = useState(false);
  const [selectedNote, setSelectedNote] = useState('');
  const [view, updateView] = useState<ViewVariant>('search');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');

  const [schemesListAPI, schemesListAPIResponse] = useGetAllSchemesMutation();

  const messageData = useMemo(() => {
    return selectedOptions.map((scheme) => {
      const {
        id,
        pts,
        title,
        sku,
        minimumQty,
        maximumQty,
        discountPercentage,
        promotionType,
      } = scheme;
      return {
        id,
        pts,
        title,
        sku: sku[0],
        minimumQty,
        maximumQty,
        discountPercentage,
        promotionType,
      };
    });
  }, [selectedOptions]);

  const onCheckUnCheck = (item: Scheme) => {
    if (selectedOptions?.find((i) => i?.id === item?.id)) {
      setSelectedOptions((prevState) => {
        return [...(prevState?.filter((i) => i?.id !== item?.id) || [])];
      });
    } else {
      setSelectedOptions((prevState) => {
        return [...prevState, item];
      });
    }
  };

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const renderTopSection = () => {
    switch (view) {
      case 'search':
        return (
          <div className="search">
            <div className="search-bar">
              <COMMS_SVGS.Search className="icon" />
              <input
                value={searchKey}
                onChange={(e) => setSearchKey(e?.target?.value)}
                placeholder={'Search SKU, Product Name'}
                style={theme.fontConfig.regular}
              />
            </div>
          </div>
        );
      case 'review':
        return (
          <div
            className="review-back"
            style={theme.fontConfig.semiBold}
            onClick={() => updateView('search')}
          >
            <COMMS_SVGS.RightArrow className="arrow" />
            Back
          </div>
        );
      default:
        return null;
    }
  };

  const renderTable = () => {
    switch (view) {
      case 'search':
        return schemesListAPIResponse?.isError ||
          schemesListAPIResponse?.data?.promotions?.length === 0 ? (
          <span style={{ ...theme.fontConfig.regular, padding: 14, flex: 1 }}>
            No Schemes Found
          </span>
        ) : (
          <>
            <div style={{ paddingRight: 10 }}>
              <CustomHeader
                left={[]}
                right={['pagination']}
                pagination={{
                  startRecord: schemesListAPIResponse?.data?.startRecord ?? 0,
                  endRecord: schemesListAPIResponse?.data?.endRecord ?? 0,
                  totalRecords: schemesListAPIResponse?.data?.totalRecords ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    schemesListAPIResponse?.data?.totalRecords / pageSize
                  ),
                  setPageSize: onSelectPage,
                  pageSize: pageSize,
                }}
              />
            </div>
            {schemesListAPIResponse?.isLoading ? (
              <TableSkeleton columnCount={5} />
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={getRowCellDataMap(listOptions ?? [])}
              />
            )}
          </>
        );
      case 'review':
        return (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(selectedOptions ?? [])}
          />
        );
      default:
        return null;
    }
  };

  const renderFooter = () => {
    switch (view) {
      case 'search':
        return (
          <div className="action-footer">
            <div className="action-bar">
              <span className="selected-text" style={theme.fontConfig.semiBold}>
                {`${selectedOptions.length} Schemes Selected`}
              </span>
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => updateView('review')}
              >
                Review and Send
                <COMMS_SVGS.RightArrow />
              </button>
            </div>
          </div>
        );
      case 'review':
        return (
          <div className="action-footer">
            <div className="action-bar">
              <span className="selected-text" style={theme.fontConfig.semiBold}>
                {`${selectedOptions.length} Selected`}
              </span>
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => {
                  publishMessage(MessageType.SCHEME_LIST, messageData);
                  onCloseSchemeDrawer();
                }}
              >
                Send Scheme List
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    if (actionDrawer?.open) {
      schemesListAPI({
        principalWorkspaceId: workspaceId,
        params: {
          pageNo: searchKey?.length ? 1 : pageNo,
          pageSize: pageSize,
          searchKey: searchKey,
          sortDirection: sortDirection,
          sortBy: sortBy,
          includeCFA: true,
          startDate: moment(
            moment().subtract(30, 'days').toDate()?.toString()
          ).format('YYYY-MM-DD'),
          endDate: moment(moment().toDate()?.toString()).format('YYYY-MM-DD'),
        },
      });
    }
  }, [actionDrawer?.open, searchKey, pageNo, pageSize, sortBy, sortDirection]);

  useEffect(() => {
    if (schemesListAPIResponse?.isSuccess && schemesListAPIResponse?.data) {
      setListOptions(schemesListAPIResponse?.data?.promotions);
    }
  }, [schemesListAPIResponse]);

  const onCloseSchemeDrawer = () => {
    setSelectedOptions([]);
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        orderId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };

  const getRowCellDataMap = (data: Scheme[]) => {
    return data.map((scheme, index) => {
      let isSelected = false;
      selectedOptions?.forEach((selectedScheme) => {
        if (selectedScheme?.id === scheme?.id) {
          isSelected = true;
        }
      });

      return {
        code: scheme?.id,
        codeSelection: {
          title: scheme?.id,
          image: (
            <span
              onClick={() => onCheckUnCheck(scheme)}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: 'pointer',
              }}
            >
              {isSelected ? (
                <COMMS_SVGS.CheckboxChecked
                  style={{ color: theme.secondary }}
                />
              ) : (
                <COMMS_SVGS.CheckboxUnchecked />
              )}
            </span>
          ),
          isHyperLink: true,
          navigate: () => {
            // onOpenDrawer(Number(scheme?.id));
          },
          textOverflowLimit: 50,
        },
        status: getToolTipMap(scheme),
        skuCode: scheme?.sku,
        title: scheme?.title,
        moq: scheme?.minimumQty,
        price: getFormattedAmount(scheme?.pts / 100),
      };
    });
  };

  const checkboxData = {
    checkboxIcon:
      selectedOptions?.length > 0
        ? selectedOptions?.length ===
          schemesListAPIResponse?.data?.promotions?.length
          ? COMMS_SVGS.CheckboxCheckedSVG
          : COMMS_SVGS.CheckboxNeutralSVG
        : COMMS_SVGS.CheckboxUncheckedSVG,
    handleCheckboxClick: () => {
      if (selectedOptions?.length !== 0) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions(listOptions);
      }
    },
  };

  const columnConfigDefault = useAppSelector(
    getConfigByTableKey('chatActionSendSchemes')
  );

  const getColumnConfig = useMemo(() => {
    if (view === 'search') {
      const { code, ...rest } = columnConfigDefault;
      return rest;
    } else {
      const { codeSelection, ...rest } = columnConfigDefault;
      return rest;
    }
  }, [view]);

  const columnConfig = getColumnConfig;

  const columns = useReactTableCell(
    //@ts-ignore
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {},
    checkboxData
  );

  return (
    <Drawer
      open={actionDrawer?.open}
      onClose={onCloseSchemeDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <div className="chat-drawer-main">
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              {actionDrawer?.type + ` to`}
            </span>
            <span className="sub-heading" style={theme.fontConfig.semiBold}>
              <Avatar size="mini" title={channelName} id={id} emoji={emojiId} />
              {` ${channelName}`}
            </span>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseSchemeDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="divider" />
        <div className="contents">
          {renderTopSection()}
          <div className="list-container">{renderTable()}</div>
          {selectedOptions.length > 0 && renderFooter()}
        </div>
      </div>
    </Drawer>
    // <ChatDrawer
    //   isOpen={actionDrawer?.open}
    //   onCloseDrawer={onCloseSchemeDrawer}
    //   search={{
    //     searchKey,
    //     onSearch: (text) => setSearchKey(text),
    //     placeholder: 'Search SKU, Product Name',
    //     suggestions: [],
    //   }}
    //   headingText={actionDrawer?.type}
    //   list={listOptions}
    //   selectedOptions={selectedOptions}
    //   renderItem={(item, isSelected, isReview) => (
    //     <ChatActionSchemeCard
    //       scheme={item}
    //       isSelected={isSelected}
    //       onCheckUnCheck={onCheckUnCheck}
    //       isReview={isReview}
    //       updatePrice={updatePrice}
    //     />
    //   )}
    //   noteOptions={NOTE_OPTIONS}
    //   actionNote={note}
    //   setActionNote={setNote}
    //   publishMessage={() => {
    //     publishMessage(MessageType.SCHEME_LIST, messageData, note);
    //     onCloseSchemeDrawer();
    //   }}
    //   isLoading={schemesListAPIResponse?.isLoading}
    //   emptyStateMessage={'No schemes to list'}
    // />
  );
};

export const getToolTipMap = (scheme: Scheme) => {
  const startMoment = moment.utc(scheme?.startsAt);
  const endMoment = moment.utc(scheme?.endsAt);
  const isComingSoon = startMoment.isAfter(moment());
  const isExpired = endMoment.isBefore(moment());

  const text = isComingSoon ? 'COMING SOON' : isExpired ? 'EXPIRED' : 'ACTIVE';
  const color = isComingSoon ? '#4481B4' : isExpired ? '#e6564c' : '#4f9e52';
  const image = isComingSoon
    ? COMMS_SVGS.ComingSoon
    : isExpired
    ? COMMS_SVGS.Expired
    : COMMS_SVGS.Active;
  const bgColor = isComingSoon ? '#99c9f0' : isExpired ? '#F2c9c7' : '#Dffffb';
  const title = isComingSoon
    ? `Starts on ${startMoment?.format('Do MMMM YYYY')}`
    : isExpired
    ? `Expired on ${endMoment?.format('Do MMMM YYYY')}`
    : `${startMoment?.format('Do MMMM')} - ${endMoment?.format(
        'Do MMMM YYYY'
      )}`;

  return {
    text,
    color,
    image,
    bgColor,
    title,
  };
};
