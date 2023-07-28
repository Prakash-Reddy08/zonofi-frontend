import { PHARMA_ROUTES } from '@zonofi/shared';
import { Route, Routes } from 'react-router-dom';
import PharmaBaseLayout from './pharmaBaseLayout';
import {
  CreateGroupsLayout,
  CreateHierarchyLayout,
  HierarchyGroupLayout,
  HierarchyListLayout,
  HierarchySegmentationLayout,
  HomeLayout,
  ImportLayout,
  ReportsLayout,
  SentTeamInviteListLayout,
} from '../../screens';
import React from 'react';

const CommonRoutes = () => {
  return <Routes></Routes>;
};

export default CommonRoutes;
