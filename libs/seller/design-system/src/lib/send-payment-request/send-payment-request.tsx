import { ActionDrawer, SignedUrlResponse } from '@zonofi/seller-rtk-store';
import { ThemeContext, TostMsg } from '@zonofi/shared';
import React from 'react';
import { DrawerWrapper } from '../drawers/drawer-wrapper';
import { DrawerHeader } from '../drawers/drawer-header';
import Icon from 'react-native-easy-icon';
import { Toast } from '../toast/toast';
import { RequestPayment } from './request-payment-request';
import { Z_SVGS } from '../assets';

type ImageSelection = SignedUrlResponse & { id: string };

interface SendPaymentRequestProps {
  open: boolean;
  onCloseActionDrawer: () => void;
  actionDrawer: ActionDrawer;
  mode: any;
  accordionData: {
    title: string;
    subtitle: string;
    component: JSX.Element;
    showSearch: boolean;
  }[];
  openCard: number;
  setOpenCard: (value: React.SetStateAction<number>) => void;
  styles: Record<styleKeys, React.CSSProperties>;
  setSearchKey: (value: React.SetStateAction<string>) => void;
  searchKey: string;
  onBack: () => void;
  toastMsg: TostMsg;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  publishMessage: (amount: number, url: string, note?: string) => void;
  selected: ImageSelection | undefined;
  setSelected: React.Dispatch<React.SetStateAction<ImageSelection | undefined>>;
}

export const SendPaymentRequest: React.FC<SendPaymentRequestProps> = ({
  open,
  onCloseActionDrawer,
  actionDrawer,
  mode,
  accordionData,
  openCard,
  setOpenCard,
  styles,
  searchKey,
  setSearchKey,
  onBack,
  toastMsg,
  setToastMsg,
  publishMessage,
  selected,
  setSelected,
}) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <main className="send-payment chat-drawer-main">
        <DrawerHeader
          onCloseActionDrawer={onCloseActionDrawer}
          action={actionDrawer?.type || ''}
        />
        {mode.view === 'select' ? (
          <div className="accordion-list">
            {accordionData.map(
              ({ title, subtitle, component, showSearch }, index) => {
                return (
                  <>
                    <div
                      className="accordion-item"
                      onClick={() => setOpenCard(index)}
                      style={
                        openCard === index ? styles.borderOpen : styles.border
                      }
                    >
                      <div className="header-card">
                        <div className="title">
                          <div style={styles.accordionTitle}>{title}</div>
                          <div style={styles.accordionSubtitle}>{subtitle}</div>
                        </div>
                        <div
                          className="container"
                          style={{ width: showSearch ? '50%' : '20%' }}
                        >
                          {showSearch && openCard === index && (
                            <div className="search_bar">
                              <Z_SVGS.SearchIcon className="icon" />
                              <input
                                onChange={(e) => {
                                  setSearchKey(e.target.value);
                                }}
                                placeholder={'Search with invoice number'}
                                style={theme.fontConfig.regular}
                                value={searchKey}
                              />
                              {searchKey?.length !== 0 && (
                                <Z_SVGS.CloseCross
                                  className="close-icon"
                                  onClick={() => setSearchKey('')}
                                />
                              )}
                            </div>
                          )}
                          <Icon
                            type="fontisto"
                            name={
                              index === openCard ? 'angle-up' : 'angle-down'
                            }
                            color={theme.secondary}
                            size={20}
                          />
                        </div>
                      </div>
                      {openCard === index && (
                        <div className="panel">{component}</div>
                      )}
                    </div>
                    {index !== accordionData.length - 1 && (
                      <div style={styles.orText}>Or</div>
                    )}
                  </>
                );
              }
            )}
          </div>
        ) : (
          <div className="review-view">
            <div style={styles.reviewHeader}>
              <div
                style={{ marginRight: 8, cursor: 'pointer' }}
                onClick={onBack}
              >
                <Icon
                  type="ionicon"
                  name="chevron-back"
                  color={theme.text.primary}
                  size={20}
                />
              </div>
              Payment request for pending {mode.invoices.length} invoices
            </div>
            <div className="panel">
              <RequestPayment
                publishMessage={publishMessage}
                amount={mode.amount}
                selected={selected}
                setSelected={setSelected}
                setToastMsg={setToastMsg}
              />
            </div>
          </div>
        )}
      </main>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </DrawerWrapper>
  );
};

type styleKeys =
  | 'accordionTitle'
  | 'accordionSubtitle'
  | 'orText'
  | 'border'
  | 'borderOpen'
  | 'reviewHeader';
