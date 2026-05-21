# Gerador de QR Codes para E-commerce

Projeto Node.js CLI para gerar QR Codes personalizados no terminal, focado em links de produtos e páginas de vendas online.

## Recursos

- Geração de QR Code a partir de uma URL
- Suporte a `png` e `svg`
- Personalização de tamanho, cor e fundo
- Comando simples direto no terminal
- Nome de arquivo customizado com o parâmetro `--product`
- Exibição de QR Code em ASCII no terminal

## Instalação

No diretório do projeto:

```bash
npm install
```

## Uso

```bash
node index.js <url> [opções]
```

### Exemplos

```bash
node index.js https://loja.exemplo.com/produto/123 --output=produto-123.png --size=500 --color=#1a73e8 --background=#ffffff --product="Tênis de Corrida"
```

```bash
node index.js https://loja.exemplo.com/produto/123 --terminal
```

## Opções

- `--output=<arquivo>`: Nome do arquivo de saída (png ou svg). Padrão: `qrcode.png`
- `--size=<pixels>`: Tamanho do QR Code. Padrão: `300`
- `--margin=<pixels>`: Margem do QR Code. Padrão: `4`
- `--color=<hex>`: Cor dos pixels do QR Code. Padrão: `#000000`
- `--background=<hex>`: Cor de fundo. Padrão: `#ffffff`
- `--product="Nome"`: Nome do produto para organizar a saída
- `--terminal`: Exibe QR Code em ASCII no terminal
- `--help`: Exibe ajuda

## Observações

O projeto foi feito para ser usado sem interface gráfica, facilitando a geração rápida de QR Codes para uso em campanhas, catálogos ou descrições de produtos em e-commerces.
