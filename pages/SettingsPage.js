const path = require('path');

class SettingsPage {
  constructor() {
    this.evidenciasDir = path.resolve(__dirname, '../docs/evidencias');
  }

  async abrirConfiguracoes() {
    await driver.execute('mobile: shell', {
      command: 'am',
      args: ['force-stop', 'com.android.settings']
    });

    await driver.pause(1000);

    await driver.execute('mobile: shell', {
      command: 'am',
      args: ['start', '-a', 'android.settings.SETTINGS']
    });

    await driver.pause(2000);
  }

  async obterPacoteAtual() {
    return await driver.getCurrentPackage();
  }

  async obterConteudoTela() {
    return await driver.getPageSource();
  }

  async realizarRolagem() {
    const tamanhoTela = await driver.getWindowSize();

    await driver.execute('mobile: scrollGesture', {
      left: Math.floor(tamanhoTela.width * 0.1),
      top: Math.floor(tamanhoTela.height * 0.3),
      width: Math.floor(tamanhoTela.width * 0.8),
      height: Math.floor(tamanhoTela.height * 0.5),
      direction: 'down',
      percent: 0.75
    });

    await driver.pause(1000);
  }

  async salvarEvidencia(nomeArquivo) {
    await driver.saveScreenshot(
      path.join(this.evidenciasDir, nomeArquivo)
    );
  }
}

module.exports = new SettingsPage();