const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');

const webpackShowCssModulePlugin = {
  name: 'ShowCssModulePlugin',
  apply(compiler) {
    compiler.hooks.compilation.tap(this.name, (compilation) => {
      const keyword = 'btn-primary';
      const relatedModules = new Set();

      compilation.hooks.succeedModule.tap(this.name, (module) => {
        if (module.resource && module.resource.includes('/src/')) {
          try {
            const source = module._source?.source();
            if (source && source.includes(keyword)) {
              relatedModules.add(module.resource);
            }
          } catch (e) {
          }
        }
      });

      compilation.hooks.processAssets.tap(
        {
          name: this.name,
          stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE,
        },
        () => {
          console.log(`\n========== Modules containing "${keyword}" ==========\n`);
          console.log('Related modules:', Array.from(relatedModules));
          console.log('\n========== Complete Dependency Graph ==========\n');
          
          const moduleGraph = compilation.moduleGraph;
          const allModules = Array.from(compilation.modules);
          
          const srcModules = allModules.filter(module => 
            module.resource && 
            module.resource.includes('/src/') && 
            (!module.userRequest || !module.userRequest.includes('css-loader'))
          );

          const visited = new Set();
          
          const collectAllDependencies = (moduleResource, depth = 0) => {
            if (visited.has(moduleResource)) return;
            visited.add(moduleResource);
            
            const module = srcModules.find(m => m.resource === moduleResource);
            if (!module) return;
            
            const indent = '  '.repeat(depth);
            const isRelated = relatedModules.has(moduleResource);
            console.log(`${indent}${isRelated ? '★ ' : ''}${module.resource}`);
            
            const dependencies = Array.from(new Set(
              Array.from(moduleGraph.getOutgoingConnections(module))
                .map(conn => conn.module?.resource || 'Unknown')
                .filter(r => r !== 'Unknown' && r.includes('/src/') && r !== moduleResource)
            ));
            
            dependencies.forEach(dep => collectAllDependencies(dep, depth + 1));
          };
          
          const collectAllDependents = (moduleResource, depth = 0) => {
            const module = srcModules.find(m => m.resource === moduleResource);
            if (!module) return;
            
            const indent = '  '.repeat(depth);
            const isRelated = relatedModules.has(moduleResource);
            
            const dependents = Array.from(new Set(
              Array.from(moduleGraph.getIncomingConnections(module))
                .map(conn => conn.module?.resource || 'Unknown')
                .filter(r => r !== 'Unknown' && r.includes('/src/') && r !== moduleResource)
            ));
            
            dependents.forEach(dep => {
              if (!visited.has(dep)) {
                collectAllDependents(dep, depth + 1);
              }
              const isDepRelated = relatedModules.has(dep);
              console.log(`${indent}${isDepRelated ? '★ ' : ''}${dep}`);
              visited.add(dep);
            });
          };
          
          srcModules.forEach(module => {
            if (!visited.has(module.resource)) {
              visited.clear();
              console.log('\n--- Module Tree ---');
              collectAllDependencies(module.resource);
            }
          });
          
          console.log('\n--- 完整依赖关系 (从上到下) ---');
          visited.clear();
          const entryModule = srcModules.find(m => m.resource?.includes('index.js'));
          if (entryModule) {
            collectAllDependencies(entryModule.resource);
          }
          
          console.log('\n========================================\n');
        }
      );
    });
  },
}

module.exports = (env, argv) => {
  const isDevelopment = argv.mode !== 'production';
  
  return {
    mode: isDevelopment ? 'development' : 'production',
    entry: './src/index.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'bundle.js',
      clean: true,
      library: 'pnpm-tool',
      libraryTarget: 'umd',
      publicPath: 'http://localhost:3002/',
    },
    module: {
      rules: [
        {
          test: /\.css$/,
          use: [
            'style-loader',
            {
              loader: 'css-loader',
              options: {
                modules: true,
              },
            },
          ],
        },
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
      // webpackShowCssModulePlugin,
    ],
    devServer: {
      hot: true,
      port: 3002,
      open: false,
      historyApiFallback: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': '*',
        'Access-Control-Allow-Methods': '*',
      },
    },
  };
};
