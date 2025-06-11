import {
  colors,
  fontConfig,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Avatar } from '../../../../../shared/src/lib/avatar/avatar';
import React, { useContext, useEffect, useState, useRef } from 'react';
import { StyleSheet, View, Image, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import CustomerCfaDivisionTag from './customer-cfa-division-tag';
import { AnyARecord } from 'dns';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Menu,
  MenuItem,
  IconButton,
} from '@mui/material';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ExpandLess from '@mui/icons-material/ExpandLess';
import MoreVert from '@mui/icons-material/MoreVert';
import './customer-cfa-division.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';

const DivisionComponent = (props: {
  index: number;
  expandedIndex: number | null;
  setExpandedIndex: (index: number | null) => void;
  setShowDivisions: (index: number) => void;
  showDivisions: number;
  data: any;
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [expanded, setExpanded] = useState(false);
  // const [divisions, setDivisions] = useState(props.data.divisions);
  const [viewMore, setViewMore] = useState(false);
  const { index, expandedIndex, setExpandedIndex, data } = props;
  const isExpanded = expandedIndex === index; // Check if this is the open accordion
  const [divisions, setDivisions] = useState(data.divisions);
  const [isDeleted, setIsDeleted] = useState(false);

  // Menu state
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const menuRef = useRef<HTMLDivElement>(null);

  // const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
  //   event.stopPropagation(); // Prevent accordion from expanding
  //   setAnchorEl(event.currentTarget);
  // };

  // const handleMenuClose = () => {
  //   setAnchorEl(null);
  // };

  const handleDeleteCfaDivision = () => {
    setIsDeleted(true); // <-- REMOVE COMPONENT
    setAnchorEl(null);
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation(); // Prevent accordion from expanding
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // ✅ Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        handleMenuClose();
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  if (isDeleted) return null; // <-- If deleted, return nothing

  return (
    <div className="details_cfaDivision">
      <Accordion
        expanded={isExpanded}
        onChange={() => setExpandedIndex(isExpanded ? null : index)}
        style={{
          width: '100%',
          boxShadow: 'none',
          border: '1px solid #ddd',
          borderRadius: 6,
          ...theme.fontConfig.regular,
        }}
      >
        <AccordionSummary
          // expandIcon={isExpanded ? <ExpandLess /> : <ExpandMore />}
          aria-controls="panel-content"
          id="panel-header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex' }}>
            <div className="avatar-container">
              {/* <span
                style={{
                  textDecoration: 'none',
                }}
              >
                <Avatar
                  title={props.data.name}
                  cfa={true}
                  profileUrl={''}
                  size={32}
                />
              </span> */}
              <span className="avatar_icon">
                <ZoAvatar
                  title={props.data.name}
                  shape="round"
                  variant={AvatarSizeVariants.LARGE}
                />
              </span>
            </div>
            <div className="details-container">
              <div className="cfaDetails">
                <span className="name_unlock_sec">
                  <span className="name">{props.data.name}</span>
                  <span className="unlocked">
                    <img src={SHARED_SVGS.UnLockIconNew} />
                    Unlocked
                  </span>
                </span>
                <span className="mobile_divisionNumber">
                  {/* <span className="mobile">+91 7893541511</span>
                  <span className="pointer">•</span> */}
                  <span className="divisionnumber">
                    {props.data.divisions.length} Divisions
                  </span>
                </span>
                {/* <span className='cfaCode'>#{props.data.cfaCode}</span> */}
              </div>
            </div>
          </div>
          {/* More Options (⋮) - Separate from AccordionSummary */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* Expand Icon */}
            {/* {isExpanded ? <ExpandLess /> : <ExpandMore />} */}
            <IconButton
              onClick={(event) => {
                event.stopPropagation(); // Prevent interference with accordion
                setExpandedIndex(isExpanded ? null : index);
              }}
              size="small"
              style={{
                transition: 'background-color 0.2s ease-in-out',
              }}
            >
              {isExpanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
            <IconButton
              onClick={(event) => {
                event.stopPropagation(); // Prevent interference with accordion
                if (open) {
                  handleMenuClose();
                } else {
                  handleMenuClick(event);
                }
              }}
              size="small"
              style={{
                marginLeft: 4,
                borderRadius: 2,
                backgroundColor: open ? '#ebf6fd' : 'transparent', // Change background color when open
                transition: 'background-color 0.2s ease-in-out',
              }}
            >
              <MoreVert />
            </IconButton>
          </div>
        </AccordionSummary>

        <AccordionDetails className="accDetails">
          <span className="divisionCount">
            Divisions ({props.data.divisions.length})
          </span>
          <div
            className="accDetails_Sec"
            style={{ overflow: 'scroll', maxHeight: '370px' }}
          >
            {divisions.map(
              (i: {
                name: string | null | undefined;
                code: string | null | undefined;
                isActive: boolean | null | undefined;
              }) => {
                return (
                  <div className="detailsSec">
                    <span className="name">{i?.name}</span>
                    {/* <span className='code'>{i?.code}</span> */}
                    {/* <span className='status'>
                      {<CustomerCfaDivisionTag isActive={i.isActive} />}
                    </span> */}
                  </div>
                );
              }
            )}
          </div>
        </AccordionDetails>
      </Accordion>
      <div className="moreVert_icon">
        <div ref={menuRef}>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            // onClose={() => setAnchorEl(null)}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            disablePortal={false} // Ensure the menu is rendered in the body, not inside the parent
            disableEnforceFocus={true}
            sx={{
              zIndex: 2000, // Higher than the drawer's z-index
              position: 'inherit',
            }}
          >
            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                console.log('Edit clicked');
              }}
            >
              <span className="edit-icon">
                <img src={SHARED_SVGS?.EditPencilIcon} alt="EditIcon" />
              </span>
              Edit
            </MenuItem>
            <MenuItem
              // onClick={() => {
              //   setAnchorEl(null);
              //   console.log("Delete clicked");
              // }}
              onClick={() => {
                handleDeleteCfaDivision();
                handleMenuClose(); // ⬅ Close menu after deleting
              }}
              className="delete"
            >
              <span className="delete-icon" style={{ display: 'flex' }}>
                <img
                  src={SHARED_SVGS?.DeleteIconRed}
                  width={18}
                  alt="DeleteIcon"
                />
              </span>
              Delete
            </MenuItem>
          </Menu>
        </div>
      </div>
    </div>
  );
};

export default DivisionComponent;
