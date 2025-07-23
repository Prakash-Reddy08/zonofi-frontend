import { Drawer } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './add-tags-drawer.scss';
import { ZoButton } from '@zonofi/zo-components';

interface AddTagsDrawerProps {
  open: boolean;
  selectedTags: string[];
  onClose: () => void;
  setSelectedTags: (val: string[]) => void;
  onSave: () => void;
  isLoading: boolean;
  documentType: string;
  subType: string;
}

export const AddTagsDrawer: React.FC<AddTagsDrawerProps> = ({
  open,
  selectedTags,
  onClose,
  setSelectedTags,
  onSave,
  isLoading,
  documentType,
  subType,
}) => {
  const documentTypeTags = {
    products: [
      { label: 'Broucher', id: 'broucher' },
      { label: 'User Guides', id: 'userguide' },
      { label: 'Certificates', id: 'certificates' },
      { label: 'Product Photos', id: 'productphotos' },
      { label: 'Price Lists', id: 'pricelists' },
      { label: 'Spec Sheets', id: 'specsheets' },
      { label: 'Promo Materials', id: 'promomaterials' },
      { label: 'Catalogs', id: 'catalogs' },
      { label: 'Scheme Flyers', id: 'schemeflyers' },
      { label: 'MSDS', id: 'msds' },
      ...(subType === 'catalogue'
        ? [
            { label: 'Public Catalogue', id: 'public_catalogue' },
            { label: 'Wholesale Catalogue', id: 'wholesale_catalogue' },
            { label: 'Price List', id: 'price_list' },
            { label: 'Retail Price List', id: 'retail_price_list' },
            { label: 'Dealer Price List', id: 'dealer_price_list' },
            { label: 'B2B Price List', id: 'b2b_price_list' },
          ]
        : []),
    ],
    invoice: [
      { label: 'Sales Invoice', id: 'salesinvoice' },
      { label: 'Purchase Invoice', id: 'purchaseinvoice' },
      { label: 'Debit Note', id: 'debitnote' },
      { label: 'Credit Note', id: 'creditnote' },
      { label: 'Invoice Summary', id: 'invoicesummary' },
      { label: 'Tax Invoice', id: 'taxinvoice' },
    ],
    payment: [
      { label: 'Bank Receipt', id: 'bankreceipt' },
      { label: 'UPI Confirmation', id: 'upiconfirmation' },
      { label: 'Payment Advice', id: 'paymentadvice' },
      { label: 'Reconciliation Doc', id: 'reconciliationdoc' },
      { label: 'Adjustment Note', id: 'adjustmentnote' },
    ],
    dispatch: [
      { label: 'Delivery Note', id: 'deliverynote' },
      { label: 'LR Copy', id: 'lrcopy' },
      { label: 'Packing Slip', id: 'packingslip' },
      { label: 'Dispatch Summary', id: 'dispatchsummary' },
      { label: 'POD (Proof of Delivery)', id: 'proofofdelivery' },
    ],
    knowledge: [
      { label: 'Broucher', id: 'broucher' },
      { label: 'Knowledge', id: 'knowledge' },
      { label: 'Index', id: 'index' },
      { label: 'User Guide', id: 'userguide' },
      { label: 'Private', id: 'private' },
      { label: 'Public Catalogue', id: 'public_catalogue' },
      { label: 'Wholesale Catalogue', id: 'wholesale_catalogue' },
      { label: 'Price List', id: 'price_list' },
      { label: 'Retail Price List', id: 'retail_price_list' },
      { label: 'Dealer Price List', id: 'dealer_price_list' },
      { label: 'B2B Price List', id: 'b2b_price_list' },
    ],
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '30%',
          overflowX: 'hidden',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <div className="add-tags-drawer">
        <div className="add-tags-drawer-header primary-font-regular">
          <span className="add-tags-drawer-header-text primary-font-semibold">
            Add Tags
          </span>
          <img
            src={SHARED_SVGS.CloseIconSmall}
            alt=""
            className="add-tags-drawer-header-icon"
            onClick={onClose}
          />
        </div>
        <div className="add-tags-drawer-body primary-font-regular">
          <div className="add-tags-drawer-body-content">
            {documentType &&
              documentTypeTags[documentType]?.map((item) => {
                const isSelected = selectedTags.includes(item?.id);
                return (
                  <div className="add-tags-drawer-body-content-item">
                    <img
                      src={
                        isSelected
                          ? SHARED_SVGS.CheckedBox
                          : SHARED_SVGS.DefaultCheckboxNew
                      }
                      alt=""
                      className="item-icon"
                      onClick={() => {
                        const tags = selectedTags?.includes(item?.id)
                          ? selectedTags?.filter((id) => id !== item?.id)
                          : [...selectedTags, item.id];
                        setSelectedTags(tags);
                      }}
                    />
                    <span className="item-text">{item?.label}</span>
                  </div>
                );
              })}
          </div>
        </div>
        <div className="add-tags-drawer-footer">
          <ZoButton
            label={'Cancel'}
            onClick={onClose}
            startIcon={<img src={SHARED_SVGS.CloseRed} alt="" />}
            className="add-tags-drawer-footer-cancel"
          />
          <ZoButton
            label={'Save'}
            onClick={onSave}
            isLoading={isLoading}
            startIcon={<img src={SHARED_SVGS.CheckWhiteIcon} alt="" />}
            className="add-tags-drawer-footer-save"
          />
        </div>
      </div>
    </Drawer>
  );
};
