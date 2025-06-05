module.exports = {
  name: 'seller-web-app',
  remotes: [
    [
      'commerce-web-app',
      'https://d1zdrwk5cl2yz4.cloudfront.net/remoteEntry.js',
    ],
    ['comms-web-app', 'https://d2cw6sl2ssxnsz.cloudfront.net/remoteEntry.js'],
    [
      'super-admin-web-app',
      'https://dn7mvfq2zxejd.cloudfront.net/remoteEntry.js',
    ],
    ['support-web-app', 'https://d27auggpy3wbyi.cloudfront.net/remoteEntry.js'],
  ],
  shared: (libraryName, libraryConfig) => {
    return {
      ...libraryConfig,
      singleton: false,
      eager: true,
    };
  },
};

// default
// singleton: true
// eager: true
