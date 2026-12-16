import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://127.0.0.1:5173',
    supportFile: false,
  },
  video: true,
  screenshotsFolder: 'lab4-evidence',
  videosFolder: 'lab4-evidence',
  trashAssetsBeforeRuns: false,
  viewportWidth: 1280,
  viewportHeight: 900,
})
