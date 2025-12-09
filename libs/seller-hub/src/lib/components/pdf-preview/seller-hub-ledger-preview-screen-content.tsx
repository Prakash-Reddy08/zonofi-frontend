import { Worker, Viewer, SpecialZoomLevel } from '@react-pdf-viewer/core';
import './pdf-preview.scss';
import { CommonButton } from '../button';

export const PdfPreviewScreenContent: React.FC<{
  pdfUrl: string;
}> = ({ pdfUrl }) => {
  return (
    <div className="pdf-preview-container">
      {pdfUrl && (
        <div className="pdf-preview">
          <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
            <Viewer
              fileUrl={pdfUrl}
              renderLoader={() => <div>Loading...</div>}
              defaultScale={SpecialZoomLevel.PageWidth}
              enableSmoothScroll={true}
              renderPage={(props) => (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                  }}
                >
                  <div
                    className="pdf-canvas-wrapper"
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      width: '100%',
                    }}
                  >
                    {/* Rendering only the canvas layer */}
                    {props.canvasLayer.children}
                  </div>
                </div>
              )}
            />
          </Worker>
        </div>
      )}
      <div className="pdf-preview-send-ledger-btn-container">
        <CommonButton
          text="Send Ledger"
          textStyle="pdf-preview-send-ledger-btn-text"
          buttonStyle="pdf-preview-send-ledger-btn"
          onPress={() => {}}
        />
      </div>
    </div>
  );
};
