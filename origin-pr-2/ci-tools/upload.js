'use strict'

const path = require('path')
const ci = require('miniprogram-ci')

const APPID = 'wx3fad237336dba3ba'
const VERSION = '1.0.5'
const DESC = '1.0.5：上车同时可发车、进出分道与空位优先；修复多车并行上客与连锁发车丢乘客及瞬移；优化上车动画流畅度；撤销与重来改为激励视频广告触发。'
const projectPath = path.resolve(__dirname, '../wechat-minigame-upload')
const privateKeyPath = '/Users/lost/.openmausbot/workspaces/c5cd1d71-45ea-4c75-9ab1-c3fe9dc15928/secrets/wx3fad237336dba3ba-upload.key'

async function main() {
  const project = new ci.Project({
    appid: APPID,
    type: 'miniGame',
    projectPath,
    privateKeyPath,
    ignores: ['node_modules/**/*', 'tools/**/*', 'beian-shots/**/*', 'README.md', 'project.private.config.json'],
  })
  const uploadResult = await ci.upload({
    project,
    version: VERSION,
    desc: DESC,
    setting: {
      useProjectConfig: true,
    },
    onProgressUpdate: (info) => {
      if (typeof info === 'string') {
        console.log(info)
        return
      }
      const msg = info && (info.message || info.status || info._status)
      const percent = info && (info.percentage ?? info.percent)
      console.log(percent != null ? `${msg || 'progress'} ${percent}%` : String(msg || JSON.stringify(info)))
    },
  })
  console.log('UPLOAD_OK')
  console.log(JSON.stringify(uploadResult, null, 2))
}

main().catch((err) => {
  console.error('UPLOAD_FAILED')
  console.error(err && err.stack ? err.stack : err)
  process.exit(1)
})
