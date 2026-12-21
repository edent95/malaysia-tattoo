# AGENTS.md

马来西亚纹身指南:中英双语静态站,无依赖。`src/` + `scripts/` → `node scripts/build.mjs` → `zh/` `en/` → 合并进 main → GitHub Pages → https://malaysia.nick.tattoo

## 先知道三件事
1. **合并进 main 就是上线**,没有预发环境。要用户先看的开草稿 PR。
2. **仓库是公开的**:不写客户资料、私人信息;对外页面不署个人名字。工作文件要加进 `_config.yml` 的 `exclude`。
3. **不要手改生成的文件**:`zh/`、`en/`、`index.html`、`404.html`、`sitemap.xml`、`robots.txt`。改源头再 build,产物一起提交。

## 改哪里
| 要改 | 文件 |
|---|---|
| 首页、细线页 | `src/` |
| 其他页 | `scripts/build.mjs`、`scripts/styles.mjs`(五类风格) |
| 页面外壳、格子、人体图 | `scripts/lib.mjs` |
| 图标 | `scripts/icons.mjs`(`FOR` 用中文标题对图标,改标题要一起改) |
| 动画 | `assets/films.js`(每个场景是 `draw(c, t)`,同一个 t 永远同一帧) |
| 网址、GA4、内容更新日 | `scripts/site.json`(改内容要更新 `updated`,sitemap 用它) |
| Nick 的问卷 | `nick-form/index.html`(手写,noindex,答案只在填写人手机) |

## 硬约束
- 中英两种文字成对写,build 时拆成两套网址;缺一种会报错或变空。
- 字越少越好(用户 2026-12-22 定):说明收进可展开的格子。「去看医生」和「怀孕、疾病先问医生」不收起来。
- 没有来源的价钱要标「粗估」。示例师傅是编的,要标明并 noindex。
- 不能删:`CNAME`、`google*.html`(Search Console 验证)、`<IndexNow 密钥>.txt`、`emit.mjs` 里的 `msvalidate.01`。

## 自证
`node scripts/build.mjs && npm run check`,再截桌面 1280、手机 390 浅色与深色。动画在 `prefers-reduced-motion` 要静止。

## 日志
改完 `npm run log:append < entry.md`,不要整文件写回。
