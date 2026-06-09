# IDE Setup

This guide helps contributors configure an editor for Umbra SDK development.

## VS Code

1. Install the workspace recommendations when VS Code prompts you, or run
   `Extensions: Show Recommended Extensions` from the command palette.
2. Run `npm install` from the repository root so TypeScript, Jest, and local
   tooling resolve from `node_modules/`.
3. Open the repository root as the VS Code workspace folder.
4. Keep the workspace settings in `.vscode/settings.json` enabled so TypeScript
   imports, formatting, lint validation, and the 100-column ruler match the
   project defaults.

## Recommended Extensions

- ESLint (`dbaeumer.vscode-eslint`) highlights lint feedback while editing
  TypeScript files.
- Prettier (`esbenp.prettier-vscode`) provides the default formatter for saved
  files.
- JavaScript and TypeScript Nightly (`ms-vscode.vscode-typescript-next`) gives
  early editor support for the TypeScript features used by SDK contributors.
- Code Spell Checker (`streetsidesoftware.code-spell-checker`) catches typos in
  docs, examples, and API names.
- Error Lens (`usernamehw.errorlens`) surfaces diagnostics inline while editing.
- Import Cost (`wix.vscode-import-cost`) helps spot dependency weight in example
  code and SDK entry points.

## Debugging

The workspace includes two launch configurations:

- `Debug Tests` runs Jest with `--runInBand`, which keeps breakpoints stable when
  debugging tests.
- `Debug Example` starts `examples/poseidon-example.ts` through
  `ts-node/register` so contributors can inspect example execution from the
  editor.

Before launching a debug session, install dependencies with `npm install`. If an
example needs environment values, copy `.env.example` to `.env` and set the
required variables locally. The `Debug Example` profile runs TypeScript through
`ts-node/register`; install `ts-node` in your checkout before using that profile
if it is not already present in `node_modules/`.

## Environment Variables

Use a local `.env` file for editor-only secrets and RPC endpoints. The file is
ignored by Git and should not be committed. When a debug configuration needs a
value from `.env`, add an `env` entry to the launch configuration for the
specific variable you want to pass through.

Keep example values in `.env.example` so other contributors can discover the
required shape without exposing private keys or service tokens.

## TypeScript Tips

- Prefer imports relative to the current file, matching the workspace setting.
- Keep exported SDK types in `src/types.ts` and re-export public APIs from
  `src/index.ts`.
- Use `npm run build` to run the TypeScript compiler before opening a pull
  request.
- Use `npm test` for focused verification when adding tests or changing proof
  helpers.
- Keep example code under `examples/` small enough to debug from the editor.

## JetBrains Setup

WebStorm and IntelliJ IDEA users can mirror the VS Code setup with built-in
settings:

1. Enable TypeScript support and set the TypeScript package to
   `node_modules/typescript`.
2. Enable ESLint automatic configuration so the IDE reads the repository setup.
3. Configure Prettier as the default formatter and enable formatting on save if
   desired.
4. Add a Jest run/debug configuration with `--runInBand` for stable breakpoints.
5. Add a Node.js run/debug configuration for `examples/poseidon-example.ts` and
   pass `-r ts-node/register` as a Node parameter when debugging TypeScript
   examples directly.

Store personal IDE metadata in project-local ignored files instead of committing
machine-specific workspace state.
