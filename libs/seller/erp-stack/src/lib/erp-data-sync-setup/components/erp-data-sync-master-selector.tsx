import React, { useContext, useState } from 'react';
import { Menu, MenuItem, Box, Typography, ListItemIcon } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { SVGS } from '@zonofi/seller-components';

export const ERPDataSyncMasterSelector: React.FC<{
  selectedType: string;
  onSelectAnyMaster: (master: string) => void;
  masters: any[];
  setShowMasterList: (v: boolean) => void;
  showMasterList: boolean;
  uploadedFiles: Record<string, File>;
}> = ({
  selectedType,
  onSelectAnyMaster,
  masters,
  setShowMasterList,
  showMasterList,
  uploadedFiles,
}) => {
  const { theme } = useContext(ThemeContext);
  const [anchorEl, setAnchorEl] = useState(null);
  const [submenuAnchorEl, setSubmenuAnchorEl] = useState(null);

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setSubmenuAnchorEl(null);
  };

  const handleOpenSubmenu = (event) => {
    setSubmenuAnchorEl(event.currentTarget);
  };

  const handleCloseSubmenu = () => {
    setSubmenuAnchorEl(null);
  };

  return (
    <div className="erp-data-sync-type-box-container">
      <div
        className={`erp-data-sync-type-box erp-data-sync-type-box-upload`}
        onClick={(e) => {
          // setShowMasterList(!showMasterList);
          handleOpenMenu(e);
        }}
      >
        <img src={Z_SVGS.UploadBlue} />
        <div className="erp-data-type-box-text">
          <span className="primary-font-semibold">Upload file</span>
          <span
            className="primary-font-regular"
            style={{ fontStyle: 'italic' }}
          >
            xls, xlsx, json or csv file of maximum 5 mb size.
          </span>
        </div>
        {selectedType === 'upload' && (
          <img
            src={Z_SVGS.AcceptTick}
            className="erp-data-sync-selected-tick"
          />
        )}
      </div>
      {/* {showMasterList && masters && (
        <div
          className="erp-data-sync-master-list"
          style={theme.fontConfig.regular}
        >
          {masters
            ?.filter((i) => !uploadedFiles?.[i?.id])
            ?.map((i) => {
              return (
                <span onClick={() => i?.onClick()} key={i?.id}>
                  {i?.title}
                </span>
              );
            })}
        </div>
      )} */}
      {/* Main Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        sx={{
          height: 430,
        }}
        slotProps={{
          paper: {
            style: {
              borderRadius: 8,
            },
          },
        }}
      >
        <Typography
          className="seller-font-size-small primary-font-semibold"
          color="text.secondary"
          sx={{
            whiteSpace: 'normal',
            wordBreak: 'break-word',
            paddingInline: 1,
          }}
        >
          MASTERS
        </Typography>
        {masters
          ?.filter((i) => !uploadedFiles?.[i?.id])
          ?.map((item) =>
            item.children ? (
              <MenuItem
                key={item.id}
                onClick={handleOpenSubmenu}
                sx={{ alignItems: 'center', gap: 1, width: 450 }}
              >
                <ListItemIcon>
                  <img src={item.icon} width={25} />
                </ListItemIcon>
                <Box>
                  <Typography
                    className="seller-font-size-subheading primary-font-regular"
                    sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}
                  >
                    {item.title}
                  </Typography>
                  {item.description && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      className="seller-font-size-small primary-font-regular"
                      sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}
                    >
                      {item.description}
                    </Typography>
                  )}
                </Box>
                <ListItemIcon>
                  <img alt="right-btn" src={Z_SVGS.RightArrowBlack} />
                </ListItemIcon>
              </MenuItem>
            ) : (
              <MenuItem
                key={item.id}
                onClick={() => {
                  onSelectAnyMaster(item.id);
                  handleCloseMenu();
                }}
                sx={{ alignItems: 'center', gap: 1, width: 450 }}
              >
                <ListItemIcon>
                  <img src={item.icon} width={25} />
                </ListItemIcon>
                <Box>
                  <Typography className="seller-font-size-subheading primary-font-regular">
                    {item.title}
                  </Typography>
                  {item.description && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      className="seller-font-size-small primary-font-regular"
                      sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}
                    >
                      {item.description}
                    </Typography>
                  )}
                </Box>
              </MenuItem>
            )
          )}
      </Menu>

      {/* Submenu (Cart Upload Options) */}
      <Menu
        anchorEl={submenuAnchorEl}
        open={Boolean(submenuAnchorEl)}
        onClose={handleCloseSubmenu}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      >
        {masters
          ?.find((m) => m?.id === 'cart')
          ?.children?.map((child) => (
            <MenuItem
              key={child.id}
              onClick={() => {
                onSelectAnyMaster('cart'); // keep same functionality
                handleCloseMenu();
              }}
              sx={{ alignItems: 'center', gap: 1 }}
            >
              <ListItemIcon>
                <img src={child.image} alt={child.title} width={32} />
              </ListItemIcon>
              <Box>
                <Typography className="seller-font-size-subheading primary-font-regular">
                  {child.title}
                </Typography>
                {child.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    className="seller-font-size-small primary-font-regular"
                  >
                    {child.description}
                  </Typography>
                )}
              </Box>
            </MenuItem>
          ))}
      </Menu>
    </div>
  );
};
