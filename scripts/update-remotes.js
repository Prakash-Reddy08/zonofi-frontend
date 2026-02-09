const fs = require('fs');
const path = require('path');
const remotes = require('./remotes.json');
const allRemotes = [
  'commerce',
  'comms',
  'super_admin',
  'support',
  'turnover_schemes',
];

const args = process.argv.slice(2);

const envArgs = args.find((x) => x.startsWith('--env='));
const env = envArgs?.slice('--env='.length);

const devRemotesArg = args.find((x) => x.startsWith('--devRemotes='));

const devRemotes =
  devRemotesArg
    ?.slice('--devRemotes='.length)
    ?.split(',')
    ?.map((r) => r.trim()) || [];

const staticRemotes = allRemotes.filter((r) => !devRemotes.includes(r));

const remotesMapPath = path.resolve(
  __dirname,
  '../apps/seller-web-app/src/assets/mf-remotes.json'
);

const BUILD_ID = process.env.BUILD_ID || Date.now();

const getHostUrl = (CDN) => {
  return `https://${CDN}.cloudfront.net/remoteEntry.js?v=${BUILD_ID}`;
};

const getLocalhostUrl = (port) => {
  return `http://localhost:${port}/remoteEntry.js`;
};

const generateRemotesMapContent = () => {
  const remotesMap = {};

  // Dev (localhost) remotes — no cache busting
  for (const remote of devRemotes) {
    remotesMap[remote] =
      `${remote}@${getLocalhostUrl(remotes['localhost'][remote])}`;
  }

  // Static (CDN) remotes — cache busted
  for (const remote of staticRemotes) {
    remotesMap[remote] = `${remote}@${getHostUrl(remotes[env][remote])}`;
  }

  return `${JSON.stringify(remotesMap, null, 2)}\n`;
};

fs.writeFileSync(remotesMapPath, generateRemotesMapContent());

console.log(`Updated mf-remotes.json (env=${env}, version=${BUILD_ID})`);
