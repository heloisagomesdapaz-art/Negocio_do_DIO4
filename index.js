#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const QRCode = require("qrcode");

const rawArgs = process.argv.slice(2);
const DEFAULT_OUTPUT = "qrcode.png";

function printHelp() {
  console.log(`
Gerador de QR Codes para e-commerce

Uso:
  node index.js <url> [--output=arquivo.png] [--size=300] [--margin=4] [--color=#000000] [--background=#ffffff] [--product="Nome do Produto"]

Opções:
  <url>                      URL do produto ou da página de venda
  --output=<arquivo>         Nome do arquivo de saída (png ou svg). Padrão: qrcode.png
  --size=<pixels>            Largura e altura do QR Code. Padrão: 300
  --margin=<pixels>          Margem branca ao redor do QR Code. Padrão: 4
  --color=<hex>              Cor do QR Code. Padrão: #000000
  --background=<hex>         Cor de fundo. Padrão: #ffffff
  --product="Nome"          Nome do produto para facilitar organização do arquivo
  --terminal                 Exibe o QR Code em ASCII no terminal em vez de gravar em arquivo
  --help                     Exibe esta ajuda

Exemplos:
  node index.js https://loja.exemplo.com/produto/123 --output=produto-123.png --size=500 --color=#1a73e8
  node index.js https://loja.exemplo.com/produto/123 --terminal
`);
}

function parseArgs(args) {
  const parsed = {
    url: null,
    output: DEFAULT_OUTPUT,
    size: 300,
    margin: 4,
    color: "#000000",
    background: "#ffffff",
    product: null,
    terminal: false,
    help: false,
  };

  args.forEach((arg) => {
    if (arg === "--help" || arg === "-h") {
      parsed.help = true;
      return;
    }
    if (arg === "--terminal") {
      parsed.terminal = true;
      return;
    }
    if (arg.startsWith("--output=")) {
      parsed.output = arg.split("=")[1];
      return;
    }
    if (arg.startsWith("--size=")) {
      parsed.size = Number(arg.split("=")[1]) || parsed.size;
      return;
    }
    if (arg.startsWith("--margin=")) {
      parsed.margin = Number(arg.split("=")[1]) || parsed.margin;
      return;
    }
    if (arg.startsWith("--color=")) {
      parsed.color = arg.split("=")[1] || parsed.color;
      return;
    }
    if (arg.startsWith("--background=")) {
      parsed.background = arg.split("=")[1] || parsed.background;
      return;
    }
    if (arg.startsWith("--product=")) {
      parsed.product = arg.split("=")[1] || parsed.product;
      return;
    }
    if (!parsed.url) {
      parsed.url = arg;
      return;
    }
  });

  if (!parsed.output && parsed.product) {
    const safeName = parsed.product
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    parsed.output = safeName ? `${safeName}.png` : DEFAULT_OUTPUT;
  }

  return parsed;
}

async function generateQRCode(options) {
  const qrOptions = {
    errorCorrectionLevel: "H",
    type: "png",
    width: options.size,
    margin: options.margin,
    color: {
      dark: options.color,
      light: options.background,
    },
  };

  if (options.terminal) {
    const ascii = await QRCode.toString(options.url, { type: "terminal" });
    console.log(ascii);
    return;
  }

  const outputFile = path.resolve(
    process.cwd(),
    options.output || DEFAULT_OUTPUT,
  );
  const fileExtension = path.extname(outputFile).toLowerCase();

  if (fileExtension === ".svg") {
    const svg = await QRCode.toString(options.url, {
      type: "svg",
      errorCorrectionLevel: "H",
      margin: options.margin,
      color: {
        dark: options.color,
        light: options.background,
      },
    });
    fs.writeFileSync(outputFile, svg, "utf8");
  } else {
    await QRCode.toFile(outputFile, options.url, qrOptions);
  }

  console.log(`QR Code gerado com sucesso: ${outputFile}`);
  if (options.product) {
    console.log(`Produto: ${options.product}`);
  }
}

(async function main() {
  const options = parseArgs(rawArgs);

  if (options.help || !options.url) {
    printHelp();
    if (!options.help && !options.url) {
      process.exit(1);
    }
    return;
  }

  try {
    await generateQRCode(options);
  } catch (error) {
    console.error("Erro ao gerar QR Code:", error.message || error);
    process.exit(1);
  }
})();
/**/
