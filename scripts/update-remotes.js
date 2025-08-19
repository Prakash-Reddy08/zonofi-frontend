const fs = require('fs');
const path = require('path');
const remotes = require('./remotes.json');

const args = process.argv.slice(2);

const envArgs = args.find((x) => x.startsWith('--env'));
const env = envArgs.slice(envArgs.indexOf('--env=') + '--env='.length);

const devRemotesArg = args.find((x) => x.startsWith('--devRemotes'));

const devRemotes =
  devRemotesArg
    ?.slice(devRemotesArg?.indexOf('--devRemotes=') + '--devRemotes='.length)
    ?.split(',')
    ?.map((r) => r.trim()) || [];

const allRemotes = [
  'commerce-web-app',
  'comms-web-app',
  'super-admin-web-app',
  'support-web-app',
  'chat-simulator-app',
];

const staticRemotes = allRemotes.filter((r) => !devRemotes.includes(r));

const remotesMapPath = path.resolve(
  __dirname,
  '../apps/seller-web-app/remotes-map.json'
);

const getHostUrl = (CDN) => {
  return `https://${CDN}.cloudfront.net/remoteEntry.js`;
};

const getLocalhostUrl = (port) => {
  return `http://localhost:${port}/remoteEntry.js`;
};

const generateRemotesMapContent = () => {
  const remotesMap = {};

  // Add dev remotes
  for (const remote of devRemotes) {
    remotesMap[remote] = getLocalhostUrl(remotes['localhost'][remote]);
  }

  // Add static remotes
  for (const remote of staticRemotes) {
    remotesMap[remote] = getHostUrl(remotes[env][remote]);
  }

  // Pretty-print the object like a JSON file (2-space indentation)
  return `${JSON.stringify(remotesMap, null, 2)}\n`;
};

fs.writeFileSync(remotesMapPath, generateRemotesMapContent());
console.log(
  `Updated remotes-map.json with devRemotes: ${devRemotes.join(', ')}`
);
