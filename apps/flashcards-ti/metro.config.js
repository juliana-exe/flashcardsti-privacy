// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-ti/metro.config.js
//
//  Configura o Metro Bundler para o monorepo:
//    1. Observa as pastas packages/ e apps/ além de node_modules
//    2. Resolve os módulos de node_modules tanto locais quanto da raiz
//    3. Mapeia os alias virtuais @flashcards/theme, @flashcards/app-config
//       e @flashcards/data para os arquivos locais deste app
// ─────────────────────────────────────────────────────────────────────────────

const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot  = __dirname;                          // apps/flashcards-ti
const workspaceRoot = path.resolve(projectRoot, '../..'); // raiz do monorepo

const config = getDefaultConfig(projectRoot);

// 1. Deixa o Metro enxergar todo o monorepo
config.watchFolders = [workspaceRoot];

// 2. Resolve node_modules: local primeiro, depois raiz do monorepo
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// 3. Alias virtuais — resolvidos para arquivos locais deste app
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
