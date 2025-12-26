module.exports = {
  endpoint:
    process.env.HASURA_ENDPOINT || 'https://hasura-qa.zotok.ai:8443/v1/graphql',
  output: './libs/seller/graph-ql-store/src/lib/graphql-generated',
  headers: {
    'x-hasura-admin-secret': process.env.HASURA_ADMIN_SECRET || '',
  },
};
