const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = (env, argv) => {
  const isDevelopment = argv.mode !== 'production';

  return {
    mode: isDevelopment ? 'development' : 'production',
    entry: './src/index.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'bundle.js',
      clean: true,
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
              plugins: isDevelopment ? [
                require.resolve('react-refresh/babel')
              ] : [],
            },
          },
        },
      ],
    },
    resolve: {
      extensions: ['.js', '.jsx'],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './public/index.html',
      }),
      ...(isDevelopment ? [new ReactRefreshWebpackPlugin()] : []),
      new ModuleFederationPlugin({
        name: 'login',
        filename: 'remoteEntry.js',
        exposes: {
          './LoginForm': './src/LoginForm.jsx',
        },
        shared: {
          react: {
            singleton: true,
            requiredVersion: '^19.2.4',
          },
          'react-dom': {
            singleton: true,
            requiredVersion: '^19.2.4',
          },
        },
      }),
    ],
    devServer: {
      hot: true,
      port: 3001,
      open: false,
      historyApiFallback: true,
    },
  };
}
