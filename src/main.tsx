import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// ✅ 关键修改：这里去掉了 .jsx 后缀
// 这样 Vercel/TypeScript 就会自动找到你的 App.tsx 文件
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)