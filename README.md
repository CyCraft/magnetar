![hero](media/magnetar-hero.png?raw=true)

# Magnetar 🌟

<a href="https://www.npmjs.com/package/magnetar"><img src="https://img.shields.io/npm/v/magnetar.svg" alt="npm version"></a>
<a href="https://www.npmjs.com/package/magnetar"><img src="https://img.shields.io/npm/dw/magnetar.svg" alt="npm downloads/week"></a>

A framework-agnostic syncing solution that auto-connects any DB/API with your local cache data store and has optimistic-UI built in.

```sh
npm i magnetar
```

## TLDR

![TLDR overview](media/magnetar-value-proposition.jpg?raw=true)

## Documentation

[magnetar.cycraft.co](https://magnetar.cycraft.co)

### Documentation hosting

The VitePress documentation is hosted as Cloudflare Workers static assets. To build and package the site locally:

```sh
npm run docs:build
npm run docs:prepare-cloudflare
npm run docs:deploy -- --dry-run
```

Pull requests build a downloadable website artifact without Cloudflare credentials. Production deployments run from `main` using the GitHub `Production` environment, which must be restricted to `main` and contain the `CLOUDFLARE_API_TOKEN` environment secret.

The production custom domain, `magnetar.cycraft.co`, is managed separately in the Cloudflare dashboard. Keep the deployment token scoped to Individual Workers Editor for `magnetar-docs`; it does not need DNS or zone permissions. Firebase remains a dependency of the Firestore plugins, development apps, and emulator tests, not the documentation host.

## Meet the family

![](media/familar-hero.png?raw=true)

- [Magnetar](https://github.com/cycraft/magnetar) 🌟
  > State-management done right with automatic sync to remote databases and services. Framework-agnostic & optimistic-UI built-in
- [Blitzar](https://github.com/cycraft/blitzar) ⚡️
  > Generate Vue Forms and Data-tables fast with a simple JSON-like syntax
- [Planetar](https://github.com/cycraft/planetar) 🪐
  > A Vue framework for creating a design system styleguide with interactive component explorer
