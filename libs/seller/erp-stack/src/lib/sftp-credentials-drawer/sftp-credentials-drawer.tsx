import { Drawer } from '@mui/material';
import React, { useEffect, useState } from 'react';
import './sftp-credentials-drawer.scss';
import { SHARED_SVGS, Tooltip } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import {
  getWorkspaceId,
  useAppSelector,
  useGenerateSFTPPasswordMutation,
} from '@zonofi/seller-rtk-store';
import axios from 'axios';
import { getConfigValue } from '@zonofi/common';
interface SFTPCredentialsDrawerProps {
  onClose: () => void;
  generatedPassword?: string;
  host: string;
  port: number;
  username: string;
}
export const SFTPCredentialsDrawer: React.FC<SFTPCredentialsDrawerProps> = ({
  onClose,
  generatedPassword,
  host,
  port,
  username,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [generateSFTPPasswordAPI, generateSFTPPasswordAPIResponse] =
    useGenerateSFTPPasswordMutation();
  const [copiedTextType, setCopiedTextType] = useState<string>('');
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };
  const [zosyncDriveLink, setZosyncDriveLink] = useState<string>('');
  const environment = getConfigValue('APP_ENV');
  useEffect(() => {
    let timer: any;
    if (copiedTextType) {
      timer = setTimeout(() => {
        setCopiedTextType('');
      }, 2000);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [copiedTextType]);
  useEffect(() => {
    axios
      .get<{ version: string; DownloadUrl: string }>(
        `https://zono-digital-zosync.s3.ap-south-1.amazonaws.com/zosync-drive/${environment === 'QA' ? 'qa' : 'prod'}/manifest.json`
      )
      .then((res) => {
        setZosyncDriveLink(res.data.DownloadUrl);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [environment]);
  const password = generateSFTPPasswordAPIResponse?.data?.password;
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
        ZöSync Drive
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
              ZöSync Drive Connection Credentials
            </div>
            <div className="sftp-credentials-section-top-subheader primary-font-regular">
              Credentials allow ZöTok to securely connect with your server for
              syncing files such as invoices, ledgers, or ERP exports.
            </div>
          </div>
          <div className="sftp-credentials-section-bottom">
            <div className="sftp-credentials-section-bottom-item">
              <div className="sftp-credentials-section-bottom-item-icon-left">
                <img alt="" width={20} src={SHARED_SVGS.NetworkDrive} />
              </div>
              <div className="sftp-credentials-section-bottom-item-details primary-font-semibold">
                <div className="sftp-credentials-section-bottom-item-details-top">
                  Host / Server Address
                </div>
                <div className="sftp-credentials-section-bottom-item-details-bottom">
                  {host}
                </div>
              </div>
              <div className="sftp-credentials-section-bottom-item-icon-right">
                {copiedTextType === 'host' ? (
                  <img alt="" width={16} src={SHARED_SVGS.AcceptTick} />
                ) : (
                  <Tooltip title="Copy">
                    <img
                      alt=""
                      src={SHARED_SVGS.CopyIcon}
                      width={20}
                      onClick={() => {
                        copyToClipboard(host || '');
                        setCopiedTextType('host');
                      }}
                    />
                  </Tooltip>
                )}
              </div>
            </div>
            <div className="sftp-credentials-section-bottom-item">
              <div className="sftp-credentials-section-bottom-item-icon-left">
                <img alt="" width={20} src={SHARED_SVGS.SwitchHost} />
              </div>
              <div className="sftp-credenti als-section-bottom-item-details primary-font-semibold">
                <div className="sftp-credentials-section-bottom-item-details-top">
                  Port Number
                </div>
                <div className="sftp-credentials-section-bottom-item-details-bottom">
                  {port}
                </div>
              </div>
              <div className="sftp-credentials-section-bottom-item-icon-right">
                <div className="sftp-credentials-section-bottom-item-icon-right">
                  {copiedTextType === 'port' ? (
                    <img alt="" width={16} src={SHARED_SVGS.AcceptTick} />
                  ) : (
                    <Tooltip title="Copy">
                      <img
                        alt=""
                        src={SHARED_SVGS.CopyIcon}
                        width={20}
                        onClick={() => {
                          copyToClipboard(port?.toString() || '');
                          setCopiedTextType('port');
                        }}
                      />
                    </Tooltip>
                  )}
                </div>
              </div>
            </div>
            <div className="sftp-credentials-section-bottom-item">
              <div className="sftp-credentials-section-bottom-item-icon-left">
                <img alt="" width={20} src={SHARED_SVGS.SupportUser} />
              </div>
              <div className="sftp-credentials-section-bottom-item-details primary-font-semibold">
                <div className="sftp-credentials-section-bottom-item-details-top">
                  User Name
                </div>
                <div className="sftp-credentials-section-bottom-item-details-bottom">
                  {username}
                </div>
              </div>
              <div className="sftp-credentials-section-bottom-item-icon-right">
                <div className="sftp-credentials-section-bottom-item-icon-right">
                  {copiedTextType === 'userName' ? (
                    <img alt="" width={16} src={SHARED_SVGS.AcceptTick} />
                  ) : (
                    <Tooltip title="Copy">
                      <img
                        alt=""
                        src={SHARED_SVGS.CopyIcon}
                        width={20}
                        onClick={() => {
                          copyToClipboard(username || '');
                          setCopiedTextType('userName');
                        }}
                      />
                    </Tooltip>
                  )}
                </div>
              </div>
            </div>
            <div className="sftp-credentials-section-bottom-item">
              <div className="sftp-credentials-section-bottom-item-icon-left">
                <img alt="" width={20} src={SHARED_SVGS.KeyBlack} />
              </div>
              <div className="sftp-credentials-section-bottom-item-details primary-font-semibold">
                <div className="sftp-credentials-section-bottom-item-details-top">
                  Password / Key
                </div>
                <div className="sftp-credentials-section-bottom-item-details-bottom">
                  {password ? (
                    password
                  ) : (
                    <ZoButton
                      label={'Generate Password'}
                      variant="secondary"
                      size="small"
                      onClick={() => {
                        generateSFTPPasswordAPI({
                          params: {
                            sellerWorkspaceId: workspaceId,
                          },
                        });
                      }}
                      style={{
                        width: 'max-content',
                        border: 'none',
                      }}
                      isLoading={generateSFTPPasswordAPIResponse?.isLoading}
                      // endIcon={
                      //   <img
                      //     alt=""
                      //     src={SHARED_SVGS.GenerateKeyBlue}
                      //     width={16}
                      //   />
                      // }
                    />
                  )}
                </div>
              </div>
              {(generateSFTPPasswordAPIResponse?.isSuccess ||
                generatedPassword) && (
                <div className="sftp-credentials-section-bottom-item-icon-right">
                  {copiedTextType === 'password' ? (
                    <img alt="" width={16} src={SHARED_SVGS.AcceptTick} />
                  ) : (
                    <Tooltip title="Copy">
                      <img
                        alt=""
                        src={SHARED_SVGS.CopyIcon}
                        width={20}
                        onClick={() => {
                          copyToClipboard(password || '');
                          setCopiedTextType('password');
                        }}
                      />
                    </Tooltip>
                  )}
                </div>
              )}
            </div>
            {!password ? null : (
              <div className="sftp-credentials-copy-info-section primary-font-semibold">
                Copy and save this password / key securely. Once this is closed
                the password will disappear.
              </div>
            )}
          </div>
        </div>
        <div className="recommended-sftp-clients-section">
          <div className="recommended-sftp-clients-section-header primary-font-semibold">
            Recommended
          </div>
          <div className="recommended-sftp-clients-section-item">
            <img alt="" src={SHARED_SVGS.ZotokAppsLogo} />
            <div className="recommended-sftp-clients-section-item-content">
              <div className="recommended-sftp-clients-section-item-content-header primary-font-semibold">
                ZöSync Drive
              </div>
              <div className="recommended-sftp-clients-section-item-content-subheader primary-font-regular">
                Sync data to ZöTok in real time using SSH based client only for
                windows
              </div>
            </div>
            <img
              src={SHARED_SVGS.DownloadBlue}
              alt=""
              width={24}
              className="recommended-sftp-clients-section-item-external-icon"
              onClick={() => {
                window.open(zosyncDriveLink, '_blank', 'noopener,noreferrer');
              }}
            />
          </div>
        </div>
        <div className="recommended-sftp-clients-section">
          <div className="recommended-sftp-clients-section-header primary-font-semibold">
            Others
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
              onClick={() => {
                window.open(
                  'https://filezilla-project.org',
                  '_blank',
                  'noopener,noreferrer'
                );
              }}
              className="recommended-sftp-clients-section-item-external-icon"
            />
          </div>
          <div className="recommended-sftp-clients-section-item">
            <img alt="" src={SHARED_SVGS.WinSEPIcon} />
            <div className="recommended-sftp-clients-section-item-content">
              <div className="recommended-sftp-clients-section-item-content-header primary-font-semibold">
                WinSCP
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
              onClick={() => {
                window.open(
                  'https://winscp.net/eng',
                  '_blank',
                  'noopener,noreferrer'
                );
              }}
            />
          </div>
        </div>
      </div>
    </Drawer>
  );
};
