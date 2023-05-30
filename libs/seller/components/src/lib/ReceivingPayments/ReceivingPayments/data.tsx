import React, { useContext } from 'react';
import { Colors } from '../colors';
import moment from 'moment-timezone';
import _ from 'lodash';
import { currencyFormat } from '@zonofi/seller-helpers';
import { SVGS } from '../../Assets';
import { Pressable } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = (sortDirection, setSortDirection) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return [
    {
      id: 'date',
      Header: () => {
        const getSvgComponent = () => {
          return sortDirection ? (
            <img
              alt=""
              src={SVGS.SortByIcon}
              style={{
                transform: 'rotate(180deg)',
                marginLeft: '5px',
                marginTop: '2px',
              }}
            />
          ) : (
            <img
              alt=""
              src={SVGS.SortByIcon}
              style={{ marginLeft: '5px', marginTop: '2px' }}
            />
          );
        };
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              width: '10rem',
              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
                paddingLeft: 19,
              }}
            >
              Date
            </div>
            <Pressable
              onPress={() => {
                setSortDirection(!sortDirection);
              }}
            >
              {getSvgComponent()}
            </Pressable>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              width: '10rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'left',
              marginLeft: '2%',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
                paddingLeft: 17,
              }}
            >
              {moment(data.receivedDate ?? '-').format('Do MMMM, YYYY')}
            </div>
          </div>
        );
      },
    },
    {
      id: 'teamMember',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              width: '10rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'left',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
              }}
            >
              Team Member
            </div>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              width: '10rem',
              display: 'flex',
              alignItems: 'center',
              marginLeft: '2%',
              justifyContent: 'left',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'left',
                textTransform: 'capitalize',
              }}
            >
              {data?.collectionAgentTeamMemberName ?? '-'}
            </div>
          </div>
        );
      },
    },
    {
      id: 'amountReceived',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              display: 'flex',
              alignItems: 'center',
              width: '10rem',
              justifyContent: 'right',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
              }}
            >
              Amount Received
            </div>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '10rem',
              marginLeft: '8.3%',
              paddingBottom: 17,
              paddingTop: 17,
              justifyContent: 'right',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
              }}
            >
              {currencyFormat.format(data?.totalAmountReceived) ?? '-'}
            </div>
          </div>
        );
      },
    },
    {
      id: 'receivedCash',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              display: 'flex',
              alignItems: 'center',
              width: '10rem',
              justifyContent: 'right',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
              }}
            >
              Received Cash
            </div>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '10rem',
              marginLeft: '8.3%',
              paddingBottom: 17,
              paddingTop: 17,
              justifyContent: 'right',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
              }}
            >
              {currencyFormat.format(data?.totalAmountByCash) ?? '-'}
            </div>
          </div>
        );
      },
    },
    {
      id: 'receivedCheque',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              display: 'flex',
              alignItems: 'center',
              width: '10rem',
              justifyContent: 'right',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
              }}
            >
              Received Cheque
            </div>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '10rem',
              marginLeft: '8.3%',
              paddingBottom: 17,
              paddingTop: 17,
              justifyContent: 'right',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
              }}
            >
              {currencyFormat.format(data?.totalAmountByCheque) ?? '-'}
            </div>
          </div>
        );
      },
    },
    {
      id: 'noOfPayments',
      Header: () => {
        return (
          <div
            style={{
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              display: 'flex',
              alignItems: 'center',
              width: '10rem',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
              }}
            >
              No of Payments
            </div>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '10rem',
              marginLeft: '7.4%',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data?.noOfPayments ?? '-'}
            </div>
          </div>
        );
      },
    },
    {
      id: 'chashierName',
      Header: () => {
        return (
          <div
            style={{
              width: '40%',
              height: 30,
              borderBottomWidth: 2,
              borderBottomColor: '#292933',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'left',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontWeight: 500,
                fontSize: 12,
                color: '#9295a5',
              }}
            >
              Cashier Name
            </div>
          </div>
        );
      },
      accessor: (data) => {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '60%',
              justifyContent: 'left',
              marginLeft: '16%',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
                textTransform: 'capitalize',
              }}
            >
              {data?.cashierTeamMemberName ?? '-'}
            </div>
          </div>
        );
      },
    },
  ];
};
