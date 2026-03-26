# pi-ctx

Ferramentas de contexto enxuto para o Pi.

`pi-ctx` é um pacote para Pi inspirado no [lean-ctx](https://github.com/yvgude/lean-ctx). O objetivo é trazer leitura inteligente de arquivos e interação de shell com economia de contexto para o ecossistema de extensões do Pi, sem portar diretamente o servidor MCP original.

## Visão

O Pi já tem um modelo forte de extensões, sistema de tools e fluxo de pacotes. O `pi-ctx` foca em adicionar uma camada que ainda faz falta: **inteligência de contexto**.

O primeiro marco é um MVP com quatro tools:

- `smart_read`
- `smart_shell`
- `delta_read`
- `context_fill`

## Por que este projeto existe

Sessões grandes de coding desperdiçam muito contexto com:

- leitura completa de arquivos quando só as assinaturas seriam suficientes
- saída de shell barulhenta
- releituras repetidas de arquivos grandes
- seleção de contexto sem estrutura ao trabalhar com muitos arquivos

O `pi-ctx` quer reduzir esse desperdício de forma nativa ao Pi.

## Direção arquitetural

Este projeto **não** será uma porta direta do MCP do lean-ctx.

Em vez disso, ele segue o modelo de pacote do Pi:

- extensões TypeScript
- `pi.registerTool()` para tools chamáveis pelo modelo
- instalação local via `pi install /path/to/package`
- futura distribuição por git/npm como pacote reutilizável do Pi

## Tools planejadas

### 1. `smart_read`
Leitura adaptativa de arquivos com vários modos:

- `auto`
- `full`
- `map`
- `signatures`
- `diff`
- `aggressive`
- `entropy`

### 2. `smart_shell`
Um wrapper de shell que comprime saída ruidosa e preserva os sinais mais úteis.

### 3. `delta_read`
Uma tool focada em releitura que retorna apenas o que mudou desde o último snapshot.

### 4. `context_fill`
Um seletor de contexto guiado por orçamento, que decide quais arquivos ler e como lê-los.

## Estado atual

Scaffold inicial.

O que já existe:
- skeleton do pacote Pi
- primeiro scaffold da extensão `smart_read`
- notas iniciais de design do `smart_read`

## Estrutura do repositório

```text
pi-ctx/
├── docs/
│   └── smart-read.md
├── extensions/
│   └── smart-read/
│       ├── package.json
│       └── src/
│           └── index.ts
└── package.json
```

## Abordagem de desenvolvimento

Vamos evoluir este projeto incrementalmente:

1. construir `smart_read` primeiro
2. validar ergonomia dentro do Pi
3. adicionar snapshots e diff
4. adicionar compressão de shell
5. adicionar orquestração por orçamento de contexto
6. só depois reavaliar override de tools built-in, se realmente fizer sentido

## Estratégia de branches

Fluxo recomendado:

- `main` → histórico estável
- `feat/smart-read-v1`
- `feat/smart-shell-v1`
- `feat/delta-read-v1`
- `feat/context-fill-v1`
- `docs/*` para documentação
- `spike/*` para experimentos e protótipos

## Inspirações

- [lean-ctx](https://github.com/yvgude/lean-ctx)
- [pi-mono](https://github.com/badlogic/pi-mono)
- [agent-pi](https://github.com/ruizrica/agent-pi)

## Licença

A definir.
