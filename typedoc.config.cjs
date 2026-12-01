/** @type {import('typedoc').TypeDocOptions} */
module.exports = {
  // 文档同样走 release 配置，避免把测试文件算进 program
  tsconfig: './tsconfig.release.json',
  entryPoints: ['./src/index.ts'],
}
