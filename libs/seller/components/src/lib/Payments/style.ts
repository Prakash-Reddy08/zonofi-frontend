import React from 'react';
import { StyleSheet } from 'react-native';
import { Colors } from './colors';
import { Theme } from '@zonofi/shared';

export const PaymentSyles = (theme: Theme) =>
  StyleSheet.create({
    FiraSansWhite12: {
      color: theme.text.primary,
      fontFamily: 'Fira Sans',
      fontSize: 12,
    },
    FiraSansWhite14: {
      color: theme.text.primary,
      fontFamily: 'Fira Sans',
      fontSize: 14,
    },
    FiraSansWhite18: {
      color: theme.text.primary,
      fontFamily: 'Fira Sans',
      fontSize: 18,
    },
    FiraSansWhite20: {
      color: theme.text.primary,
      fontFamily: 'Fira Sans',
      fontSize: 20,
    },
    FiraSansDarkGrey12: {
      color: Colors.zonoDarkGrey,
      fontFamily: 'Fira Sans',
      fontSize: 12,
    },
    FiraSansSuccessGreen20: {
      color: theme.status.success,
      fontFamily: 'Fira Sans',
      fontSize: 20,
      fontWeight: 'bold',
    },
    FiraSansFailRed20: {
      color: theme.status.danger,
      fontFamily: 'Fira Sans',
      fontSize: 20,
      fontWeight: 'bold',
    },
    FiraSansPendingRed20: {
      color: theme.status.neutral,
      fontFamily: 'Fira Sans',
      fontSize: 20,
      fontWeight: 'bold',
    },
  });
