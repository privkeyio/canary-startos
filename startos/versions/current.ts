import { MigrationOpts, VersionInfo } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'

// Both steps are idempotent, so every edge into this version can run them. The `web-ui` host is
// left by the StartOS 0.3.5 build of this package, and Electrs is no longer offered here, so a
// stored `electrs` is cleared and the Select Electrum Server task asks for Fulcrum.
const catchUp = async ({ effects }: MigrationOpts) => {
  await sdk.MultiHost.of(effects, 'web-ui').retire()
  if ((await storeJson.read((s) => s.electrum).once()) === 'electrs') {
    await storeJson.merge(effects, { electrum: null })
  }
}

export const current = VersionInfo.of({
  version: '#blake:1.7.4:0',
  releaseNotes: {
    en_US: `Updates Canary from 1.7.1 to 1.7.4. Requires StartOS 0.4.3 or later.

Fixes:
- Background cleanup no longer removes a wallet that was just added, along with its contacts and alerts.
- Slow Electrum servers get longer to answer, so wallets with a lot of history no longer fail to sync.
- Transaction links to a local Mempool or Bitcoin Explorer open at an address your browser can reach.
- Dates and numbers follow your browser's region.

Security: updates Next.js, serde_json, busybox and other libraries that have published advisories, and the backend image's system libraries.

Nothing needs to be set up again, and wallets, contacts and settings are kept.`,
  },
  migrations: {
    up: catchUp,
    down: async () => {},
    other: {
      // Arriving from, or returning to, the unflavored build. The wallet database and settings are
      // the same in both, so nothing is converted either way.
      '^1': { up: catchUp, down: async () => {} },
    },
  },
})
