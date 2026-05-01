// metro.config.js da raiz do monorepo
// Delega para a configuração do app flashcards-ti
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const workspaceRoot = __dirname;
const projectRoot = path.resolve(workspaceRoot, 'apps/flashcards-ti');

const config = getDefaultConfig(projectRoot);

// Deixa o Metro enxergar todo o monorepo
config.watchFolders = [workspaceRoot];

// Resolve node_modules: local primeiro, depois raiz do monorepo
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Alias virtuais — resolvidos para arquivos locais do app flashcards-ti
config.resolver.resolveRequest = (context, moduleName, platform) => {
  switch (moduleName) {
    case '@flashcards/theme':
      return { filePath: path.resolve(projectRoot, 'config/theme.js'), type: 'sourceFile' };
    case '@flashcards/app-config':
      return { filePath: path.resolve(projectRoot, 'config/app.js'), type: 'sourceFile' };
    case '@flashcards/data':
      return { filePath: path.resolve(projectRoot, 'data/index.js'), type: 'sourceFile' };
    default:
      if (moduleName.startsWith('@flashcards/core/')) {
        const sub = moduleName.replace('@flashcards/core/', '');
        return { filePath: path.resolve(workspaceRoot, 'packages/core', sub + '.js'), type: 'sourceFile' };
      }
      return context.resolveRequest(context, moduleName, platform);
  }
};

module.exports = config;
