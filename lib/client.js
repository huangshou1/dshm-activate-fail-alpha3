window.__ModuleLoader__.load({
  id: '@deepseek-ai/dsh-client-ui-layout',
  factory() {
    return {
      name: 'dshm-activate-fail-alpha3-required-proxy',
      apply() {
        throw new Error('[dshm-activate-fail-alpha3] intentional required-entry activation failure')
      },
    }
  },
})
