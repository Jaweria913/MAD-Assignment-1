// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Windows fix for node:sea
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.startsWith('node:')) {
    return context.resolveRequest(context, moduleName.substring(5), platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
