# NFB-X · X（Twitter）分流订阅

两项订阅可独立开关，无需脚本、MitM 或自定义策略组。**无法移除时间线或评论区的推广推文。**

**[一键导入两项订阅][both]**

| 单项导入 | 精确匹配域名 | 默认状态 | 手动订阅 |
| --- | --- | --- | --- |
| [X 统计拦截][analytics] | `analytics.x.com` | 开启 | [Raw 地址][raw-analytics] |
| [X 共享 IMA][ima] | `imasdk.googleapis.com` | 关闭 | [Raw 地址][raw-ima] |

规则对所有应用和网页生效。拦截 X 统计可能影响统计页面。Google IMA 由多个应用共用，如遇视频播放异常，请先关闭「X 共享 IMA」。

## 安装与开关

1. 选择组合或单项导入，在 Quantumult X 中核对开关后保存。已有相同订阅时无需重复添加。
2. 使用分流模式，在分流资源列表中分别切换两项订阅。首次启用某一项时，若尚无缓存，请手动刷新，确认该资源已加载一条 `host` 规则。

若导入链接未唤起 Quantumult X，可复制表中的 Raw 地址，逐条添加到分流资源。按表设置开关，保留规则中的 `reject` 策略，并将其排在匹配 `x.com` 或 `googleapis.com` 的通用规则之前。

已在 iPhone 上验证四种开关组合均按预期匹配分流规则，未测量广告减少量。

## 从本地版迁移

备份配置并导入订阅后，在同一次编辑中移除 `[filter_local]` 中指向 `NFB-X统计` 和 `NFB-共享IMA` 的两条 `host` 规则、`[policy]` 中对应的两条 `static` 配置，以及 `[task_local]` 中引用 `NFB-X.js` 的交互任务。仅暂停旧版总开关仍会保留本地规则。

[both]: https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22filter_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-Analytics.list%2C%20tag%3DX%20%E7%BB%9F%E8%AE%A1%E6%8B%A6%E6%88%AA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dtrue%22%2C%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-IMA.list%2C%20tag%3DX%20%E5%85%B1%E4%BA%AB%20IMA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dfalse%22%5D%7D
[analytics]: https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22filter_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-Analytics.list%2C%20tag%3DX%20%E7%BB%9F%E8%AE%A1%E6%8B%A6%E6%88%AA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dtrue%22%5D%7D
[ima]: https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22filter_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-IMA.list%2C%20tag%3DX%20%E5%85%B1%E4%BA%AB%20IMA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dfalse%22%5D%7D
[raw-analytics]: https://raw.githubusercontent.com/yuxiqg/Quantumult-X/main/X/X-Analytics.list
[raw-ima]: https://raw.githubusercontent.com/yuxiqg/Quantumult-X/main/X/X-IMA.list
