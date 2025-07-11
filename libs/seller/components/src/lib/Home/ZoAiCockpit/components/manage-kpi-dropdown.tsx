import React, { useContext } from 'react';
import { Menu, MenuItem, MenuList, ListSubheader } from '@mui/material';
import { UserKpis } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './manage-kpi-dropdown.scss';

interface ManageKpiDropdownProps {
  setKpis: (
    kpitList: {
      kpi_id: string;
      position: number;
    }[]
  ) => void;
  kpiList: UserKpis[];
  anchor: any;
  kpiDropdownRef: any;
  open: boolean;
  handleClose: () => void;
  handleClick: (event: any) => void;
}

export const ManageKpiDropdown: React.FC<ManageKpiDropdownProps> = ({
  kpiList,
  setKpis,
  anchor,
  kpiDropdownRef,
  open,
  handleClick,
  handleClose,
}) => {
  const { theme } = useContext(ThemeContext);
  const pinnedList = React.useMemo(
    () => kpiList?.filter((x) => x?.pinned) || [],
    [kpiList]
  );
  const unPinnedList = React.useMemo(
    () => kpiList?.filter((x) => !x?.pinned) || [],
    [kpiList]
  );

  const handleOnItemClick = (kpi_id: string) => {
    const selectedKpi =
      pinnedList.find((item) => item.kpi_id === kpi_id) ||
      unPinnedList.find((item) => item.kpi_id === kpi_id);

    if (pinnedList.some((item) => item?.kpi_id === kpi_id)) {
      if (pinnedList.length === 1) {
        const newKpiList = pinnedList
          ?.filter((i) => i?.kpi_id === kpi_id)
          .map((x, indexVaue) => ({
            kpi_id: x.kpi_id,
            position: indexVaue + 1,
          }));
        setKpis(newKpiList);
        return;
      }
      const newKpiList = pinnedList
        ?.filter((i) => i?.kpi_id !== kpi_id)
        ?.map((x, indexVaue) => ({
          kpi_id: x.kpi_id,
          position: indexVaue + 1,
        }));
      setKpis(newKpiList);
    } else {
      if (pinnedList?.length < 8) {
        const currentKpiList = pinnedList?.map((x) => ({
          kpi_id: x.kpi_id,
          position: x.position,
        }));
        setKpis([
          ...currentKpiList,
          {
            kpi_id: selectedKpi?.kpi_id,
            position: pinnedList?.length + 1,
          },
        ]);
      }
    }
  };

  return (
    <div className="manage-kpi-dropdown">
      <div
        className={`manage-kpi-dropdown-trigger ${open ? 'dropdown-open' : ''}`}
        ref={kpiDropdownRef}
        onClick={handleClick}
      >
        <div className="manage-kpi-dropdown-trigger-left">
          <img src={SHARED_SVGS.KPIIcon} alt="" />
          <span
            className="manage-kpi-dropdown-trigger-label seller-font-size-regular primary-font-regular"
            style={theme.fontConfig.regular}
          >
            Manage KPIs
          </span>
        </div>
        <img
          alt=""
          width="12px"
          height="6px"
          src={open ? SHARED_SVGS.UpIcon : SHARED_SVGS.DownIcon}
        />
      </div>
      <Menu
        anchorEl={
          // anchor ?
          // anchor :
          kpiDropdownRef.current
        }
        open={open}
        onClose={handleClose}
        className="manage-kpi-dropdown-container"
      >
        <MenuList>
          {pinnedList.length > 0 && (
            <ListSubheader
              sx={{
                lineHeight: '24px',
              }}
            >
              <span className="manage-kpi-dropdown-container-label-heading primary-font-semibold seller-font-size-regular">
                Pinned Max 8 metrics
              </span>
            </ListSubheader>
          )}
          {pinnedList.map((item) => (
            <MenuItem
              value={item.kpi_id}
              onClick={() => handleOnItemClick(item.kpi_id)}
              className="manage-kpi-dropdown-container-label"
            >
              <img
                src={SHARED_SVGS.PinnedIcon}
                alt=""
                className="manage-kpi-dropdown-container-label-icon"
              />
              <span className="primary-font-regular seller-font-size-regular">
                {item.kpi_name}
              </span>
            </MenuItem>
          ))}
          {unPinnedList.length > 0 && (
            <ListSubheader
              sx={{
                lineHeight: '24px',
              }}
            >
              <span className="manage-kpi-dropdown-container-label-heading primary-font-semibold seller-font-size-regular">
                Others
              </span>
            </ListSubheader>
          )}
          {unPinnedList.map((item) => (
            <MenuItem
              value={item.kpi_id}
              onClick={() => handleOnItemClick(item.kpi_id)}
              className="manage-kpi-dropdown-container-label"
            >
              <img
                src={SHARED_SVGS.PaperPinBlack}
                alt=""
                className="manage-kpi-dropdown-container-label-icon"
              />
              <span className="primary-font-regular seller-font-size-regular">
                {item.kpi_name}
              </span>
            </MenuItem>
          ))}
        </MenuList>
      </Menu>
    </div>
  );
};
