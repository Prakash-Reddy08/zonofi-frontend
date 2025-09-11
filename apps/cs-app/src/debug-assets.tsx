import React from 'react';

// Debug component to test asset loading
export const DebugAssets: React.FC = () => {
  const testFontLoading = () => {
    console.log('Testing font loading...');

    // Test SF Pro Display fonts
    const fonts = [
      'SF-Pro-Display-Regular',
      'SF-Pro-Display-Medium',
      'SF-Pro-Display-Semibold',
      'SF-Pro-Display-Bold',
    ];

    fonts.forEach((fontFamily) => {
      const testElement = document.createElement('div');
      testElement.style.fontFamily = fontFamily;
      testElement.style.position = 'absolute';
      testElement.style.visibility = 'hidden';
      testElement.style.fontSize = '16px';
      testElement.innerText = 'Test';
      document.body.appendChild(testElement);

      const computedStyle = window.getComputedStyle(testElement);
      const actualFont = computedStyle.fontFamily;

      console.log(
        `Font ${fontFamily}: ${
          actualFont.includes(fontFamily) ? 'LOADED' : 'FAILED'
        }`
      );
      console.log(`Computed font family: ${actualFont}`);

      document.body.removeChild(testElement);
    });

    // Also test font files directly
    console.log('Testing direct font file access...');
    const fontUrls = [
      '/assets/fonts/SF-Pro-Display-Regular-7dc04ac1.otf',
      '/assets/fonts/SF-Pro-Display-Medium-05865eda.otf',
    ];

    fontUrls.forEach((url) => {
      fetch(url)
        .then((response) => {
          console.log(
            `Font ${url}: ${response.ok ? 'ACCESSIBLE' : 'FAILED'} (${
              response.status
            })`
          );
          console.log(`Content-Type: ${response.headers.get('content-type')}`);
          console.log(
            `CORS headers: ${response.headers.get(
              'access-control-allow-origin'
            )}`
          );
        })
        .catch((error) => {
          console.error(`Font ${url}: ERROR`, error);
        });
    });
  };

  const testSVGLoading = () => {
    console.log('Testing SVG loading...');

    // Test actual SVG paths that should exist
    const svgPaths = [
      '/assets/svgs/add-blue-icon-a82b00b4.svg',
      '/assets/svgs/back-blue-icon-caed93a9.svg',
      '/assets/svgs/send-green-icon-1901d729.svg',
    ];

    svgPaths.forEach((path) => {
      fetch(path)
        .then((response) => {
          console.log(
            `SVG ${path}: ${response.ok ? 'LOADED' : 'FAILED'} (${
              response.status
            })`
          );
          console.log(`Content-Type: ${response.headers.get('content-type')}`);
          console.log(
            `CORS headers: ${response.headers.get(
              'access-control-allow-origin'
            )}`
          );
          return response.text();
        })
        .then((text) => {
          console.log(`SVG content preview: ${text.substring(0, 100)}...`);
        })
        .catch((error) => {
          console.error(`SVG ${path}: ERROR`, error);
        });
    });
  };

  const testGeneralInfo = () => {
    console.log('=== ASSET DEBUG INFO ===');
    console.log(`Current URL: ${window.location.href}`);
    console.log(`Base URL: ${window.location.origin}`);
    console.log(`User Agent: ${navigator.userAgent}`);

    // Test basic asset access
    fetch('/assets/style-c7fe7c69.css')
      .then((response) => {
        console.log(
          `CSS file: ${response.ok ? 'ACCESSIBLE' : 'FAILED'} (${
            response.status
          })`
        );
      })
      .catch((error) => {
        console.error('CSS file: ERROR', error);
      });
  };

  React.useEffect(() => {
    // Run tests after component mounts
    setTimeout(() => {
      testGeneralInfo();
      testFontLoading();
      testSVGLoading();
    }, 1000);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 10,
        right: 10,
        background: 'rgba(0,0,0,0.8)',
        color: 'white',
        padding: '10px',
        fontSize: '12px',
        zIndex: 9999,
        borderRadius: '4px',
        maxWidth: '300px',
      }}
    >
      <div>🔍 Asset Debug - Check Console</div>
      <button
        onClick={testFontLoading}
        style={{ marginRight: '5px', fontSize: '10px' }}
      >
        Test Fonts
      </button>
      <button
        onClick={testSVGLoading}
        style={{ marginRight: '5px', fontSize: '10px' }}
      >
        Test SVGs
      </button>
      <button onClick={testGeneralInfo} style={{ fontSize: '10px' }}>
        General Info
      </button>
    </div>
  );
};
