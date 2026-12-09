import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' damit der Build auch in einem Unterpfad (z. B. GitHub Pages) läuft
export default defineConfig({ base: './', plugins: [vue()] })
