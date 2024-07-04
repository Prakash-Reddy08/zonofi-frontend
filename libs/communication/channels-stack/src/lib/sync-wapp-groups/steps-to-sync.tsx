import React, { useContext } from 'react';
import {
  getToken,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { COMMS_PNGS } from '@zonofi/communication-components';

export const StepsToSync: React.FC<{
  openPreview: () => any;
}> = ({ openPreview }) => {
  const { theme } = useContext(ThemeContext);
  const accessToken = useAppSelector(getToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  return (
    <div className="sync-wapp-groups-steps-main">
      <img
        src={COMMS_PNGS.SyncGroups}
        className="sync-wapp-groups-steps-icon-1"
      />

      <h1
        style={{ ...theme.fontConfig.bold, fontSize: 20, margin: 0, }}
        className="comms-font-size-semi-bold"
      >
        Instructions
      </h1>
      <div
        style={{ ...theme.fontConfig.semiBold }}
        className="comms-font-size-semi-bold sync-wapp-groups-sub-header"
      >
        Install an extension
      </div>
      <div
        style={{ ...theme.fontConfig.regular, color: '#758195' }}
        className="comms-font-size-regular sync-wapp-groups-sub-header"
      >
        Important: You can’t add extensions when you browse in Incognito mode or
        in the guest mode.
      </div>
      <ol className="sync-wapp-groups-steps">
        <li
          style={{
            ...theme.fontConfig.regular,
          }}
          className='sync-wapp-groups-list-item-1'
        >
          Open the{' '}
          <a
            href={`https://chromewebstore.google.com/collection/get_started`}
            target="_blank"
            style={{color: '#32A7E8'}}
          >
            Chrome Web Store
          </a>
        </li>
        <li
          style={{
            ...theme.fontConfig.regular,
          }}
          className='sync-wapp-groups-list-item-1'
        >
          Find{' '}
          <span
            style={{
              ...theme.fontConfig.semiBold,
            }}
          >
            ZöTok WhatsApp Group Sync
          </span>
        </li>

        <li
          style={{
            ...theme.fontConfig.regular,
          }}
          className='sync-wapp-groups-list-item-1'
        >
          Click{' '}
          <span
            style={{
              ...theme.fontConfig.semiBold,
            }}
          >
            Add to Chrome.
          </span>
        </li>
        <li
          style={{
            ...theme.fontConfig.regular,
          }}
          className='sync-wapp-groups-list-item-1'
        >
          During installation, a prompt titled “ZöTok WhatsApp Group Sync” will
          appear. Click on the{' '}
          <span
            style={{
              ...theme.fontConfig.semiBold,
            }}
          >
            Add extension
          </span>{' '}
          button to continue.
        </li>
        <li
          style={{
            ...theme.fontConfig.regular,
          }}
          className='sync-wapp-groups-list-item-1'
        >
          After the installation, an icon related to{' '}
          <span
            style={{
              ...theme.fontConfig.semiBold,
            }}
          >
            ZöTok
          </span>{' '}
          will be displayed on the top bar.
        </li>

        {/* <li
          style={{
            ...theme.fontConfig.regular,
          }}
        >
          <span
            style={{
              ...theme.fontConfig.regular,
              textDecorationLine: 'underline',
              cursor: 'pointer',
            }}
            onClick={openPreview}
          >
            View last synced groups
          </span>
        </li> */}
      </ol>
      <div
        style={{ ...theme.fontConfig.semiBold }}
        className="comms-font-size-semi-bold sync-wapp-groups-sub-header"
      >
        Using extension
      </div>
      <ol className="sync-wapp-groups-steps">
        <li
          style={{
            ...theme.fontConfig.regular,
          }}
          className='sync-wapp-groups-list-item-1'
        >
          Open the{' '}
          <a
            style={{color: '#32A7E8'}}
            href={`https://web.whatsapp.com?workspaceId=${workspaceId}`}
            target="_blank"
          >
            WhatsApp Web
          </a>
        </li>
        <li
          style={{
            ...theme.fontConfig.regular,
          }}
          className='sync-wapp-groups-list-item-1'
        >
          Login to your WhatsApp Web and click on{' '}
          <span
            style={{
              ...theme.fontConfig.semiBold,
            }}
          >
            ZöTok WhatsApp Group Sync extension.
          </span>
        </li>
        <li
          className='sync-wapp-groups-list-item-1'
          style={{
            ...theme.fontConfig.regular,
          }}
        >
          Select the list of groups shown in the extension.
        </li>
        <li
          className='sync-wapp-groups-list-item-1'
          style={{
            ...theme.fontConfig.regular,
          }}
        >
          Click on{' '}
          <span
            style={{
              ...theme.fontConfig.semiBold,
            }}
          >
            Sync to ZöTok Channel.
          </span>{' '}
          It will automatically redirected to ZöTok Tab.
        </li>
        <li
          className='sync-wapp-groups-list-item-1'
          style={{
            ...theme.fontConfig.regular,
          }}
        >
          Select the Contacts and manage contacts to your customers list.
        </li>
      </ol>
    </div>
  );
};
