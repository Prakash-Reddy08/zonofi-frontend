import {
  Box,
  Collapse,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemSecondaryAction,
} from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState } from 'react';
import { versionControl } from './WabaUserList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Share } from 'react-native';

interface wabaUserDrawerProps {
  versionUpgradeDrawer: boolean;
  setVersionUpgradeDrawer: (value: boolean) => void;
}

export const WabaUserDrawer: React.FC<wabaUserDrawerProps> = ({
  versionUpgradeDrawer,
  setVersionUpgradeDrawer,
}) => {
  const [expandedSupplier, setExpandedSupplier] = useState<number | null>(0);
  const handleToggle = (id: number) => {
    setExpandedSupplier(expandedSupplier === id ? null : id);
  };
  const dummyList = [
    {
      version: 'v1.0.0',
      isLatest: false,
      branchName: 'main',
      listUpdateVersions: [
        'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
        'Add Nvidia Blackwell/50 series support',
        'Drop support for Python 3.8',
        'Improve error messages for common errors',
        'Fix uni_pc samplers not working on audio and video models',
        'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
        'PromptServer: Return 400 for empty filename param',
        'Remove comfy.samplers self-import',
        'Frontend Update: v1.7.14',
        'Use torch.special.expm1',
        'Implement gradient-estimation sampler',
      ],
    },
    {
      version: 'v1.1.0',
      isLatest: false,
      branchName: 'develop',
      listUpdateVersions: [
        'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
        'Add Nvidia Blackwell/50 series support',
        'Drop support for Python 3.8',
        'Improve error messages for common errors',
        'Fix uni_pc samplers not working on audio and video models',
        'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
        'PromptServer: Return 400 for empty filename param',
        'Remove comfy.samplers self-import',
        'Frontend Update: v1.7.14',
        'Use torch.special.expm1',
        'Implement gradient-estimation sampler',
      ],
    },
    {
      version: 'v2.0.0',
      isLatest: true,
      branchName: 'release',
      listUpdateVersions: [
        'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
        'Add Nvidia Blackwell/50 series support',
        'Drop support for Python 3.8',
        'Improve error messages for common errors',
        'Fix uni_pc samplers not working on audio and video models',
        'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
        'PromptServer: Return 400 for empty filename param',
        'Remove comfy.samplers self-import',
        'Frontend Update: v1.7.14',
        'Use torch.special.expm1',
        'Implement gradient-estimation sampler',
      ],
    },
    {
      version: 'v2.1.0',
      isLatest: false,
      branchName: 'feature/xyz',
      listUpdateVersions: [
        'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
        'Add Nvidia Blackwell/50 series support',
        'Drop support for Python 3.8',
        'Improve error messages for common errors',
        'Fix uni_pc samplers not working on audio and video models',
        'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
        'PromptServer: Return 400 for empty filename param',
        'Remove comfy.samplers self-import',
        'Frontend Update: v1.7.14',
        'Use torch.special.expm1',
        'Implement gradient-estimation sampler',
      ],
    },
  ];
  return (
    <Drawer
      open={versionUpgradeDrawer}
      onClose={() => setVersionUpgradeDrawer(false)}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
          zIndex: 999999,
          backgroundColor: '#ECF0F5',
        },
      }}
    >
      <div>
        <div className="waba-drawer-container">
          <div className="waba-drawer-container-header">
            <div className="waba-drawer-container-header-icon-container">
              {!wabaUser /*|| wabaUserLoading*/ ? (
                <HeaderSkeleton />
              ) : (
                <>
                  <span
                    style={{ display: 'flex' }}
                    className="primary-font-regular"
                  >
                    {wabaUser?.profilePic ? (
                      <img
                        width={32}
                        height={32}
                        style={{ borderRadius: '50%', marginRight: '10px' }}
                        src={wabaUser?.profilePic}
                        alt="avatar"
                      />
                    ) : (
                      <div
                        style={{
                          // marginLeft: '12px',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          background: '#E5EFFF',
                          color: '#000',
                          borderRadius: '50%',
                          boxSizing: 'border-box',
                          fontSize: '12px',
                          lineHeight: '16px',
                          width: '32px',
                          height: '32px',
                        }}
                      >
                        {getInitials(wabaUser?.displayName)}
                      </div>
                    )}
                  </span>
                  <span
                    className="primary-font-semibold"
                    style={{
                      fontSize: '14px',
                      lineHeight: '20px',
                    }}
                  >
                    {' '}
                    {startCase(camelCase(wabaUser?.displayName || '-'))}{' '}
                  </span>
                </>
              )}
            </div>{' '}
            <div
              className="waba-drawer-container-close-icon"
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
              }}
              onClick={() => setVersionUpgradeDrawer(false)}
            >
              <img
                src={SHARED_SVGS?.closeBlackIcon}
                alt="closeCross"
                width={24}
                height={24}
              />
            </div>
            <span className="waba-drawer-container-text">Upgrade Version</span>
            <img
              src={SHARED_SVGS?.closeBlackIcon}
              alt="closeCross"
              width={24}
              height={24}
              onClick={() => setVersionUpgradeDrawer(false)}
              className="waba-drawer-container-close-icon"
            />
          </div>
        </div>
        <div className="waba-drawer-container-context">
          <List
            sx={{
              width: '100%',
            }}
          >
            {dummyList.map((eachVersion, key) => (
              <ListItem
                sx={{
                  alignItems: 'center',
                  mb: 1,

                  borderRadius: '6px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  paddingBottom: '12px',
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    boxSizing: 'border-box',
                    background: '#ffffff',
                    borderRadius: '8px',
                    paddingBottom:
                      expandedSupplier === key ? '16px' : undefined,
                  }}
                >
                  <div className="each-list-item-container">
                    <div className="each-list-item-container-header">
                      {versionControl('v40.23', '5 days', 'latest', 'details')}
                      <ListItemSecondaryAction
                        sx={{
                          position: 'relative',
                          right: '0px',
                          top: '16px',
                        }}
                      >
                        <IconButton onClick={() => handleToggle(key)}>
                          {expandedSupplier === key ? (
                            <ExpandLessIcon />
                          ) : (
                            <ExpandMoreIcon />
                          )}
                        </IconButton>
                      </ListItemSecondaryAction>
                    </div>
                  </div>
                  <Collapse
                    in={expandedSupplier === key}
                    timeout="auto"
                    unmountOnExit
                    sx={{
                      '& .division_head_sec': {
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0px',
                        paddingBottom: '12px',
                      },
                      '& .supplier_division_sec': {
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                      },
                      '& .division_items': {
                        display: 'inline-block',
                        padding: '4px 8px',
                        border: '1px solid #d9d9d9',
                        borderRadius: '50px',
                        backgroundColor: '#fff',
                        cursor: 'pointer',
                        '&.selected': {
                          backgroundColor: '#CEEAF9',
                          color: '#000',
                          border: '1px solid #32A7E8',
                        },
                      },
                    }}
                  >
                    <div className="version-list-content-container">
                      <span className="version-list-content-container-heading">
                        What's Changed
                      </span>
                      <ul className="version-list-content-container-updates">
                        {eachVersion?.listUpdateVersions.map((eachtext) => (
                          <li className="version-list-content-container-eachlist">
                            {eachtext}
                          </li>
                        ))}
                      </ul>
                      <div className="version-button-container">
                        <button
                          type="button"
                          className="version-upgrade-button"
                        >
                          <img
                            src={SHARED_SVGS?.upgradeIcon}
                            alt="UpgradeImage"
                          />
                          <span className="version-upgrade-button-text">
                            Upgrade
                          </span>
                        </button>
                        <button
                          type="button"
                          className="version-compair-button"
                        >
                          <img
                            src={SHARED_SVGS?.compairIcon}
                            alt="UpgradeImage"
                          />
                          <span className="version-upgrade-comapair-text">
                            Compair
                          </span>
                        </button>
                      </div>

                      {/* <button
                        type="button"
                        className="version-list-content-container-button"
                      >
                        <img
                          src={SHARED_SVGS?.superAdminUpdateIcon}
                          alt="arrowIcon"
                        />
                        <span className="version-list-content-container-button-text">
                          Compare & upgrade
                        </span>
                      </button> */}
                    </div>
                  </Collapse>
                </Box>
              </ListItem>
            ))}
          </List>
        </div>
      </div>
    </Drawer>
  );
};
