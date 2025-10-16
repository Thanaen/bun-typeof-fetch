# bun-fetch

Reproduction project demonstrating TypeScript compatibility issue with `@types/bun` and `typeof fetch`.

## Issue

When `@types/bun` is installed, you cannot create functions that inherit the `typeof fetch` because of Bun's custom "preconnect" feature. The additional optional parameter added to Bun's fetch signature makes it incompatible with standard fetch typing.

## Reproduction

1. Install dependencies:
```bash
bun install
```

2. Run the typecheck script:
```bash
bun run typecheck
```

The code in `index.ts` attempts to create a wrapper function with `typeof fetch`, which fails type checking when `@types/bun` is present.

## Example

```typescript
const fetchWithLogging: typeof fetch = async (input, init) => {
    console.log(`Fetching ${input}`);
    const res = await fetch(input, init);
    console.log(`Fetched ${input}`);
    return res;
};
```

This pattern works with standard TypeScript but fails when Bun's types are installed due to the additional preconnect parameter in Bun's fetch signature.
