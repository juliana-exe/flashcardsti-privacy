// ─────────────────────────────────────────────────────────────────────────────
//  apps/flashcards-saude/metro.config.js
// ─────────────────────────────────────────────────────────────────────────────

const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot  = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [workspaceRoot];

config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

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
