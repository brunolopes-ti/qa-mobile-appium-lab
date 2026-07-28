# QA Mobile Appium Lab

Projeto prático de testes mobile Android utilizando Appium, WebdriverIO e JavaScript.

O objetivo é demonstrar conhecimentos em testes mobile, automação Android, execução em dispositivo real, validação de tela, captura de evidências, organização com Page Object e documentação técnica.

---

## Tecnologias utilizadas

- Appium
- WebdriverIO
- JavaScript
- Node.js
- Android
- UiAutomator2
- ADB
- Git
- GitHub
- VS Code

---

## Objetivo do projeto

Criar uma suíte inicial de testes mobile para Android, contemplando:

- Configuração de ambiente Appium;
- Execução em dispositivo Android real;
- Automação de fluxos básicos;
- Validação de abertura de aplicativo Android;
- Validação de carregamento de tela;
- Execução de rolagem em tela mobile;
- Aplicação do padrão Page Object;
- Captura de evidências;
- Documentação técnica no GitHub.

---

## Ambiente utilizado

- Sistema operacional: Windows
- Dispositivo: Android real
- Driver Appium: UiAutomator2
- Execução: WebdriverIO
- Linguagem: JavaScript
- Gerenciador de pacotes: npm

---

## Estrutura do projeto

```text
qa-mobile-appium-lab/
│
├── apps/
│
├── config/
│   └── wdio.android.conf.js
│
├── docs/
│   └── evidencias/
│       ├── ct-01-configuracoes-aberta.png
│       ├── ct-02-conteudo-configuracoes.png
│       └── ct-03-rolagem-configuracoes.png
│
├── pages/
│   └── SettingsPage.js
│
├── tests/
│   └── android-settings.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## Cenários automatizados

### CT-01 — Abrir o aplicativo de Configurações do Android

Valida se o aplicativo de Configurações foi aberto corretamente no dispositivo Android real.

Evidência gerada:

- `ct-01-configuracoes-aberta.png`

---

### CT-02 — Validar carregamento da tela de Configurações

Valida se a tela de Configurações carregou conteúdo visível por meio da análise da estrutura da tela.

Evidência gerada:

- `ct-02-conteudo-configuracoes.png`

---

### CT-03 — Realizar rolagem na tela de Configurações

Executa uma rolagem na tela de Configurações utilizando comando mobile do Appium e valida se o aplicativo permanece aberto após a ação.

Evidência gerada:

- `ct-03-rolagem-configuracoes.png`

---

## Page Object

O projeto utiliza o padrão Page Object para separar as ações da tela dos testes automatizados.

Arquivo:

- `pages/SettingsPage.js`

Responsabilidades da Page Object:

- Abrir o aplicativo de Configurações;
- Obter o pacote atual do aplicativo;
- Obter o conteúdo da tela;
- Realizar rolagem;
- Salvar screenshots como evidência.

Essa estrutura melhora a organização, manutenção e reutilização do código dos testes.

---

## Configuração do ambiente

Antes da execução, é necessário ter instalado e configurado:

- Node.js
- Java JDK
- Android SDK
- ADB
- Appium
- Driver UiAutomator2
- WebdriverIO

Também é necessário ativar no dispositivo Android:

- Modo desenvolvedor;
- Depuração USB;
- Permissão de depuração para o computador.

---

## Instalação das dependências

Após clonar o repositório, instalar as dependências do projeto:

```bash
npm install
```

Caso necessário, instalar o driver UiAutomator2 do Appium:

```bash
npx appium driver install uiautomator2
```

---

## Verificar dispositivo conectado

Com o celular conectado via USB, executar:

```bash
adb devices
```

Resultado esperado:

```text
List of devices attached
RQCY6015ELP     device
```

---

## Execução dos testes

O projeto está configurado para iniciar o Appium automaticamente por meio do WebdriverIO Appium Service.

Para executar os testes mobile:

```bash
npm run mobile
```

Resultado esperado:

```text
3 passing
```

---

## Evidências

As evidências da execução dos testes são salvas automaticamente na pasta:

```text
docs/evidencias/
```

Arquivos gerados:

```text
ct-01-configuracoes-aberta.png
ct-02-conteudo-configuracoes.png
ct-03-rolagem-configuracoes.png
```

### CT-01 — Configurações aberta

![CT-01](docs/evidencias/ct-01-configuracoes-aberta.png)

### CT-02 — Conteúdo da tela de Configurações

![CT-02](docs/evidencias/ct-02-conteudo-configuracoes.png)

### CT-03 — Rolagem na tela de Configurações

![CT-03](docs/evidencias/ct-03-rolagem-configuracoes.png)

---

## Exemplo de resultado da execução

```text
Android Settings - Testes Mobile com Appium
  ✓ CT-01 - Deve abrir o aplicativo de Configurações do Android
  ✓ CT-02 - Deve validar que a tela de Configurações carregou conteúdo
  ✓ CT-03 - Deve realizar rolagem na tela de Configurações

3 passing
```

---

## Aprendizados demonstrados

Este projeto demonstra conhecimentos práticos em:

- Configuração de ambiente mobile;
- Uso de Appium para automação Android;
- Uso do driver UiAutomator2;
- Execução de testes em dispositivo Android real;
- Integração com WebdriverIO;
- Uso do WebdriverIO Appium Service;
- Escrita de testes automatizados em JavaScript;
- Aplicação do padrão Page Object;
- Uso de ADB;
- Captura de screenshots como evidência;
- Organização de projeto de automação mobile;
- Documentação técnica;
- Versionamento com Git e GitHub.

---

## Status

Projeto finalizado como laboratório prático de automação mobile Android com Appium, WebdriverIO e JavaScript.

Próximas evoluções possíveis:

- Adicionar novos cenários mobile;
- Testar aplicativo Android de exemplo;
- Ampliar a cobertura de testes;
- Melhorar a organização das evidências;
- Evoluir documentação técnica.
