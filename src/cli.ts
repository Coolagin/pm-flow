#!/usr/bin/env node
import { cp, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { select } from "@inquirer/prompts";

type CliOptions = {
  target: string;
  force: boolean;
};

const SOURCE_ITEMS = [".cursor", "docs", "AGENTS.md"];
const ANSI = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  magenta: "\x1b[35m",
  dim: "\x1b[2m",
  green: "\x1b[32m"
};

const HELP_TEXT = `
create-pm-flow

Usage:
  create-pm-flow [target-dir] [--force]
  npm create pm-flow@latest -- [target-dir] [--force]

Options:
  --force   overwrite files if they already exist
  -h, --help  show this help
`.trim();

async function exists(targetPath: string): Promise<boolean> {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}

function parseArgs(argv: string[]): CliOptions {
  const args = argv.slice(2);
  if (args.includes("-h") || args.includes("--help")) {
    console.log(HELP_TEXT);
    process.exit(0);
  }

  let target = ".";
  let force = false;

  for (const arg of args) {
    if (arg === "--force") {
      force = true;
      continue;
    }

    if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    }

    target = arg;
  }

  return { target, force };
}

async function copyItem(templateRoot: string, destinationRoot: string, item: string, force: boolean): Promise<void> {
  const from = path.join(templateRoot, item);
  const to = path.join(destinationRoot, item);

  if (!force && (await exists(to))) {
    console.log(`${ANSI.dim}Skip "${item}" (already exists). Use --force to overwrite.${ANSI.reset}`);
    return;
  }

  await cp(from, to, {
    recursive: true,
    force,
    errorOnExist: !force
  });
}

async function ensureReadmeHint(targetDir: string): Promise<void> {
  const notePath = path.join(targetDir, "PM_FLOW.md");
  if (await exists(notePath)) {
    return;
  }

  const note = [
    "# PM Flow",
    "",
    "Installed via `create-pm-flow`.",
    "",
    "Start in Cursor chat:",
    "- `/pm-onboard`",
    "- `/pm-start`",
    "- `/pm-concept`",
    "- `/pm-roadmap`",
    "- `/pm-tasks phase-1`",
    "- `/pm-status`"
  ].join("\n");

  await writeFile(notePath, note, "utf8");
}

function showWelcomeBanner(): void {
  const title = `${ANSI.bold}${ANSI.yellow}PM-Flow${ANSI.reset}`;
  const line = `${ANSI.magenta}==============================================================${ANSI.reset}`;
  console.log(`\n${line}`);
  console.log(`${ANSI.bold}${ANSI.cyan}██████  ███    ███       ███████ ██       ██████  ██     ██${ANSI.reset}`);
  console.log(`${ANSI.bold}${ANSI.cyan}██   ██ ████  ████       ██      ██      ██    ██ ██     ██${ANSI.reset}`);
  console.log(`${ANSI.bold}${ANSI.cyan}██████  ██ ████ ██ █████ █████   ██      ██    ██ ██  █  ██${ANSI.reset}`);
  console.log(`${ANSI.bold}${ANSI.cyan}██      ██  ██  ██       ██      ██      ██    ██ ██ ███ ██${ANSI.reset}`);
  console.log(`${ANSI.bold}${ANSI.cyan}██      ██      ██       ██      ███████  ██████   ███ ███ ${ANSI.reset}`);
  console.log(`${line}`);
  console.log(`${title} ${ANSI.bold}${ANSI.green}Product Management workflow bootstrapper${ANSI.reset}\n`);
  console.log(`${ANSI.dim}Contact: a@kulaginpro.ru${ANSI.reset}\n`);
}

async function selectInitializationAction(targetDir: string): Promise<"cursor" | "exit"> {
  return select<"cursor" | "exit">({
    message: `Выберите действие для "${targetDir}"`,
    choices: [
      {
        name: `${ANSI.bold}Cursor${ANSI.reset} - Инициализировать структуру PM-Flow`,
        value: "cursor"
      },
      {
        name: `${ANSI.bold}Exit${ANSI.reset} - Выйти без изменений`,
        value: "exit"
      }
    ]
  });
}

async function run(): Promise<void> {
  const options = parseArgs(process.argv);
  const cwd = process.cwd();
  const targetDir = path.resolve(cwd, options.target);
  showWelcomeBanner();
  const action = await selectInitializationAction(targetDir);
  if (action === "exit") {
    console.log(`\n${ANSI.dim}Инициализация отменена пользователем.${ANSI.reset}\n`);
    return;
  }

  await mkdir(targetDir, { recursive: true });

  const thisFile = fileURLToPath(import.meta.url);
  const distDir = path.dirname(thisFile);
  const pkgRoot = path.resolve(distDir, "..");
  const templateRoot = path.join(pkgRoot, "templates");

  // Fast sanity check to fail with a clear message if package payload is incomplete.
  const packageJson = path.join(pkgRoot, "package.json");
  await readFile(packageJson, "utf8");

  for (const item of SOURCE_ITEMS) {
    await copyItem(templateRoot, targetDir, item, options.force);
  }

  await ensureReadmeHint(targetDir);

  console.log(`\n${ANSI.green}${ANSI.bold}PM Flow initialized in: ${targetDir}${ANSI.reset}`);
  console.log("Next steps:");
  console.log("  1) Open this folder in Cursor");
  console.log("  2) Run /pm-onboard");
  console.log("  3) Continue with /pm-start and /pm-concept\n");
}

run().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Unknown error";
  console.error(`create-pm-flow failed: ${message}`);
  process.exit(1);
});
