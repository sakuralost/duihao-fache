'use strict'

const path = require('path')
const ci = require('miniprogram-ci')

const project = new ci.Project({
  appid: 'wx3fad237336dba3ba',
  type: 'miniGame',
  projectPath: path.resolve(__dirname, '../wechat-minigame-upload'),
  privateKeyPath: '/Users/lost/.openmausbot/workspaces/c5cd1d71-45ea-4c75-9ab1-c3fe9dc15928/secrets/wx3fad237336dba3ba-upload.key',
  ignores: ['node_modules/**/*', 'tools/**/*', 'beian-shots/**/*', 'README.md', 'project.private.config.json'],
})

ci.preview({
  project,
  desc: '1.0.5 试玩：一人走完再接下一位；有空位时上一辆还在上人也能发车',
  setting: { useProjectConfig: true },
  qrcodeFormat: 'image',
  qrcodeOutputDest: path.resolve(__dirname, 'preview-qr.png'),
  onProgressUpdate: (info) => {
    const msg = typeof info === 'string' ? info : (info && (info.message || info.status || info._status))
    const percent = info && (info.percentage ?? info.percent)
    if (percent != null) console.log(`${msg || 'progress'} ${percent}%`)
    else if (msg) console.log(String(msg))
  },
}).then(() => {
  console.log('PREVIEW_OK')
}).catch((err) => {
  console.error('PREVIEW_FAILED')
  const m = err && (err.message || String(err))
  console.error(String(m).slice(0, 900))
  process.exit(1)
})
