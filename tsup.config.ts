import { defineConfig } from 'tsup'

export default defineConfig({
  // 发包用 release 配置（排除测试文件）；编辑器/类型检查用根目录 tsconfig.json。
  tsconfig: 'tsconfig.release.json',
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  // Inject cjs and esm shims:https://tsup.egoist.dev/#inject-cjs-and-esm-shims
  shims: true,
  // splitting: true,
  // sourcemap: true,
  // clean: true,
})
