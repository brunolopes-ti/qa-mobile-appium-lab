exports.config = {
  runner: 'local',

  specs: [
    '../tests/**/*.spec.js'
  ],

  maxInstances: 1,

  port: 4723,
  path: '/',

  services: [
    ['appium', {
      command: 'appium',
      args: {
        address: '127.0.0.1',
        port: 4723,
        relaxedSecurity: true
      },
      logPath: './logs'
    }]
  ],

  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Real Device',
    'appium:udid': 'RQCY6015ELP',
    'appium:appPackage': 'com.android.settings',
    'appium:appActivity': 'com.android.settings.Settings',
    'appium:noReset': true,
    'appium:newCommandTimeout': 120,
    'wdio:enforceWebDriverClassic': true
  }],

  logLevel: 'info',

  framework: 'mocha',

  reporters: ['spec'],

  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  }
};