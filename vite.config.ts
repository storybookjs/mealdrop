import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { experimental_vitePlugin, isRunningInVitePlugin } from '@storybook/vite-plugin'
import type { PluginWithDevTools } from '@vitejs/devtools-kit'

const STORYBOOK_BASE = '/__storybook/'

function devtoolsStorybook(): PluginWithDevTools {
  return {
    name: 'devtools-storybook',
    apply: 'serve',
    devtools: {
      setup(context) {
        if (isRunningInVitePlugin()) return
        context.docks.register({
          type: 'iframe',
          id: 'storybook',
          title: 'Storybook',
          icon: 'ph:book-open-duotone',
          url: STORYBOOK_BASE,
        })
      },
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), experimental_vitePlugin({}), devtoolsStorybook()],

  devtools: {
    apply: 'serve',
  },
  build: {
    outDir: 'build',
  },
  server: {
    port: 3000,
  },
})
