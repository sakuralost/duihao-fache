# 《对号发车》

微信休闲小游戏主工程（个人主体，只靠广告、不做内购）。AppID：`wx3fad237336dba3ba`。

## 微信主版本

主工程目录：**[`wechat-minigame/`](wechat-minigame/)**

- 入口：`wechat-minigame/game.js`
- 当前快照版本：`DUIHAO-WX-1.0.2`（40 关；广告位 ID 为空）
- AppID：`wx3fad237336dba3ba`
- 用微信开发者工具导入 `wechat-minigame` 文件夹

未合并的 Origin PR #2 快照（100 关 + 流量主，约 1.0.4）在 **[`origin-pr-2/`](origin-pr-2/)**，未并入主工程目录。

## 目录说明

| 路径 | 说明 |
| --- | --- |
| `wechat-minigame/` | 微信小游戏主版本 |
| `wechat-minigame-upload/` | 历史上传用的并列副本 |
| `origin-pr-2/` | Origin 上未合并的 100 关 / 流量主快照 |
| `v2/` | 网页版预览 |
| `ci-tools/` | 上传相关脚本（私钥不在本仓库） |
| `docs/沟通与决策记录.md` | 已确认的产品与开发决策 |
| `DESIGN.md` 等 | 设计与调研原文 |

## 本地预览（可选）

```bash
cd wechat-minigame
node tools/bundle-preview.js
PORT=33605 node tools/preview-server.js
```

浏览器打开 http://127.0.0.1:33605/ 。

网页试玩预览仓仍是独立的 `sakuralost/duihao-fache-preview`：https://sakuralost.github.io/duihao-fache-preview/

## 约定

- 主版本用 `game.js` + Canvas；不要把网页 HTML 当主版本。
- 不要把密钥、密码写入仓库。`ci-tools` 只保留本机私钥路径。
- 提交版本审核、正式发布等不可逆操作须用户确认。
