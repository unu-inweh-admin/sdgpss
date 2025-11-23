// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: false,
  url_django: 'https://api.geo-apps.info/',
  // url_django: 'http://127.0.0.1:8000/',
  // url_django: 'http://46.101.93.149:8000/',
  // url_django: 'http://138.68.163.84:8000/',
  component: {
    capacity: 1,
    policy: 2,
    extra: 3,
    finance: 4,
    resilience: 5,
    gender: 6,
    transparency: 7,
    integrity: 7,
    status: 8
  },
  testmode: true
};
