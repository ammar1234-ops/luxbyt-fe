const path = require('path');

module.exports = {
  productionSourceMap: false,
  outputDir: 'dist-web',
  transpileDependencies: false,
  chainWebpack: (config) => {
    config.plugins.delete('preload');
    config.plugins.delete('prefetch');
    if (process.env.NODE_ENV !== 'production') {
      config.devtool('eval-cheap-module-source-map');
    }
  },
  configureWebpack: {
    cache: {
      type: 'filesystem',
      cacheDirectory: path.resolve(__dirname, 'node_modules/.cache/webpack'),
      buildDependencies: {
        config: [__filename, path.resolve(__dirname, 'babel.config.js')],
      },
    },
  },
  devServer: {
    client: { overlay: { warnings: false, errors: true } },
  },
};
