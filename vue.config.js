const path = require('path');
const PrerendererWebpackPlugin = require('@prerenderer/webpack-plugin');

const shouldPrerender = process.env.ENABLE_PRERENDER === 'true';

const prerenderRoutes = [
  '/',
  '/cases',
  '/battles',
  '/crash',
  '/mines',
  '/roulette',
  '/plinko',
  '/blackjack',
  '/towers',
  '/slide',
  '/marketplace',
  '/rewards',
  '/affiliate',
  '/leaderboard',
  '/fair',
  '/fair/crash',
  '/fair/cases',
  '/fair/battles',
  '/fair/blackjack',
  '/fair/mines',
  '/fair/towers',
  '/fair/plinko',
  '/fair/roulette',
  '/faq',
  '/terms',
  '/privacy',
];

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
    plugins: [
      ...(process.env.NODE_ENV === 'production' && shouldPrerender
        ? [
            new PrerendererWebpackPlugin({
              routes: prerenderRoutes,
              renderer: '@prerenderer/renderer-puppeteer',
              rendererOptions: {
                inject: { prerender: true },
                renderAfterTime: 2500,
                maxConcurrentRoutes: 2,
                timeout: 30000,
              },
            }),
          ]
        : []),
    ],
  },
  devServer: {
    client: { overlay: { warnings: false, errors: true } },
  },
};
