import React from 'react';
import { ContactItem, theme } from '@zonofi/common';
import { chatStyles } from '@zonofi/chats-common/styles';
import { Avatar } from '../../avatar';
import { ContactViewAllPopup } from './contact-view-all-popup';

interface ContactViewProps {
  contacts: ContactItem[];
  userName?: string;
}

export const ContactView: React.FC<ContactViewProps> = ({
  contacts,
  userName = '',
}) => {
  const visibleContacts = contacts.slice(0, 3);
  const remainingCount = contacts.length - 3;

  return (
    <div
      key="contacts-container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        margin: '-4px', // Extend to edges to account for message-template padding (4px)
        paddingTop: '4px',
        paddingBottom: '8px',
        paddingLeft: '12px',
        paddingRight: '12px',
        width: 'calc(100% + 8px)', // Account for negative margins
        boxSizing: 'border-box',
        minWidth: 0, // Allow flex item to shrink below content size
        overflow: 'hidden', // Prevent content from overflowing
      }}
    >
      {/* Contact info section with avatars and names */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          width: '100%',
          minWidth: 0, // Allow flex item to shrink below content size
        }}
      >
        {/* Avatars container with overlapping */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 0,
            paddingRight: '24px',
            position: 'relative',
            isolation: 'isolate',
            flexShrink: 0, // Prevent avatars from shrinking
          }}
        >
          {visibleContacts.map((contact, index) => (
            <div
              key={index}
              style={{
                marginRight: index < visibleContacts.length - 1 ? '-24px' : 0,
                position: 'relative',
                zIndex: visibleContacts.length - index,
              }}
            >
              <Avatar
                id={contact.phoneNumber || contact.displayName || '-'}
                title={contact.displayName || 'Unknown'}
                variant="user"
                size="small"
              />
            </div>
          ))}
          {remainingCount > 0 && (
            <div
              style={{
                marginRight: '-24px',
                position: 'relative',
                zIndex: 0,
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: theme.nameColors?.[0] || '#632BB5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
              >
                +{remainingCount}
              </div>
            </div>
          )}
        </div>

        {/* Contact names */}
        <div
          style={{
            flex: '1 1 0%',
            minWidth: 0,
            maxWidth: '100%',
            ...chatStyles.fontRegular14Primary,
            color: '#000000',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            wordBreak: 'break-word',
          }}
        >
          {visibleContacts.map((c) => c.displayName || 'Unknown').join(', ')}
          {remainingCount > 0 &&
            ` & ${remainingCount} other${remainingCount > 1 ? 's' : ''}`}
        </div>
      </div>

      {/* Separator line */}
      <div
        style={{
          backgroundColor: '#f0f0f0',
          height: '1px',
          width: '100%',
          flexShrink: 0,
          minWidth: 0,
        }}
      />

      {/* View all button - centered */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          minWidth: 0,
        }}
      >
        <ContactViewAllPopup
          contacts={contacts}
          userName={userName}
          trigger={
            <button
              type="button"
              style={{
                ...chatStyles.fontSemiBold14Primary,
                color: '#32a7e8',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                padding: 0,
                textAlign: 'center',
              }}
            >
              View all
            </button>
          }
        />
      </div>
    </div>
  );
};
