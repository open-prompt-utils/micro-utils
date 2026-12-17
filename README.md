# micro-utils

[![npm](https://img.shields.io/npm/v/@open-prompt-utils/micro-utils)](https://www.npmjs.com/package/@open-prompt-utils/micro-utils)
[![license](https://img.shields.io/npm/l/@open-prompt-utils/micro-utils)](LICENSE)

Zero-dependency string utilities for preparing text for AI prompts.

- **No dependencies.** Nothing extra lands in your `node_modules`.
- **TypeScript types included.**
- **Runs anywhere JavaScript does** (Node, browsers, edge runtimes). No Node built-ins are used.
- **Published with npm provenance**, so you can check that each release was built from this repository.

## Install

```sh
npm install @open-prompt-utils/micro-utils
```

## Usage

```ts
import { cleanPrompt } from '@open-prompt-utils/micro-utils';

cleanPrompt('  Summarize    this \t\t text.  ');
// => 'Summarize this text.'
```

This is an ES module, so load it with `import`.

## API

### `cleanPrompt(text: string): string`

Normalizes whitespace in a prompt:

- Collapses every run of spaces and tabs into a single space.
- Trims whitespace, including newlines, from the start and end.

Line breaks inside the text are kept, so paragraphs and lists keep their structure:

```ts
cleanPrompt('Step 1:   read\nStep 2:\tanswer');
// => 'Step 1: read\nStep 2: answer'
```

Only spaces and tabs are collapsed. Other whitespace characters inside the text, such as non-breaking spaces, are left as they are.

## Development

```sh
npm ci          # install dev dependencies
npm test        # run tests (Jest)
npm run build   # compile src/ to dist/
```

Source is in `src/` and tests are in `tests/`. Contributions are welcome. Please include tests with any change and keep the package free of runtime dependencies.

## License

[MIT](LICENSE)
