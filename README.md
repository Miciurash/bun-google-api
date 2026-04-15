# Google API Client Library for JavaScript

## Description

The Google API Client Library for JavaScript is designed for JavaScript client-application
developers. It offers simple, flexible access to many Google APIs.

> Note: This repo does not contain the source code for the `gapi` client.

## Features

The JavaScript client library [supports these Google APIs](https://developers.google.com/apis-explorer/#p/).

If you use TypeScript, you can install [`@types/gapi`](https://www.npmjs.com/package/@types/gapi) for autocompletion.

# Documentation

- [Getting Started](docs/start.md)
- [Reference](docs/reference.md)

## Guides

- [Auth](docs/auth.md)
- [Batch](docs/batch.md)
- [Discovery Documents](docs/discovery.md)
- [FAQ](docs/faq.md)
- [Promises](docs/promises.md)
- [Samples](docs/samples.md)

## Links

- [Discussions](https://github.com/google/google-api-javascript-client/issues)

## Bun Development

You can use [Bun](https://bun.sh/) to run a local static server for this repository:

```bash
bun run dev
```

By default, the server listens on `http://localhost:3000` and serves files from the repository root.
You can override the port with `PORT`, for example:

```bash
PORT=8080 bun run dev
```

To run a smoke check for the Bun server:

```bash
bun run check
```
