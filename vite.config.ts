
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  // Имя репозитория для публикации на GitHub Pages.
  // При переименовании репозитория это значение нужно изменить.
  base: '/RPG-Generators/',
})
