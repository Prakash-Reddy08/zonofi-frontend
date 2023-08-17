import React from 'react';
import { Route, Navigate } from 'react-router-dom';

const ProtectedRoute = ({ isAuthorized, ...props }) => {
  if (isAuthorized) {
    return <Route {...props} />;
  } else {
    return <Navigate to="/admin/home" />;
  }
};

export default ProtectedRoute;
