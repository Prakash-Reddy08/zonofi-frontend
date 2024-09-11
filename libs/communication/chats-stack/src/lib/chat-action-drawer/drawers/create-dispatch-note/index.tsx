import React from 'react';
import { DrawerWrapperNew } from '@zonofi/ui-components';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Header from './components/header';
import FormMobilePreviewSection from './components/form-mobile-section';
import './create-dispatch-note.scss';
const CreateDispatchNote = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  return (
    <DrawerWrapperNew
      open={actionDrawer?.open}
      onClose={() => onCloseActionDrawer()}
      variant="default"
    >
      <div className="dispatch-note">
        <Header onCloseActionDrawer={onCloseActionDrawer} />
        <FormMobilePreviewSection />
      </div>
    </DrawerWrapperNew>
  );
};

export default CreateDispatchNote;
