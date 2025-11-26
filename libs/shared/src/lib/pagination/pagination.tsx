import React, { useContext, useState, useMemo, useEffect } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';
import PaginationDropDown from '../pagination-drop-down/pagination-drop-down';
import { Tooltip } from '../tool-tip/tool-tip';
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIos from '@mui/icons-material/ArrowBackIos';

export interface PaginationProps {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  pageNo: number;
  setPageNo?: (value: number) => void;
  lastPage: number;
  enable?: boolean;
  setPageSize?: (value: number) => void;
  pageSize?: number;
}

const perPage = [
  { id: '10', mainText: '10 / page' },
  { id: '15', mainText: '15 / page' },
  { id: '20', mainText: '20 / page' },
  { id: '25', mainText: '25 / page' },
  { id: '30', mainText: '30 / page' },
  { id: '35', mainText: '35 / page' },
  { id: '40', mainText: '40 / page' },
];

export const Pagination: React.FC<PaginationProps> = ({
  startRecord,
  endRecord,
  totalRecords,
  pageNo,
  setPageNo,
  lastPage,
  enable = false,
  setPageSize,
  pageSize,
}) => {
  const currentPerPage = useMemo(
    () => perPage.find((x) => x.id === pageSize?.toString()) ?? perPage[0],
    [pageSize]
  );
  const [value, setValue] = useState(currentPerPage);
  const onSelectPage = (id: string) => {
    const value = perPage.find((x) => x?.id === id);
    setPageSize && setPageSize(Number(id));
    value && setValue(value);
  };
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  useEffect(() => {
    setValue(currentPerPage);
  }, [currentPerPage]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        minWidth: 250,
        justifyContent: enable ? 'space-around' : undefined,
        borderRadius: enable ? 6 : undefined,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Tooltip title="Previous Page">
            <button
              onClick={() => setPageNo && setPageNo(pageNo - 1)}
              disabled={pageNo === 1}
              style={{
                background: 'none',
                border: 'none',
                cursor: pageNo === 1 ? 'not-allowed' : 'pointer',
                padding: 0,
                outline: 'none',
                display: 'flex',
                alignItems: 'center',
              }}
              aria-label="Previous Page"
            >
              <span
                style={{
                  color:
                    pageNo === 1
                      ? colors.gray.primary
                      : colors.eerieBlack.teritiary,
                  fontSize: 18,
                  userSelect: 'none',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ArrowBackIos fontSize="small" />
              </span>
            </button>
          </Tooltip>
          <Tooltip title="Next Page">
            <button
              onClick={() => setPageNo && setPageNo(pageNo + 1)}
              disabled={pageNo === lastPage}
              style={{
                background: 'none',
                border: 'none',
                cursor: pageNo === lastPage ? 'not-allowed' : 'pointer',
                padding: 0,
                outline: 'none',
                display: 'flex',
                alignItems: 'center',
              }}
              aria-label="Next Page"
            >
              <span
                style={{
                  color:
                    pageNo === lastPage
                      ? colors.gray.primary
                      : colors.eerieBlack.teritiary,
                  fontSize: 18,
                  userSelect: 'none',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ArrowForwardIos fontSize="small" />
              </span>
            </button>
          </Tooltip>
        </div>
        <div
          style={{
            justifyContent: 'center',
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 14,
            }}
            id="custom-header-pagination"
          >
            {totalRecords !== 0
              ? `${startRecord} - ${endRecord} of ${totalRecords}`
              : `0 - 0 of 0`}
          </span>
        </div>
      </div>
      {enable && (
        <div
          style={{
            justifyContent: 'center',
          }}
        >
          <PaginationDropDown
            optionList={perPage}
            onSelect={onSelectPage}
            initialValue={[value]}
            totalRecords={totalRecords}
          />
        </div>
      )}
    </div>
  );
};

export default Pagination;
