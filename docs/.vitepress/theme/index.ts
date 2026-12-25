/// <reference types="vitepress-tuck/client-types" />

import type { Theme, EnhanceAppContext } from 'vitepress/client'
import enhanceApp from 'virtual:enhance-app'
import DefaultTheme from 'vitepress/theme'
import 'virtual:group-icons.css'
import './style.css'

export default {
  extends: DefaultTheme,
  async enhanceApp(ctx: EnhanceAppContext): Promise<void> {
    await enhanceApp(ctx)
  },
} as Theme
