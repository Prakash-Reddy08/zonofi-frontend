import React from 'react';
import { Spinner } from '@zonofi/commerce-common';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { IncorrectCredsSnackbar } from './components/incorrect-credentials-error';
import {
  DrawerWrapperNew,
  option,
  ZoButton,
  ZoInputText,
  ZoSelect,
} from '@zonofi/zo-components';
import './whatsapp-link-whatsapp-account-drawer.scss';

interface LinkToWhatsAppAccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  width: string;
  options: option[];
  handleConnect: () => void;
  handleCreate: () => void;
  handleShowError: () => void;
  value: string;
  showError: boolean;
  disabled: boolean;
  isLoading: boolean;
}

export const LinkToWhatsAppAccountDrawer: React.FC<
  LinkToWhatsAppAccountDrawerProps
> = ({
  isOpen,
  onClose,
  options,
  handleConnect,
  handleCreate,
  handleShowError,
  showError,
  value,
  disabled,
  isLoading,
}) => {
  const [showPassword, setShowPassword] = React.useState<boolean>(false);

  const handlePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const steps = [
    {
      title: "Open the WhatsApp app with the number you want to connect",
      subtitle: "This can be a WhatsApp personal or business number (NOT an API number)",
      number: 1
    },
    {
      title: "Scan the QR code to connect your phone",
      subtitle: "",
      subSteps: [
        "Click on Menu (three dots) in Android or Settings in iOS",
        "Tap on Linked Devices > Link a Device",
        "Scan the QR code. Your phone may take a few seconds to connect."
      ],
      number: 2
    }
  ];

  return (
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'56%'}>
      <div className="link-whatsapp-account-drawer">
        <div className="link-whatsapp-account-drawer-header">
          <span className="link-whatsapp-account-drawer-header-name font-primary-semibold">
            Link Your WhatsApp to Zotok
          </span>
          <img
            src={Z_SVGS.DrawerClose}
            alt="close-drawer"
            width={16}
            height={16}
            onClick={onClose}
          />
        </div>
        <div className="link-whatsapp-account-drawer-body">
        <div className="whatsapp-connect__container">
        {steps.map((step, index) => (
          <div key={index} className="whatsapp-connect__step">
            {index === 0 && <div className="whatsapp-connect__connector" />}
            
            <div className="whatsapp-connect__content">
              <div className="whatsapp-connect__number">
                <span>{step.number}</span>
              </div>
              <div className="whatsapp-connect__details">
                <h3 className="whatsapp-connect__title">{step.title}</h3>
                {step.subtitle && (
                  <p className="whatsapp-connect__subtitle">{step.subtitle}</p>
                )}
                {step.subSteps && (
                  <ol className="whatsapp-connect__substeps">
                    {step.subSteps.map((subStep, subIndex) => (
                      <li key={subIndex} className="whatsapp-connect__substep">
                        {subStep}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
