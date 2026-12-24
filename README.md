# pnpm rebuild applies an insertion-only patch twice

With pnpm 12.30.1, a patched dependency imports successfully after a fresh install.
Running `pnpm rebuild` exits successfully, but the next import fails with a duplicate declaration.

## Reproduce

Use a fresh checkout with pnpm 12.30.1 and Node.js 26.13.0.

```sh
pnpm install --frozen-lockfile
pnpm run repro
```

The script runs `node check.mjs`, `pnpm rebuild`, then `node check.mjs` again.
Each check uses a fresh Node process so the second import reads the rebuilt file.

## Expected

Both checks should find one declaration of `QueueItem` and import the module successfully.

## Observed

Before the rebuild

```text
index.js:15  export class QueueItem {
Import succeeded: QueueItem { value: 42 }
```

After the rebuild

```text
index.js:15  export class QueueItem {
index.js:21  export class QueueItem {
SyntaxError: Identifier 'QueueItem' has already been declared
```

The [patch](patches/yocto-queue@1.2.1.patch) was generated with `pnpm patch` and
`pnpm patch-commit`. It inserts a six-line class definition before the default
export. The last three lines of the insertion match the three context lines
above it, so the original hunk can still match the patched file.

Running `pnpm install --frozen-lockfile` twice leaves one declaration.
Each subsequent `pnpm rebuild` adds another copy.
