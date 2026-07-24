const assert = require('assert');
const fs = require('fs');
const path = require('path');
const SettingsPage = require('../pages/SettingsPage');

const evidenciasDir = path.resolve(__dirname, '../docs/evidencias');

describe('Android Settings - Testes Mobile com Appium', () => {
  before(async () => {
    fs.mkdirSync(evidenciasDir, { recursive: true });
  });

  beforeEach(async () => {
    await SettingsPage.abrirConfiguracoes();
  });

  it('CT-01 - Deve abrir o aplicativo de Configurações do Android', async () => {
    const currentPackage = await SettingsPage.obterPacoteAtual();

    await SettingsPage.salvarEvidencia('ct-01-configuracoes-aberta.png');

    assert.strictEqual(
      currentPackage,
      'com.android.settings',
      'O aplicativo de Configurações deveria estar aberto'
    );
  });

  it('CT-02 - Deve validar que a tela de Configurações carregou conteúdo', async () => {
    const pageSource = await SettingsPage.obterConteudoTela();

    await SettingsPage.salvarEvidencia('ct-02-conteudo-configuracoes.png');

    assert.ok(
      pageSource.length > 1000,
      'A tela de Configurações deveria carregar elementos visíveis'
    );
  });

  it('CT-03 - Deve realizar rolagem na tela de Configurações', async () => {
    await SettingsPage.realizarRolagem();

    await SettingsPage.salvarEvidencia('ct-03-rolagem-configuracoes.png');

    const currentPackage = await SettingsPage.obterPacoteAtual();

    assert.strictEqual(
      currentPackage,
      'com.android.settings',
      'O aplicativo de Configurações deveria continuar aberto após a rolagem'
    );
  });
});