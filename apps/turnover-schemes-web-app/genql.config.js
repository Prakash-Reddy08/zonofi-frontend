module.exports = {
  endpoint:
    process.env.PROXY_ENDPOINT ||
    'https://api-qa.zotok.ai/proxy/api/graphql/indexes',
  output: './libs/seller/graph-ql-store/src/lib/graphql-generated',
  // headers: {
  //   'x-hasura-admin-secret': process.env.HASURA_ADMIN_SECRET || '',
  // },
};
