import React, { useContext, useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import { TexWithTruncate } from '../text-with-truncate/text-with-truncate';
import { ThemeContext } from '../contexts/ThemeContext';
import { SHARED_SVGS } from '../assets';
import './excel-preview.scss';

enum DocumentMimeTypes {
  PDF = 'application/pdf',
  JPEG = 'image/jpeg',
  PNG = 'image/png',
  XLS = 'application/vnd.ms-excel',
  XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  CSV = 'text/csv',
  TXT = 'text/plain',
}

interface FileData {
  uri: string;
  type: string;
  data?: any;
}

export interface ExcelPreviewProps {
  fileData: FileData;
  containerStyle?: React.CSSProperties;
}

// A simple hook to get window dimensions in a web-friendly way
const useWindowDimensions = () => {
  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowDimensions;
};

export const ExcelPreview: React.FC<ExcelPreviewProps> = ({
  fileData,
  containerStyle,
}) => {
  const [excelData, setExcelData] = useState<any[]>([]);
  const [extended, setExtended] = useState(false);
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  // Process the file if it is one of the supported Excel types
  useEffect(() => {
    if (
      fileData?.type === DocumentMimeTypes.XLSX ||
      fileData?.type === DocumentMimeTypes.CSV ||
      fileData?.type === DocumentMimeTypes.TXT ||
      fileData?.type === DocumentMimeTypes.XLS
    ) {
      const base64Data = fileData?.data;
      const workbook = XLSX.read(base64Data, { type: 'base64' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      setExcelData(jsonData);
    }
  }, [fileData]);

  const renderPreview = () => {
    let filteredExcelData: string[][] = [];
    excelData.forEach((data) => {
      let count = 0;
      let rowData: string[] = [];
      data?.forEach?.((x: string, index: number) => {
        if (index === count) {
          rowData = [...rowData, x];
          count += 1;
        } else {
          const acc = Array(index - count).fill(' ');
          rowData = [...rowData, ...acc, x];
          count = index;
        }
      });
      filteredExcelData = [...filteredExcelData, rowData];
    });
    const maxCells = Math.max(...filteredExcelData.map((row) => row.length));
    const padRow = (row: string[], maxCells: number) => {
      const paddedRow = [...row];
      while (paddedRow.length < maxCells) {
        paddedRow.push('');
      }
      return paddedRow;
    };
    const headerIndex = filteredExcelData[0]?.length > 1 ? 0 : 1;
    const paddedHeader = padRow(filteredExcelData[0], maxCells);

    return (
      <div
        className="excel-preview-container"
        style={{ marginLeft: extended ? 48 : 0 }}
      >
        <div className="excel-preview-table-wrapper">
          <table className="excel-preview-table">
            <thead>
              <tr>
                {paddedHeader.map((header, index) => (
                  <th key={index} className="excel-preview-table-header">
                    <TexWithTruncate
                      title={header}
                      truncateValue={extended ? 40 : 30}
                      fontFamily={theme.fontConfig.semiBold.fontFamily}
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredExcelData.slice(1).map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {padRow(row, maxCells).map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={`excel-preview-table-cell ${
                        headerIndex === rowIndex + 1
                          ? 'excel-preview-table-cell--header'
                          : ''
                      }`}
                      style={{
                        fontFamily:
                          headerIndex === rowIndex + 1
                            ? theme.fontConfig.semiBold.fontFamily
                            : theme.fontConfig.regular.fontFamily,
                      }}
                    >
                      <TexWithTruncate
                        title={cell ? cell : ' '}
                        fontFamily={
                          headerIndex === rowIndex + 1
                            ? theme.fontConfig.semiBold.fontFamily
                            : theme.fontConfig.regular.fontFamily
                        }
                        truncateValue={extended ? 40 : 25}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPdfPreview = () => {
    return (
      <div
        className="excel-preview-pdf"
        style={{ marginLeft: extended ? 48 : 0 }}
      >
        <iframe
          src={fileData?.uri}
          width="100%"
          height="100%"
          title="PDF Preview"
          style={{ border: 0 }}
        ></iframe>
      </div>
    );
  };

  return (
    <div
      className="excel-preview-container1"
      style={{
        backgroundColor: theme.drawer.background,
        paddingLeft: 3,
        paddingTop: 10,
        width: extended ? '100%' : '35%',
        transition: 'width 120ms ease',
        ...containerStyle,
      }}
    >
      <div
        className="excel-preview-toggle"
        style={{
          left: extended ? 0 : -40,
          top: windowHeight / 2 - 179, // 358/2 = 179
          transform: extended ? 'scaleX(-1)' : 'none',
        }}
        onClick={() => setExtended(!extended)}
      >
        {/* <SHARED_SVGS.
          text={extended ? ' ' : 'EXTENDED PREV'}
          extended={true}
        /> */}
      </div>
      {extended && (
        <div
          className="excel-preview-shortend-text"
          onClick={() => setExtended(!extended)}
          style={{ top: windowHeight / 2 - 107 }} // 214/2 = 107
        >
          SHORTEND PREV
        </div>
      )}
      {fileData?.type === DocumentMimeTypes.PDF
        ? renderPdfPreview()
        : renderPreview()}
    </div>
  );
};

export default ExcelPreview;
