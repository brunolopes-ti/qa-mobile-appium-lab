# QA Mobile Appium Lab

![Appium](https://img.shields.io/badge/Appium-Mobile%20Automation-purple)
![WebdriverIO](https://img.shields.io/badge/WebdriverIO-Test%20Automation-orange)
![Android](https://img.shields.io/badge/Android-Real%20Device-green)
![JavaScript](https://img.shields.io/badge/JavaScript-Test%20Automation-yellow)
![Page Object](https://img.shields.io/badge/Page%20Object-Test%20Design-blue)
![UiAutomator2](https://img.shields.io/badge/UiAutomator2-Android%20Driver-brightgreen)

Projeto prático de **automação de testes mobile Android** utilizando Appium, WebdriverIO e JavaScript.

O projeto demonstra a configuração e execução de testes automatizados em **dispositivo Android real**, utilizando o driver UiAutomator2, comandos mobile, ADB, Page Object e captura de evidências.

---

## Tecnologias utilizadas

- Appium;
- WebdriverIO;
- JavaScript;
- Node.js;
- Android;
- UiAutomator2;
- ADB;
- WebdriverIO Appium Service;
- Page Object;
- npm;
- Git;
- GitHub;
- Visual Studio Code.

---

## Objetivo do projeto

Criar uma suíte inicial de testes mobile para Android, contemplando:

- Configuração do ambiente Appium;
- Execução em dispositivo Android real;
- Automação de fluxos básicos;
- Validação de abertura de aplicativo Android;
- Validação de carregamento de tela;
- Execução de rolagem em interface mobile;
- Utilização do driver UiAutomator2;
- Integração entre Appium e WebdriverIO;
- Aplicação do padrão Page Object;
- Captura de screenshots;
- Organização de evidências;
- Documentação técnica no GitHub.

---

## Ambiente utilizado

- **Sistema operacional:** Windows;
- **Dispositivo:** Android real;
- **Driver Appium:** UiAutomator2;
- **Test runner:** WebdriverIO;
- **Linguagem:** JavaScript;
- **Runtime:** Node.js;
- **Gerenciador de pacotes:** npm;
- **Comunicação com dispositivo:** ADB.

---

## Estrutura do projeto

```text
qa-mobile-appium-lab/
├── apps/
├── config/
│   └── wdio.android.conf.js
├── docs/
│   └── evidencias/
│       ├── ct-01-configuracoes-aberta.png
│       ├── ct-02-conteudo-configuracoes.png
│       └── ct-03-rolagem-configuracoes.png
├── pages/
│   └── SettingsPage.js
├── tests/
│   └── android-settings.spec.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

# Cenários automatizados

## CT-01 — Abrir o aplicativo de Configurações do Android

**Objetivo:** validar que o aplicativo de Configurações é aberto corretamente no dispositivo Android real.

### Validação

O teste inicia o aplicativo de Configurações e verifica se o pacote correspondente permanece ativo no dispositivo.

### Evidência

```text
docs/evidencias/ct-01-configuracoes-aberta.png
```

![CT-01](docs/evidencias/ct-01-configuracoes-aberta.png)

---

## CT-02 — Validar carregamento da tela de Configurações

**Objetivo:** validar que a tela de Configurações foi carregada corretamente.

### Validação

O teste analisa a estrutura da interface carregada e verifica a presença de conteúdo visível na tela.

### Evidência

```text
docs/evidencias/ct-02-conteudo-configuracoes.png
```

![CT-02](docs/evidencias/ct-02-conteudo-configuracoes.png)

---

## CT-03 — Realizar rolagem na tela de Configurações

**Objetivo:** validar a interação com a interface mobile por meio de rolagem.

### Validação

O teste executa um comando mobile de scroll utilizando Appium e verifica se o aplicativo permanece aberto após a interação.

### Evidência

```text
docs/evidencias/ct-03-rolagem-configuracoes.png
```

![CT-03](docs/evidencias/ct-03-rolagem-configuracoes.png)

---

# Page Object

O projeto utiliza o padrão **Page Object** para separar as ações realizadas na tela da lógica dos testes automatizados.

Arquivo:

```text
pages/SettingsPage.js
```

## Responsabilidades

A Page Object concentra ações como:

- Abrir o aplicativo de Configurações;
- Obter o pacote atual do aplicativo;
- Obter informações da estrutura da tela;
- Realizar rolagem;
- Salvar screenshots como evidência.

Essa organização reduz duplicação, melhora a manutenção dos testes e permite reutilizar ações relacionadas à mesma tela.

---

# Configuração do ambiente

Antes da execução dos testes, é necessário possuir:

- Node.js;
- Java JDK;
- Android SDK;
- ADB;
- Appium;
- Driver UiAutomator2;
- WebdriverIO.

No dispositivo Android também é necessário ativar:

- Modo desenvolvedor;
- Depuração USB;
- Autorização de depuração para o computador utilizado nos testes.

---

## Verificar instalação do ADB

Para confirmar que o ADB está disponível:

```bash
adb version
```

---

## Verificar dispositivo conectado

Com o dispositivo conectado via USB:

```bash
adb devices
```

Exemplo de resultado:

```text
List of devices attached
<DEVICE_ID>     device
```

O status `device` indica que o aparelho foi reconhecido e está autorizado para comunicação via ADB.

---

# Instalação das dependências

Após clonar o repositório, instale as dependências:

```bash
npm install
```

Caso o driver UiAutomator2 ainda não esteja instalado:

```bash
npx appium driver install uiautomator2
```

Para consultar os drivers instalados:

```bash
npx appium driver list --installed
```

---

# Execução dos testes

O projeto está configurado para iniciar o Appium automaticamente por meio do **WebdriverIO Appium Service**.

Execute:

```bash
npm run mobile
```

Resultado esperado:

```text
3 passing
```

---

# Resultado da suíte

Exemplo da execução completa:

```text
Android Settings - Testes Mobile com Appium
  ✓ CT-01 - Deve abrir o aplicativo de Configurações do Android
  ✓ CT-02 - Deve validar que a tela de Configurações carregou conteúdo
  ✓ CT-03 - Deve realizar rolagem na tela de Configurações

3 passing
```

Resultado:

| **Indicador** | **Resultado** |
|---|---:|
| Cenários automatizados | 3 |
| Cenários aprovados | 3 |
| Cenários reprovados | 0 |
| Taxa de aprovação | 100% |
| Ambiente | Android real |

---

# Evidências

As evidências são armazenadas em:

```text
docs/evidencias/
```

Arquivos:

```text
ct-01-configuracoes-aberta.png
ct-02-conteudo-configuracoes.png
ct-03-rolagem-configuracoes.png
```

As screenshots permitem comprovar visualmente o estado da aplicação durante cada cenário automatizado.

---

# Fluxo da automação

O fluxo utilizado no projeto pode ser resumido como:

```text
Dispositivo Android real
        ↓
       ADB
        ↓
      Appium
        ↓
  UiAutomator2
        ↓
   WebdriverIO
        ↓
   JavaScript
        ↓
    Page Object
        ↓
      Testes
        ↓
   Evidências
```

---

# Boas práticas aplicadas

- Separação entre configuração, páginas e testes;
- Uso de Page Object;
- Centralização das ações da tela;
- Execução em dispositivo Android real;
- Uso do UiAutomator2 para automação Android;
- Comunicação com o dispositivo utilizando ADB;
- Integração com WebdriverIO;
- Inicialização do Appium por meio do WebdriverIO Appium Service;
- Organização dos cenários por identificação;
- Captura de screenshots como evidência;
- Armazenamento das evidências em pasta específica;
- Versionamento com Git e GitHub;
- Documentação técnica da configuração e execução.

---

# Competências demonstradas

Este projeto demonstra conhecimentos práticos em:

- Quality Assurance;
- Mobile Testing;
- Automação de testes mobile;
- Android Testing;
- Appium;
- WebdriverIO;
- JavaScript;
- Node.js;
- UiAutomator2;
- ADB;
- Dispositivo Android real;
- Page Object;
- Configuração de ambiente mobile;
- Automação de interações mobile;
- Scroll em interface Android;
- Validação de tela;
- Execução de testes via terminal;
- Evidências de execução;
- Git;
- GitHub;
- Documentação técnica.

---

# Status do projeto

**Concluído nesta etapa.**

O projeto atualmente demonstra:

- Ambiente Appium configurado;
- Android SDK e ADB;
- Driver UiAutomator2;
- Integração Appium + WebdriverIO;
- Execução em dispositivo Android real;
- Automação utilizando JavaScript;
- Page Object;
- 3 cenários automatizados;
- 3 testes executados com sucesso;
- Captura de evidências;
- Organização e documentação no GitHub.

---

# Próximas melhorias possíveis

- Automatizar um aplicativo Android dedicado para testes;
- Adicionar novos cenários funcionais;
- Trabalhar com identificação de elementos por `resource-id`;
- Explorar XPath e Accessibility ID quando necessário;
- Adicionar cenários positivos e negativos;
- Trabalhar entrada de dados em formulários;
- Expandir o uso de comandos mobile;
- Adicionar massa de dados externa;
- Implementar execução em pipeline de CI/CD;
- Avaliar execução futura em emulador Android;
- Expandir a cobertura mobile.

---

# Autor

**Bruno Ramos Lopes**

LinkedIn: [linkedin.com/in/brunolopes-ti](https://linkedin.com/in/brunolopes-ti)  
GitHub: [github.com/brunolopes-ti](https://github.com/brunolopes-ti)
