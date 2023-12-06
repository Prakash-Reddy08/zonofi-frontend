import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// minified version is also included
// import 'react-toastify/dist/ReactToastify.min.css';

export const PushNotificationPopUp = () => {
  return (
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={true}
      closeOnClick={false}
      newestOnTop={true}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  );
};
