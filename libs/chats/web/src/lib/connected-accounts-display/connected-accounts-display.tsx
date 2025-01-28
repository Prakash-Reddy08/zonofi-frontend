import React, { useState } from 'react';
import './connected-accounts-display.scss';
import { theme } from '@zonofi/common';
import { ChevronDown, ChevronUp, Smartphone, MessageCircle } from 'lucide-react';
import PhoneList from './phone-list';
import RadiatingDot from './radiating-dot';
import { SHARED_SVGS } from '@zonofi/shared';

interface ConnectedAccountsDisplayProps  {
    onBack: () => void;
}

export const ConnectedAccountsDisplay: React.FC<ConnectedAccountsDisplayProps> = ({ onBack }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleExpand = () => {
      setIsExpanded(!isExpanded);
    };
  
   

    const onManagePhones = () => {
        console.log('Managing phones...');
      };
    
      const onSyncWhatsApp = () => {
        console.log('Syncing with WhatsApp...');
      };

      const phones = [
        {
          id: '1',
          name: 'Krishna',
          phoneNumber: '+91 93332 38232',
          isActive: true
        },
        {
          id: '2',
          name: 'Joshi Kiran',
          phoneNumber: '+91 93552 48384',
          lastSeen: '12 Dec 2024, 10:30 Am',
          isActive: false
        }
      ];

      const connectedCount = phones.length;
    
  return (
    <div
      className={`msg-input-root`}
      style={{ background: theme.chat.input.container }}
    >
        <div className="phone-connection">
      <div className="connection-summary" onClick={toggleExpand}>
        <div className="connection-info">
         <RadiatingDot isActive={true} size="small" />
          <span>{connectedCount}/10 Phone Connected</span>
        </div>
        {isExpanded ? (
          <ChevronUp className="chevron-icon" />
        ) : (
          <ChevronDown className="chevron-icon" />
        )}
      </div>

      {isExpanded && (
        <div className="connection-details">
          <div className="action-buttons">
            <button className="manage-phones" onClick={onManagePhones}>
              <img width={16} height={16} src={SHARED_SVGS.PhoneIcon} alt="Phone Icon" />
              Manage Phones
            </button>
            <button className="sync-whatsapp" onClick={onSyncWhatsApp}>
              <img width={16} height={16} src={SHARED_SVGS.WhatsAppIcon} alt="WhatsApp Icon" />
              Sync with WhatsApp
            </button>
          </div>
          
          <h2 className="section-title">Status of Connected Phones</h2>
          <PhoneList phones={phones} />
        </div>
      )}
    </div>
    </div>
  );
};
