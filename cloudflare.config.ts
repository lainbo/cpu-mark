// cf 使用全局安装版本，项目内不安装 cf 依赖，因此直接导出配置对象。
export default {
  worker: {
    name: 'cpu-mark',
    compatibilityDate: '2026-12-08',
    workersDev: true,
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
}
