module.exports = {
  apps: [
    {
      name: 'NuxtAppName',
      exec_mode: 'cluster',
      instances: '1', // Or a number of instances
      script: './node_modules/nuxt/dist/nuxt.js',
      args: 'start',
      env: {
        PORT: '4000',
      },
    },
  ],
}
