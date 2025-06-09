class HtmlReplacementPlugin {
  constructor(options) {
    this.options = options;
  }

  apply(compiler) {
    compiler.hooks.compilation.tap('HtmlReplacementPlugin', (compilation) => {
      compilation.hooks.processAssets.tap(
        {
          name: 'HtmlReplacementPlugin',
          stage: compilation.PROCESS_ASSETS_STAGE_OPTIMIZE,
        },
        (assets) => {
          Object.keys(assets).forEach((assetName) => {
            if (assetName.endsWith('.html')) {
              const asset = assets[assetName];
              let content = asset.source();
              
              // Replace GTM container ID placeholder
              content = content.replace(
                /%%GTM_CONTAINER_ID%%/g,
                this.options.gtmContainerId
              );
              
              assets[assetName] = {
                source: () => content,
                size: () => content.length,
              };
            }
          });
        }
      );
    });
  }
}

module.exports = HtmlReplacementPlugin; 