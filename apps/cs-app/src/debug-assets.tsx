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
  };

  const testSVGLoading = () => {
    console.log('Testing SVG loading...');

    // Test some common SVG paths from simulator
    const svgPaths = [
      '/assets/svgs/add-blue-icon',
      '/assets/svgs/back-blue-icon',
      '/assets/svgs/send-green-icon',
    ];

    svgPaths.forEach((path) => {
      fetch(`${path}.svg`)
        .then((response) => {
          console.log(
            `SVG ${path}: ${response.ok ? 'LOADED' : 'FAILED'} (${
              response.status
            })`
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

  React.useEffect(() => {
    // Run tests after component mounts
    setTimeout(() => {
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
      }}
    >
      <div>Debug: Check console for asset loading results</div>
      <button
        onClick={testFontLoading}
        style={{ marginRight: '5px', fontSize: '10px' }}
      >
        Test Fonts
      </button>
      <button onClick={testSVGLoading} style={{ fontSize: '10px' }}>
        Test SVGs
      </button>
    </div>
  );
};
