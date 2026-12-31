# 三角洲卡战备购买图

一个常驻在 DSH 左侧导航里的《三角洲行动》卡战备购买示意图页。安装后，在左侧入口 **卡战备购买图**（英文界面为 **Loadout purchase guide**）打开全局面板；离开时点击对话或其他面板即可。

卡战备的取舍方法、偏好、门槛缓存、价格计算和更新机制见 [卡战备思路与实现逻辑](docs/LOGIC.zh.md)。

## 安装

需要 DSH `0.3.0-rc.5`。在 DSH 的 **插件 → 添加插件** 输入 `github:roninhong/dsh-delta-loadout-guide`，或安装本仓库目录。无需安装依赖、构建或配置账号；页面上的 **更新数据** 按钮才需要能访问 `dergame.cn`。

![页面点击更新成功后的截图](assets/screenshot-1.webp)

## 页面内容

- 当前只保留 **机密 / 绝密** 两个行动模式标签；普通大坝页面已删除，不展示方案也不写入门槛记录。
- 页面右上角在行情徽标下固定显示 **更新时间**（取当前快照所有方案 `updatedAt` 的最晚值，当前为 2026/12/30 10:09）；各方案卡片底部仍保留自己的更新时间。
- 右上角有 **更新数据** 按钮：点击后才向 DerGame 拉取最新表格式行情、按随包目录重算方案并替换页面；更新中按钮禁用并显示旋转图标，成功显示绿色状态，失败显示原因且保留原数据。
- 每个档位给两套方案：**省钱**（低入场花费）与 **多带出**（更大携出容量）。每套展示卡战备目标、逐件购买顺序、来源与更新时间，并在标题里标出总格数。
- **方案表**按“购买项目｜战备值｜价格｜差值”四列展示，并在卡片标题下方显示“合计战备值 / 合计花费 / 合计差值”。`差值 = 战备值 − 价格`；正数用强调色显示，表示系统战备估值高于参考价（不是实际收益），负数表示价格高于估值。
- 合计战备值、合计花费、逐行差值、合计差值全部由构建脚本从 `items[].readiness` 与 `items[].price` 计算，不手填，避免算错。
- 页面不会自动抓价或后台定时更新：只有点击 **更新数据** 才会联网。不读取账号或密钥、不添加工具，也不执行任意 URL；未点击时用随包快照。

## 页面内更新按钮（1.0.2）

- 按钮在页面右上角、页面更新时间旁。点击后由同源 Host 接口 `POST /dsh-delta-loadout-guide/api/guide` 执行固定流程，不接受 URL、脚本或价格参数；跨站请求和缺少手动操作头的请求会被拒绝。
- Host 只读取会进入本页优化的 DerGame 数据：枪械、头盔、当前胸挂/合规实用背包、九类配件；分类接口 100 条上限之外的兼容配件按目录名称补查。本机 2026-12-30 真实点击实测 17 个查询、约 0.6 秒，兼容配件 **171/171** 都有报价。
- 同一轮所有响应的 `updateTime` 必须一致；缺少关键枪、头盔或容器报价、行情恰逢更新、没有达标方案或计算校验失败时，返回明确错误并**不写入**任何文件。
- 成功后重新计算四把强枪的 Pareto 前沿和五个门槛的省钱/多带出端点，只替换 `data/guide.json` 与 `data/refresh-state.json`。当前打开着的页面直接用 POST 返回的重算结果刷新；下次打开页面会通过 `GET` 同路径读取最新快照，Host 不可用时才回退到随包内置的 `client.js` 快照。为免保存时触发客户端 HMR 把页面重置回对话，按钮刷新不改写 `client.js`；需要让随包回退快照也与最新数据一致时，再手动运行 `node tools/build.mjs`。
- 兼容性仍用随包的 DFTTK 数据集（171 个与四把强枪兼容的配件），容器仍用已核验的 8 个合规实用款；一键更新只刷新 DerGame 的价格与战备估值，不重新训练兼容库、不改变门槛或购买偏好。改门槛/偏好仍请走对话或更新策略文件。

## 当前快照（2026-12-29 基线，2026-12-30 按钮实测刷新）

**本轮改用可批量读取的行情表：DerGame 小Der数据报的表格式 API 响应（`value.new` 取价、`combat_value` 取战备估值）。不再逐页点选 Orzice 全市场物价。** 共 **2 个模式、10 个方案、81 条购买步骤**。

**2026-12-30 10:09 按钮实测：** 在打开的页面点击 **更新数据** 后，Host 用 17 个固定查询完成刷新（抓取结束 `2026-12-30T10:09:12+08:00`，源自报仍为 `2026-12-29 19:36:32`），四个强枪的 171/171 个兼容配件均有报价，重算结果仍为 2 模式、10 方案、81 步且金额与 19:44 基线一致。交付的 `data/guide.json`、`data/refresh-state.json` 和重新构建的 `client.js` 同样采用这一次真实按钮刷新结果。

### 物价表来源与交叉核对

- **采用：DerGame 行情表**。`POST https://dergame.cn/api/Items/search` 按类型取得枪械、头盔、护甲、胸挂、背包及配件的表格式响应；返回 823 个物品、820 条同时有价格与战备值，汇总为 `data/sources/market-table-2026-12-29.json`。源自报更新 **2026-12-29 19:36:32**，抓取窗口 **19:43:00–19:44:02（UTC+8）**。分类接口每次上限 100 条，按 DFTTK 库缺失名称补查；所有原始响应随包保存。
- **口径核对**：DerGame 的 `value.new` 与 [DFLoadout.gg 拍卖行](https://dfloadout.gg/zh/cho-dau-gia)公开的“最低挂牌价（每小时更新）”抽样一致：M700 120,000、XCOG 3.5 倍镜 14,800。它是**最低买价/参考价**，不是 Orzice 的“当前价格（最新成交价）”；两者对部分配件差异很大（如 XCOG 在 Orzice 12-28 快照约 47,261）。卡战备是为了低买入花费，因此本轮明确改用表价格，不能把两套口径混在一起。
- **查过的其他“更新表”**：[169956576-cloud/kuaika-daily](https://github.com/169956576-cloud/kuaika-daily) 每天同步准星工具站，`zxfps-latest.json` 更新到 12-29 18:31，但只有 15 套精选配装和 231 条制造摘要，没有全量单件价格；[chengluo2008/delta-price-board](https://github.com/chengluo2008/delta-price-board) 更新到 12-28，但只覆盖变卖物；[kingsxiao/delta-force-map](https://github.com/kingsxiao/delta-force-map) 的交易行表停留在 11-09。它们不足以覆盖本页所有候选枪/配件，所以最终用 DerGame 表。
- **战备估值**同样取 DerGame `combat_value`（与价格同批响应、源更新 19:36:32）。胸挂/背包格数与负面属性仍从 Orzice 公开详情页逐件核对 14 件合规容器（不使用那里被登录遮住的价格），见 `data/sources/orzice-containers-2026-12-29.json`。
- **只保留必要证据**：本轮没有把 819 条 Orzice 行情当价格表；旧的 12-25 价格证据保留为历史对照，不再用于方案。实际用于重算的是上表口径的 DerGame 表；旧 12-25 方案及双枪/带甲方案均不得退回。

### 两套方案怎么选

- **只带一把主武器**：所有档位都找到了单枪可达标的组合，因此每套恰好一把。低门槛用 M700；绝密省钱档 550k/600k/780k 和 780k 多带出用 SR-25，600k 多带出用 K437，550k 多带出用 M700。另一个主武器槽留给局内战利品。
- **省钱**：在实用布局背包池内取合计参考价最低的达标组合。**多带出**：在同一个池内取胸挂+背包格数最大的组合，当前为 **GIR 野战胸挂 20 格 + GT1 户外登山包 25 格 = 45 格**；同容量取便宜。
- **实用布局背包池**：蓝色 `GA 野战背包`（20 格）与紫色 `GT1 户外登山包`（25 格）、`D2 战术登山包`（24 格）、`野战徒步背包`（24 格）。依据 [17173 背包推荐](https://news.17173.com/content/02242026/130639443.shtml) 与 [背包避坑盘点](https://news.17173.com/content/05172026/180724818.shtml)，未把标称 28 格但严重碎片化的生存战术背包、布局受限的 MAP、外形过长的雨林猎手放进本轮推荐池。过滤是公开评论的实用筛选，不是官方评级。
- **仍是原头盔与颜色约束**：十套全部用 `户外棒球帽（破损）`（DerGame 表价 7,000、战备 6,400、拾音范围 +10%；破损不降听力）。不买护甲；胸挂只取紫色（grade=4），背包只取蓝或紫（grade=3/4）。
- **保险缓冲**：沿用缓冲搜索线 机密 115,000 / 200,000，绝密 557,000 / 606,000 / 788,000；两套都须达到各自搜索线。实际战备和缓冲见下表。

| 模式 | 档位 | 方案 | 主武器/关键配件 | 胸挂（格） | 背包（格） | 合计参考价 | 战备估值 | 差值 | 缓冲 | 总格数 |
| --- | ---: | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| 机密 | 大坝/长弓 112,500 | 省钱 | M700 裸枪 | 强袭14 | GA20 | 175,500 | 166,700 | −8,800 | 54,200 | 34 |
| 机密 | 大坝/长弓 112,500 | 多带出 | M700 裸枪 | GIR20 | GT1户外25 | 306,200 | 292,400 | −13,800 | 179,900 | 45 |
| 机密 | 航天/巴克什 187,500 | 省钱 | M700 + ACOG 六倍镜 | 强袭14 | GA20 | 188,300 | 212,100 | +23,800 | 24,600 | 34 |
| 机密 | 航天/巴克什 187,500 | 多带出 | M700 裸枪 | GIR20 | GT1户外25 | 306,200 | 292,400 | −13,800 | 104,900 | 45 |
| 绝密 | 巴克什 550,000 | 省钱 | SR-25 + 5 件配件 | 强袭14 | GA20 | 434,300 | 559,300 | +125,000 | 9,300 | 34 |
| 绝密 | 巴克什 550,000 | 多带出 | M700 + 6 件配件 | GIR20 | GT1户外25 | 474,586 | 558,366 | +83,780 | 8,366 | 45 |
| 绝密 | 航天基地 600,000 | 省钱 | SR-25 + 7 件配件 | 强袭14 | 野战徒步24 | 467,500 | 608,100 | +140,600 | 8,100 | 38 |
| 绝密 | 航天基地 600,000 | 多带出 | K437 + 6 件配件 | GIR20 | GT1户外25 | 513,400 | 609,300 | +95,900 | 9,300 | 45 |
| 绝密 | 潮汐监狱 780,000 | 省钱 | SR-25 + 9 件配件 | 突击者16 | D2 24 | 634,200 | 788,300 | +154,100 | 8,300 | 40 |
| 绝密 | 潮汐监狱 780,000 | 多带出 | SR-25 + 7 件配件 | GIR20 | GT1户外25 | 646,500 | 790,300 | +143,800 | 10,300 | 45 |

- **怎么读**：两个机密档“多带出”分别比“省钱”多 130,700 / 117,900，但多 11 / 11 格（187,500 多带出比省钱基础容量 34→45，多11格）。绝密“多带出”比“省钱”分别多 40,286 / 45,900 / 12,300，换来 45 格并通常增加战备缓冲；780k 档只加 12,300 便从 40 格升到 45，较划算。每个档位完整非支配前沿（不止两个端点）保存在 `data/sources/frontier-2026-12-29.json`。
- **价格波动与限制**：DerGame 表价由第三方整理，不能保证每一时刻都等于 Game 内最低挂单；表中缺价或无法规范化的条目不能用于方案（本轮 823 个中 820 个同时有价与估值）。不保证库存、限购、账号解锁或游戏内隐藏互斥；总格数是容量上界，未做逐件装箱求解，实际带出取决于战利品形状、撤离与对手。战备值取同一第三方表、非 Orzice 付费 API 的实时战备字段。
- **本地门槛记录**：[`data/requirements.json`](data/requirements.json) 只写入已核实的数值型门槛（机密/绝密），以后更新直接复用，不为门槛重复查攻略；普通大坝不在记录里，页面也已删除。
- **本地策略记录**：[`data/strategy.json`](data/strategy.json) 保存本轮价格表口径、单枪要求、容量目标、实用背包池、头盔规则、缓冲线与依据；以后先读它，不要退回带护甲、双枪或已作废的旧价格。

## 以后如何更新

1. 先读 `data/requirements.json`（门槛）与 `data/strategy.json`（当前偏好与价格表口径）。
2. **直接读行情表**：调用 DerGame 表格式 API 取当前基础装备与全部配件；分类接口有 100 条上限时按 DFTTK 库缺失名称补查。保存原始响应并规范化成 `market-table-YYYY-MM-DD.json`。不需要逐页点读全市场网页，也不需要用登录态抓价；如另有稳定 CSV/表格，须先验证更新时间、字段与口径。不要把 Orzice“当前成交价”与 DerGame/DFLoadout“最低挂牌价”混算。
3. 价格取 `value.new`，战备取 `combat_value`；用 DFTTK `weaponIds` 核对枪×配件兼容。容器只更新合规紫胸挂/蓝紫实用背包的公开格数与负面属性（当前 14 件来自 Orzice 公开详情，不取售价）。遇到改名或无法匹配的条目不要编造价格/估值。
4. 按 `strategy.json` 约束重算：单枪、无甲、头部规则、紫胸挂/蓝紫包、实用布局池；对每个容量保留最低价，得到省钱—多带出前沿，至少输出两个端点。保留原始表与前沿作为证据。
5. 更新 `data/guide.json`（每行 `name`、`readiness`、`price`，不要填差值与合计），在包目录运行 `node tools/build.mjs`；核对 10 方案、逐行/合计差值、源包与安装副本逐文件哈希，最后刷新预览、迁移包及 `.sha256.txt`。

脚本只用 Node 内置模块，路径相对包根，不需要为构建安装依赖或填写密钥。详见 [中文更新说明](docs/UPDATE.zh.md)（[English update guide](docs/UPDATE.en.md)）。

## 整体复制到另一台电脑

复制**整个插件目录**，不要只拿页面或数据文件。`client.js` 已包含页面与当前快照，复制后即可安装显示；`data/guide.json` 是可编辑方案，`data/requirements.json`、`data/strategy.json`、`data/sources/`、`tools/build.mjs` 与 `docs/` 保存门槛、偏好、证据、构建脚本和更新方法。另一台电脑在 **Plugins → Add plugin** 选择本地插件目录安装；更新时若安装为复制文件而非链接，请同步已安装副本或重新安装整包。

## 包内文件

| 路径 | 作用 |
| --- | --- |
| `index.js`、`lib/refresh.mjs` | Host 入口与手动刷新服务：固定来源取表、重算、校验、错误保留旧数据、同源路由。 |
| `client.js` | 构建后的页面与当前内嵌快照（2 模式、10 方案、81 条步骤）。 |
| `cordis.patch.yml` | 只含一条 `insert` 的 bundle 声明。 |
| `data/guide.json` | 方案数据源，现为 2026-12-30 10:09 按钮实测刷新版（价格口径同 2026-12-29 表价格修订）。 |
| `data/catalog.json` | 一键更新所需的自包含目录：四把强枪、171 个兼容配件、8 个合规实用容器及五档门槛/缓冲线。 |
| `data/refresh-state.json` | 最近一次成功按钮刷新的实际时间、查询数、覆盖数与重算摘要（不含原始行情/凭据）。 |
| `data/requirements.json` | 门槛缓存：机密/绝密各图数值、来源与备注；不含普通大坝。 |
| `data/strategy.json` | 当前策略：DerGame 表价格/估值、DFLoadout 交叉核对、单枪、省钱/多带出、实用背包池、头盔、缓冲线。 |
| `data/sources/market-table-2026-12-29.json` | 本轮规范化价格+战备表（820 条有价有值，源自报 19:36:32；抓取 19:43–19:44）。 |
| `data/sources/dergame-2026-12-29.json`、`dergame-attachments-2026-12-29.json`、`dergame-missing-parts-2026-12-29.json` | 本轮原始响应（基础装备、九类配件、按名称补查）。 |
| `data/sources/orzice-containers-2026-12-29.json` | 仅 14 件合规胸挂/背包格数与负面属性；不采用价格。 |
| `data/sources/frontier-2026-12-29.json` | 实用布局池每个档位的完整“花费—格数”前沿（含中间候选的逐件来源）。 |
| `data/sources/compatibility-used-2026-12-29.json` | 本轮入选的枪×配件兼容核对摘录与数据集版本。 |
| `data/sources/*-2026-12-25.json` / `frontier-v3-2026-12-25.json` | 上一版价格/估值/前沿历史证据；不再用于现方案。 |
| `tools/build.mjs` | 校验方案数据（含 `readiness`），重算逐行/合计差值并重新生成 `client.js`。 |
| `docs/UPDATE.zh.md`、`docs/UPDATE.en.md` | 更新与迁移说明。 |
| `docs/LOGIC.zh.md` | 卡战备思路、数据表口径、计算与实现逻辑。 |
| `locale/*.json` | 插件管理器的中英文标题和描述。 |
| `icon.svg` | 原始清单与已购硬币图标。 |

## 生命周期

入口与主页面分别注册在现有槽位 `sidebar.panellist` 与 `main` 中，共用包名前缀的 id。禁用或卸载插件会移除这个入口、页面和它自己的样式与文字资源，不会改动其他插件、页面或对话；仅当当前选中的正是本插件页面时，卸载才会返回对话。仅切换离开本页面不会删除数据。

## English summary

A persistent, removable DSH page for a Delta Force loadout purchase guide, opened from the left sidebar entry **Loadout purchase guide**. A page-level **更新时间 / Updated** line and a manual **更新数据 / Update data** button sit at the top right. Clicking that button asks the same-origin Host endpoint to fetch the latest DerGame tabular market data, recalculate all plans under the bundled compatibility/container catalog, and replace the saved guide; it is the only network path and nothing runs automatically. While running the button is disabled with a rotating glyph; success reports green status, failure explains why and keeps all previous data. The **2026-12-29 table-source update** takes `value.new` and `combat_value` from DerGame's tabular API responses instead of paging all 819 Orzice live listings. Plans keep the existing preferences: no armor, a damaged hearing headset, purple chest rig, blue/purple practical backpacks, exactly one strong gun, two endpoints per threshold (lowest cost and maximum practical carry capacity 45 cells). There are 2 modes, 10 plans and 81 purchase steps; each plan shows purchase item, readiness value, price, signed difference (readiness − price) and totals. On first open the page reads any refreshed saved guide through the Host; if unavailable it falls back to the snapshot compiled into `client.js`. Requirements and strategy are in `data/requirements.json` and `data/strategy.json`; inspect `market-table-2026-12-29.json` for this round's table. Run `node tools/build.mjs` after editing the guide and sync the installed copy.
