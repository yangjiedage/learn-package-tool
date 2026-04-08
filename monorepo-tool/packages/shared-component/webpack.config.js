const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  const config = {
    mode: isProduction ? 'production' : 'development',
    entry: isProduction ? './src/index.js' : './src/dev.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProduction ? 'index.js' : 'bundle.js',
      clean: true,
      ...(isProduction && {
        library: 'SharedComponent',
        libraryTarget: 'umd',
        globalObject: 'this',
      }),
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: [
                ['@babel/preset-env', { targets: 'defaults' }],
                ['@babel/preset-react', { runtime: 'automatic' }],
              ],
              plugins: [
                !isProduction && require.resolve('react-refresh/babel'),
              ].filter(Boolean),
            },
          },
        },
      ],
    },
    resolve: {
      extensions: ['.js', '.jsx'],
    },
    plugins: [
      !isProduction && new HtmlWebpackPlugin({
        template: './public/index.html',
      }),
      !isProduction && new ReactRefreshWebpackPlugin(),
    ].filter(Boolean),
  };

  if (isProduction) {
    // 生产构建时，排除掉 peerDependencies，不把 react 和 react-dom 打包进组件库
    config.externals = [
      'react',
      'react-dom',
      /^react\//
    ];
  } else {
    // 开发预览时，启用开发服务器
    config.devServer = {
      hot: true,
      port: 3000,
      open: false,
      historyApiFallback: true,
    };
  }

  return config;
};
