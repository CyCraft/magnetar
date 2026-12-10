import { defineConfig } from "cf/config"

export default defineConfig({
  accountId: "f783644c1d8156eecf7550f1c8ff7dda",
  worker: {
    name: "magnetar-docs",
    compatibilityDate: "2026-12-11",
    workersDev: true,
    assets: { htmlHandling: "drop-trailing-slash", notFoundHandling: "404-page" },
    observability: { enabled: true, traces: { enabled: true } },
  },
})
