# NFB-X · Quantumult X 纯订阅版

两个独立的分流开关，分别拦截 X 统计请求和 Google IMA 请求。无需 JS、MitM 或自定义策略组。**本订阅无法删除 X 时间线或评论区内的推广推文。**

**[一键添加两项订阅][both]**　·　[只添加 X 统计][analytics]　·　[只添加共享 IMA][ima]

| 分流资源 | 精确匹配的域名 | 导入默认值 | 手动订阅 |
|---|---|---|---|
| X 统计拦截 | `analytics.x.com` | 开启 | [Raw 地址][raw-analytics] |
| X 共享 IMA | `imasdk.googleapis.com` | 关闭 | [Raw 地址][raw-ima] |

规则对所有应用和网页生效。X 统计拦截可能影响统计页面。Google IMA 是多个应用共用的视频广告服务，如遇视频播放异常，请先关闭 **X 共享 IMA**。

## 安装与首次刷新

1. 在 iPhone 或 iPad 上选择组合导入或单项导入，在 Quantumult X 中核对资源名称和开关后保存。已有相同地址时无需重复添加。使用旧版脚本的用户请先看[迁移说明](#从本地版迁移)。
2. 使用分流模式，在分流资源列表中分别控制两个开关。**首次开启某一项后，若该资源还没有本地缓存，请手动更新这一项。** 实测中，开关已开启但规则尚未下载时，该域名仍按原有策略分流。
3. 确认已开启的资源下载成功，每份列表各有一条 `host` 规则。共享 IMA 默认关闭，首次启用时再检查它的缓存即可。

一键导入使用 QX 的 [add-resource](https://github.com/crossutility/Quantumult-X/blob/master/url-scheme.md)，保留已有资源。两份订阅都指向本仓库的 `main` 分支，更新内容随 QX 刷新远程资源同步。

若链接未唤起 QX，可在 Safari 中重试，或长按上表的 Raw 地址复制链接，在分流资源中逐条添加。手动添加时请按表设置开关，保留规则内的 `reject` 策略，无需资源解析器。导入链接已设置 `inserted-resource=true`，手动添加时也请确保这两条规则优先于覆盖 `x.com` 或 `googleapis.com` 的通用分流规则。

## 独立开关实测

在 iPhone 的 Quantumult X 中逐项切换订阅，并读取两个域名实际匹配的分流规则。四种组合均通过。

| X 统计拦截 | X 共享 IMA | `analytics.x.com` | `imasdk.googleapis.com` |
|---|---|---|---|
| 关 | 关 | 原分流 | 原分流 |
| 关 | 开 | 原分流 | 拦截 |
| 开 | 开 | 拦截 | 拦截 |
| 开 | 关 | 拦截 | 原分流 |

“原分流”表示该订阅不再接管请求，其他规则仍可能拦截该域名。测试验证了两个开关可独立控制规则匹配，未测量广告减少量。

## 从本地版迁移

备份当前配置，添加订阅并刷新已启用的资源。对照 [旧版配置片段](./NFB-X.snippet)，在同一次编辑中移除以下五行，保留其他规则和策略组。

- `[filter_local]` 中分别指向 `NFB-X统计` 和 `NFB-共享IMA` 的两条 `host` 规则。
- `[policy]` 中定义这两个策略组的两条 `static` 配置。
- `[task_local]` 中引用 `NFB-X.js` 的一条交互任务。

仅暂停旧版总开关仍会留下本地分流规则。移除上述条目并保存后，直接在分流资源列表里控制两项订阅即可。纯订阅版不需要运行旧版总开关。

[both]: https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22filter_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-Analytics.list%2C%20tag%3DX%20%E7%BB%9F%E8%AE%A1%E6%8B%A6%E6%88%AA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dtrue%22%2C%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-IMA.list%2C%20tag%3DX%20%E5%85%B1%E4%BA%AB%20IMA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dfalse%22%5D%7D
[analytics]: https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22filter_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-Analytics.list%2C%20tag%3DX%20%E7%BB%9F%E8%AE%A1%E6%8B%A6%E6%88%AA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dtrue%22%5D%7D
[ima]: https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22filter_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-IMA.list%2C%20tag%3DX%20%E5%85%B1%E4%BA%AB%20IMA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dfalse%22%5D%7D
[raw-analytics]: https://raw.githubusercontent.com/yuxiqg/Quantumult-X/main/X/X-Analytics.list
[raw-ima]: https://raw.githubusercontent.com/yuxiqg/Quantumult-X/main/X/X-IMA.list

---

<details>
<summary>旧版备份 · NFB-X 1.0 本地脚本版（与纯订阅版二选一）</summary>

为 X（Twitter）提供两个独立的域名拦截开关，支持一键暂停和恢复。无需开启 MitM 或 HTTP 抓取。

| 策略组 | 精确匹配的域名 | 初始选择 | 放行策略组 |
|---|---|---|---|
| NFB-X统计 | `analytics.x.com` | 拦截 | `Twitter` |
| NFB-共享IMA | `imasdk.googleapis.com` | 放行 | `OpenAI` |

**适用范围**  
规则按域名生效，影响设备上访问这些域名的所有应用。共享 IMA 默认放行，以免影响其他应用的视频播放。此插件不处理时间线推广推文、Grok 或底栏，不能保证可见广告减少。

### 本地版安装

1. 确认现有配置里有 `Twitter` 和 `OpenAI` 两个策略组。它们是这份配置使用的放行策略名。如果使用其他自定义策略组，请同步修改 [NFB-X.js](NFB-X.js) 中对应的 `normal` 值和 [NFB-X.snippet](NFB-X.snippet) 中的候选策略名。
2. 把 `NFB-X.js` 保存到 Quantumult X 当前使用的 Scripts 目录中，保留文件名。
3. 将 `NFB-X.snippet` 的三段内容分别合并到配置的同名区段。两行 `host` 放在 `[filter_local]` 顶部。已有区段无需重复写标题。请勿将片段作为完整配置或重写订阅导入。
4. 使用分流模式，在策略页确认出现两个 NFB 组。

### 本地版使用

- **独立切换**　在策略页选择 `reject` 开启拦截，选择对应的放行策略组关闭拦截。其他广告规则仍独立生效。
- **暂停与恢复**　隧道运行时，在节点菜单中运行 **NFB 总开关**。任一项已开启时，脚本记住当前组合并暂停两项。两项都关闭时，再运行即可恢复上次保存的组合。首次没有记录时仅启用 X 统计拦截。
- **只读检查**　在脚本编辑器或 MCP 中测试只输出当前状态。脚本不读取请求正文，不发送网络请求，仅将开关组合保存在本地偏好项 `nfb.x.restore.v1`。

### 本地版移除

在同一次编辑中移除本插件的两行 `host`、两行 `static` 和一行 `event-interaction`，保存配置后即可移除 Scripts 目录中的 `NFB-X.js`。保留原有策略组和其他规则。

</details>
