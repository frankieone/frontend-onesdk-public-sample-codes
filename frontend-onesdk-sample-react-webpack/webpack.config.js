// Plain webpack 5 build for this sample. It replaces react-scripts (Create React App), which is no longer
// maintained and pins vulnerable build-time packages. It keeps the behaviour the sample relies on:
// `npm start` serves on http://localhost:3000, `npm run build` writes ./build, and REACT_APP_* variables
// from the shell or from .env files reach the app as process.env.REACT_APP_*.
const fs = require('fs');
const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

// Same files, in the same order of precedence, as Create React App. Values already set in the shell win,
// because process.loadEnvFile never overwrites a variable that is already set.
function loadEnvFiles(mode) {
  [`.env.${mode}.local`, '.env.local', `.env.${mode}`, '.env'].forEach((file) => {
    const full = path.resolve(__dirname, file);
    if (fs.existsSync(full)) process.loadEnvFile(full);
  });
}

module.exports = (_env, argv) => {
  const mode = argv.mode === 'production' ? 'production' : 'development';
  loadEnvFiles(mode);
  const publicUrl = (process.env.PUBLIC_URL || '').replace(/\/$/, '');

  // Only REACT_APP_* (plus NODE_ENV and PUBLIC_URL) are exposed to the browser bundle, as in Create React
  // App; nothing else from the build machine's environment is embedded.
  const clientEnv = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => key.startsWith('REACT_APP_')),
  );
  clientEnv.NODE_ENV = mode;
  clientEnv.PUBLIC_URL = publicUrl;

  return {
    mode,
    entry: './src/index.js',
    output: {
      path: path.resolve(__dirname, 'build'),
      filename: mode === 'production' ? 'static/js/[name].[contenthash:8].js' : 'static/js/bundle.js',
      assetModuleFilename: 'static/media/[name].[hash:8][ext]',
      publicPath: `${publicUrl}/`,
      clean: true,
    },
    devtool: mode === 'production' ? false : 'cheap-module-source-map',
    module: {
      rules: [
        {
          test: /\.jsx?$/,
          include: path.resolve(__dirname, 'src'),
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-env', ['@babel/preset-react', { runtime: 'automatic' }]],
            },
          },
        },
        {
          // @frankieone/one-sdk's ESM build uses extensionless relative imports (for example './window'
          // and '..'), which webpack 5 rejects under strict ESM resolution. Relaxing fully-specified
          // resolution for JavaScript is the documented consumer-side workaround.
          test: /\.m?js$/,
          resolve: { fullySpecified: false },
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
        {
          // Images and fonts, including those the SDK imports, are emitted as files and imported as URLs.
          test: /\.(svg|png|jpe?g|gif|webp|ico|woff2?|ttf|eot)$/,
          type: 'asset/resource',
        },
      ],
    },
    resolve: {
      extensions: ['.js', '.jsx'],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './public/index.html',
        templateParameters: { PUBLIC_URL: publicUrl },
      }),
      new CopyWebpackPlugin({
        patterns: [{ from: 'public', globOptions: { ignore: ['**/index.html'] } }],
      }),
      new webpack.DefinePlugin({ 'process.env': JSON.stringify(clientEnv) }),
    ],
    devServer: {
      port: 3000,
      historyApiFallback: true,
      hot: true,
      open: true,
      static: false,
    },
    performance: { hints: false },
  };
};
