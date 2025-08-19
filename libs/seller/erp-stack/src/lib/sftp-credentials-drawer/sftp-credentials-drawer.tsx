import { Drawer } from '@mui/material';
import React from 'react';
import './sftp-credentials-drawer.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
interface SFTPCredentialsDrawerProps {
  onClose: () => void;
}
export const SFTPCredentialsDrawer: React.FC<SFTPCredentialsDrawerProps> = ({
  onClose,
}) => {
  return (
    <Drawer
      open={true}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          backgroundColor: '#ecf0f5',
          width: '35%',
          overflow: 'hidden',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <div className="sftp-credential-drawer-header primary-font-semibold">
        SFTP Credentials
        <img
          alt=""
          src={SHARED_SVGS.CloseCrossIcon}
          onClick={onClose}
          style={{ cursor: 'pointer' }}
        />
      </div>
      <div className="sftp-credential-drawer-content">
        <div className="sftp-credentials-section">
          <div className="sftp-credentials-section-top">
            <div className="sftp-credentials-section-top-header primary-font-semibold">
              Recommended SFTP Client
            </div>
            <div className="sftp-credentials-section-top-subheader primary-font-regular">
              SFTP (Secure File Transfer Protocol) credentials allow ZöTok to
              securely connect with your server for syncing files such as
              invoices, ledgers, or ERP exports.
            </div>
          </div>
          <div className="sftp-credentials-section-bottom">
            <div className="sftp-credentials-section-bottom-item">
              <div className="sftp-credentials-section-bottom-item-icon-left">
                <img alt="" width={20} />
              </div>
              <div className="sftp-credentials-section-bottom-item-details primary-font-semibold">
                <div className="sftp-credentials-section-bottom-item-details-top">
                  Host / Server Address
                </div>
                <div className="sftp-credentials-section-bottom-item-details-bottom">
                  kasfdas
                </div>
              </div>
              <div className="sftp-credentials-section-bottom-item-icon-right">
                <img alt="" src={SHARED_SVGS.CopyIcon} width={20} />
              </div>
            </div>
            <div className="sftp-credentials-section-bottom-item">
              <div className="sftp-credentials-section-bottom-item-icon-left">
                <img alt="" width={20} />
              </div>
              <div className="sftp-credentials-section-bottom-item-details primary-font-semibold">
                <div className="sftp-credentials-section-bottom-item-details-top">
                  Port Number
                </div>
                <div className="sftp-credentials-section-bottom-item-details-bottom">
                  kasfdas
                </div>
              </div>
              <div className="sftp-credentials-section-bottom-item-icon-right">
                <img alt="" src={SHARED_SVGS.CopyIcon} width={20} />
              </div>
            </div>
            <div className="sftp-credentials-section-bottom-item">
              <div className="sftp-credentials-section-bottom-item-icon-left">
                <img alt="" width={20} />
              </div>
              <div className="sftp-credentials-section-bottom-item-details primary-font-semibold">
                <div className="sftp-credentials-section-bottom-item-details-top">
                  User Name
                </div>
                <div className="sftp-credentials-section-bottom-item-details-bottom">
                  kasfdas
                </div>
              </div>
              <div className="sftp-credentials-section-bottom-item-icon-right">
                <img alt="" src={SHARED_SVGS.CopyIcon} width={20} />
              </div>
            </div>
            <div className="sftp-credentials-section-bottom-item">
              <div className="sftp-credentials-section-bottom-item-icon-left">
                <img alt="" width={20} />
              </div>
              <div className="sftp-credentials-section-bottom-item-details primary-font-semibold">
                <div className="sftp-credentials-section-bottom-item-details-top">
                  Password / Key
                </div>
                <div className="sftp-credentials-section-bottom-item-details-bottom">
                  kasfdas
                </div>
              </div>
              <div className="sftp-credentials-section-bottom-item-icon-right">
                <img alt="" src={SHARED_SVGS.CopyIcon} width={20} />
              </div>
            </div>
            <ZoButton
              label={'Reset Password'}
              variant="secondary"
              size="small"
              onClick={() => {}}
              style={{
                width: 'max-content',
                border: 'none',
              }}
              endIcon={
                <img alt="" src={SHARED_SVGS.GenerateKeyBlue} width={16} />
              }
            />
          </div>
        </div>
        <div className="recommended-sftp-clients-section">
          <div className="recommended-sftp-clients-section-header primary-font-semibold">
            Recommended SFTP Client
          </div>
          <div className="recommended-sftp-clients-section-item">
            <img alt="" src={SHARED_SVGS.FileZillIcon} />
            <div className="recommended-sftp-clients-section-item-content">
              <div className="recommended-sftp-clients-section-item-content-header primary-font-semibold">
                Filezilla
              </div>
              <div className="recommended-sftp-clients-section-item-content-subheader primary-font-regular">
                It is open source software distributed free of charge under the
                terms of the GNU General Public License. Download client from
                filezilla website.
              </div>
            </div>
            <img
              src={SHARED_SVGS.ExternalLinkBlueIcon}
              alt=""
              width={24}
              className="recommended-sftp-clients-section-item-external-icon"
            />
          </div>
          <div className="recommended-sftp-clients-section-item">
            <img alt="" src={SHARED_SVGS.WinSEPIcon} />
            <div className="recommended-sftp-clients-section-item-content">
              <div className="recommended-sftp-clients-section-item-content-header primary-font-semibold">
                WinSEP
              </div>
              <div className="recommended-sftp-clients-section-item-content-subheader primary-font-regular">
                WinSCP is a popular SFTP client and FTP client for Microsoft
                Windows! Copy file between a local computer and remote servers.
                Download client from the WinSEP website.
              </div>
            </div>
            <img
              src={SHARED_SVGS.ExternalLinkBlueIcon}
              alt=""
              width={24}
              className="recommended-sftp-clients-section-item-external-icon"
            />
          </div>
        </div>
      </div>
    </Drawer>
  );
};
