# AGENTS.md

> 动这个仓库之前,把这一页读完。这里只写**会让你踩坑的事实**,不重复 README。

## 0. 三十秒了解

马来西亚纹身指南:中英双语静态站,没有依赖。帮客人看懂风格、价钱、护理,也帮只有 Instagram 流量的新人纹身师多一条被找到的路。

```
src/ + scripts/(中英成对写) ──node scripts/build.mjs──▶ zh/ en/ index.html sitemap.xml ──合并进 main──▶ GitHub Pages ──▶ https://malaysia.nick.tattoo
```

**三件必须先知道的事:**

1. **合并进 main 就是上线**,没有预发环境;检查全过,面板可能自动合并。要用户先看的改动**开草稿 PR**。
2. **仓库是公开的**:日志、AGENTS.md 谁都看得到。不写客户资料、电话、私人售价;对外页面不署个人名字。
3. **`zh/`、`en/`、`index.html`、`404.html`、`sitemap.xml`、`robots.txt` 是产物**,手改会被下次 build 盖掉。改源头、跑 build、源头和产物一起提交。

## 1. 开工前读

| # | 文件 | 读它是为了 |
|---|---|---|
| 1 | 本文件 | 硬约束与坑 |
| 2 | `log.md` 开头 + `logs/entries/` | 改动史,重点读每条的 `ripples` |
| 3 | 下表里你要改的那个文件 | |

**接手任务前先搜改动史**:`grep -rn "<关键词>" log.md logs/entries/`

| 要改 | 去哪 |
|---|---|
| 首页、细线页 | `src/`(手写);首页的格子内容在 `scripts/build.mjs` 的 `HOME`,细线页的部位在 `FINE` |
| 其他页 | `scripts/build.mjs`;五类风格的内容在 `scripts/styles.mjs` |
| 页面外壳、格子、人体图 | `scripts/lib.mjs` |
| 拆语言、标题描述、结构化数据、sitemap | `scripts/emit.mjs` |
| 找师傅名单(店、价钱、来源、作品照) | 资料在 `scripts/artists.mjs`,页面与风格小图标在 `scripts/find.mjs`,筛选与看大图在 `assets/site.js` |
| 图标 | `scripts/icons.mjs` |
| 动画 | `assets/films.js` |
| 网址、GA4 编号、内容更新日 | `scripts/site.json` |
| Nick 的问卷 | `nick-form/index.html`(手写,不经过 build) |

## 2. 起预览

```bash
node /Users/MacBookPro/Developer/Project/personal-dashboard/scripts/wt.mjs preview <worktree 目录>
```

**不能双击 html 看**:资源用绝对路径(`/assets/…`),直接打开会没有样式。改了源头要先 build,预览读的是产物。

## 3. 硬约束:违反多半不报错,只会静默出错

- **中英成对写**(`T(zh, en)`、`P(zh, en)`,或 `lang="zh-Hans"` 与 `lang="en"` 两个标签)。build 拿掉另一种语言,只写一种,另一边就是空的。
- **图标和人体图靠中文标题对应**:改格子的中文标题,要同步改 `icons.mjs` 的 `FOR`,否则图标静默变回打勾;改部位名,要看 `lib.mjs` 的 `AT` 还认不认得,否则身上少一个点。
- **动画场景是 `draw(c, t)`**:同一个 `t` 永远画出同一帧,随机数用 `rnd(n)`,不用 `Math.random()` 或时钟,否则暂停、续播、出帧检查都会乱。
- **减少动态效果时要静止**;会一直动的画面旁边要有暂停键(一个键停全部)。
- **不能删**:`CNAME`(域名会断)、`google*.html`(Google 验证)、32 位十六进位的 `.txt`(IndexNow 密钥)、`emit.mjs` 里的 `msvalidate.01`(Bing 验证)。
- **根目录新增工作文件,要加进 `_config.yml` 的 `exclude`**,否则会公开在网站上。
- **改了内容要更新 `site.json` 的 `updated`**,sitemap 靠它告诉搜索引擎有更新。

## 3.1 内容的规矩

- **字越少越好**(用户 2026-12-22 定):画面与短标题留在外面,说明收进可展开的格子,不删掉。
- **例外,不收起来**:「去看医生」那几条、怀孕与疾病先问医生的提醒、价钱是粗估还是报道的标示。
- **没有来源的价钱标「粗估」**,有来源的写来源与读取日期。示例师傅是编的,要写明并保持 `noindex`。
- **不保证效果**:指南会带来多少客人、多久有流量,都不写成承诺。
- 风格、护理、针的深浅、Iban 与神像的忌讳是按常识写的,**还没有给 Nick 或行内人核对**;核对过再把这一条拿掉。
- 城市页要有至少 3 位真师傅才发,不做空壳页。
- **师傅名单每家都要有公开来源**;没逐家查过七条的,页面上方保留「还没逐家查过」那一条,不标「已查过」。
- **师傅的作品照不存进仓库**:店家官网的图直接引用,Instagram 用官方嵌入,都写出处。店家关了嵌入的就不用;要求拿掉的就从 `artists.mjs` 删。图稿要标 `flash: true`,不当成真作品。
- 还有空格的师傅档案写 `draft`,不写 `page`:页面 `noindex`,名单不放入口。

## 4. 改完怎么自证

```bash
npm run build && npm run check
```

检查:链接与锚点都在、每页只有一种语言、标题与描述不重复、结构化数据读得懂、验证文件与域名没动、工作文件没公开、日志没重号。PR 上跑同一套,另外确认产物是最新的。
**查不出版面**:起预览,截桌面 1280、手机 390 浅色与深色,中英都看;格子全部展开也不能横向溢出(技能 `preview-selfcheck`)。

上线后有新增或改动的页面,跑 `npm run indexnow` 通知 Bing(要等新版真的上线)。

## 5. 改完必须补日志

非平凡改动用 `npm run log:append < entry.md` 追加,格式在 `log.md` 开头。必填 why / ripples / verified / keywords / learned。

- **一件事一条**,一天可以多条,不要合并写;重复主语,不写「它、上述」。
- `ripples` 问三句:谁的假设失效了?谁必须跟着改?下次谁会踩坑?答不出写「无」。
- `learned` 写换个项目也用得上的,每条以 `[skill:<id>]` `[new-skill:<id>]` `[knowledge]` `[rule]` `[project]` 开头,没有写简体「无」。
- 条目由脚本写进 `logs/entries/`,**不手写文件、不整文件写回 `log.md`、不改已合并的条目**。
- 改了规矩或踩了新坑,同一个 PR 里更新本文件。`npm run log:home` 产出的 `home.html` 是产物,不进版本库。

## 6. 已知的坑

| 现象 | 真相 |
|---|---|
| main 上突然多出「Delete CNAME / Create CNAME」 | 在 GitHub 设置里改自订网域,它会自己往 main 提交。本地先 `git pull` |
| 绑了新域名,HTTPS 一直不签发 | 先绑域名、后加 DNS,GitHub 记着「域名不存在」。等它过期,再解绑重绑一次 |
| 截图里图标或格子是空的 | 动画滑到才触发,截图滚太快。放慢滚动再截 |
| 本机看不到 GA4 有数据 | 只有网址是 `malaysia.nick.tattoo` 才上报,预览故意不算 |
| 改了 `src/` 的标题结构,格子没变成格子 | 旧标记由 `build.mjs` 的 `tidy` 用正则改写,结构不同就认不出。看 build 后的页面 |
| 名单里 Instagram 那格露出顶栏、白边或「View more」 | `artists.mjs` 的 `h` 不对。`h` 是帖子图片在 326px 宽时的高度,要量过再填 |
| 名单里某格写着 Instagram「链接失效」 | 店家删了帖子或关了嵌入,脚本侦测不到,换一个帖子 |
| 模拟手机截图里 Instagram 图只有半边 | Chrome 模拟高清屏的假象,用 WebKit 截才准 |
| PR 检查说产物不是最新 | 忘了跑 build,或只提交了源头 |

## 7. 还没做的

见 `log.md` 开头的 `milestones`。接新需求前先看一眼。
