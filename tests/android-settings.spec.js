const assert = require('assert');
const fs = require('fs');

describe('Android Settings - Testes Mobile com Appium', () => {
  before(async () => {
    fs.mkdirSync('./docs/evidencias', { recursive: true });
  });

  beforeEach(async () => {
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
  });

  it('CT-01 - Deve abrir o aplicativo de Configurações do Android', async () => {
    const currentPackage = await driver.getCurrentPackage();

    await driver.saveScreenshot('./docs/evidencias/ct-01-configuracoes-aberta.png');

    assert.strictEqual(
      currentPackage,
      'com.android.settings',
      'O aplicativo de Configurações deveria estar aberto'
    );
  });

  it('CT-02 - Deve validar que a tela de Configurações carregou conteúdo', async () => {
    const pageSource = await driver.getPageSource();

    await driver.saveScreenshot('./docs/evidencias/ct-02-conteudo-configuracoes.png');

    assert.ok(
      pageSource.length > 1000,
      'A tela de Configurações deveria carregar elementos visíveis'
    );
  });

  it('CT-03 - Deve realizar rolagem na tela de Configurações', async () => {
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

    await driver.saveScreenshot('./docs/evidencias/ct-03-rolagem-configuracoes.png');

    const currentPackage = await driver.getCurrentPackage();

    assert.strictEqual(
      currentPackage,
      'com.android.settings',
      'O aplicativo de Configurações deveria continuar aberto após a rolagem'
    );
  });
});