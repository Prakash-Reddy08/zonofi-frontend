import React, { useState, useEffect, useRef } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { Avatar, CustomSvg } from '@zonofi/shared';
import './channel.scss';
import { AddRoutes } from '../add-segment/add-routes';


interface RoutesChannelProps {
  id: string;
  name: string;
  isSelected: boolean;
  onClick: () => void;
  onEditRoute: (routeId: string, routeName: string) => void;
  editingRouteId?: string | null;
  editingRouteName?: string;
  setEditingRouteId?: (id: string | null) => void;
  setEditingRouteName?: (name: string) => void;
  isCustomerTeamMemberDrawer?: boolean;
  setIsCustomerTeamMemberDrawer?: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}
export const RoutesChannel: React.FC<RoutesChannelProps> = ({
  id,
  name,
  isSelected,
  onClick,
  onEditRoute,
  editingRouteId,
  editingRouteName,
  setEditingRouteId,
  setEditingRouteName,
  isCustomerTeamMemberDrawer,
  setIsCustomerTeamMemberDrawer,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);


  const handleAction = (action: string) => {
    console.log(`Action "${action}" on Route ID: ${id}`);
    setShowMenu(false);
    if (action === 'edit-route') {
      onEditRoute(id, name); // 🚀 Trigger edit
    } else if (action === 'delete-route') {
      setShowDeletePopup(true);
    }
  };

  const handleDelete = () => {
    console.log('Deleting route:', id);
    setShowDeletePopup(false);
    // 🔧 Trigger your delete route logic here (API call, Redux action, etc.)
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className="channel routes primary-font-regular"
        // onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
        }}
      >
        {/* <CustomSvg
        svg={isSelected ? SVGS.CheckedComponent : SVGS.DefaultCheckComponent}
        colors={{}}
        height={15}
        width={15}
      /> */}
        <div className="channel-left">
          <Avatar title={name} cfa={true} profileUrl={''} size={24} />
          <div className='rightContent'>
            <span className="label">{name}</span>
            <span className='customerTeam'>
              <span className='customer'>Customers: 112</span> • <span className='team'>Team Members: 12</span>
            </span>
          </div>
        </div>
        {isHovered && (
          <div className="dots-menu" ref={menuRef}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu((prev) => !prev);
              }}
            >
              <SVGS.DotsActiveMenu width={20} height={20} />
            </button>

            {showMenu && (
              <div className="dropdown-menu">
                {/* <button onClick={() => handleAction('assign-view-member')}>Assign/View Member</button> */}
                <button
                  onClick={() => {
                    setIsCustomerTeamMemberDrawer && setIsCustomerTeamMemberDrawer(true);

                  }}
                > Assign/View Member
                </button>
                <button onClick={() => handleAction('edit-route')}>Edit Route</button>
                <button onClick={() => handleAction('move-route')}>Move Route</button>
                <button onClick={() => handleAction('delete-route')}>Delete Route</button>
              </div>
            )}
          </div>
        )}

      </div>
      {showDeletePopup && (
        <div className="delete-popup routesSec delete primary-font-regular">
          <div className="popup-content">
            <div className="popup-title">Delete Route</div>
            <div className="popup-description">
              Are you sure you want to delete this route?
            </div>
            <div className="popup-actions">
              <button className="cancel-btn" onClick={() => setShowDeletePopup(false)}>
                Cancel
              </button>
              <button className="delete-btn" onClick={handleDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  );
};
