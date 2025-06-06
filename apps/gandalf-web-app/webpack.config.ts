const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = composePlugins(
  withNx(),
  withReact(),
  (config) => {
    console.log('Default Nx webpack config:', JSON.stringify(config, null, 2));
    
    // Enable better source mapping for libraries
    config.optimization = {
      ...config.optimization,
      splitChunks: {
        ...config.optimization?.splitChunks,
        cacheGroups: {
          ...config.optimization?.splitChunks?.cacheGroups,
          // Create separate chunks for different types of code
          nxLibs: {
            test: /[\\/]libs[\\/]/,
            name: 'nx-libs',
            chunks: 'all',
            priority: 10,
          },
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 5,
          },
        },
      },
    };
    
    // Add Bundle Analyzer Plugin with enhanced options
    config.plugins.push(
      new BundleAnalyzerPlugin({
        analyzerMode: 'static', // Generates a static HTML file
        reportFilename: 'bundle-report.html', // Output file name
        openAnalyzer: false, // Don't open automatically
        generateStatsFile: true, // Generate stats.json file
        statsFilename: 'bundle-stats.json', // Stats file name
        logLevel: 'info', // Log level
        // Show more detailed analysis
        defaultSizes: 'parsed', // Show parsed sizes
        excludeAssets: null, // Don't exclude any assets
      })
    );
    
    return config;
  }
);