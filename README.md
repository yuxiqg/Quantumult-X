# Quantumult X 插件索引

按软件查找插件。点击软件名称查看功能说明、单项订阅和迁移步骤，或在装有 Quantumult X 的设备上点「一键导入」。

| 软件 | 插件 | 功能 | 类型 | 安装 |
| --- | --- | --- | --- | --- |
| [X（Twitter）](./X/README.md) | NFB-X | 独立控制 X 统计和 Google IMA 请求拦截 | 分流订阅 · 无需 MitM | [一键导入][x-all] |

<!-- 维护约定：每新增一个软件目录，在上表同步添加插件条目，核对说明页与导入链接。 -->

## X（Twitter）

| 单项订阅 | 拦截域名 | 导入默认值 |
| --- | --- | --- |
| [X 统计拦截][x-analytics] | `analytics.x.com` | 开启 |
| [共享 IMA 拦截][x-ima] | `imasdk.googleapis.com` | 关闭 |

**适用范围**　两项规则按域名生效，无法移除时间线或评论区的推广推文。共享 IMA 可能影响其他应用的视频播放，建议按需开启。

- **首次使用**　组合导入或单项导入任选一种。保存后，在分流资源列表中分别控制开关。若已开启的资源还没有缓存，请手动刷新该项。
- **旧版用户**　请先查看[本地脚本版迁移步骤](./X/README.md#从本地版迁移)，避免旧规则继续生效。
- **手动添加**　若导入链接未唤起 Quantumult X，可复制 [X 统计规则][x-raw-analytics] 或 [共享 IMA 规则][x-raw-ima] 的原始地址，逐条添加到分流资源。

[x-all]: https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22filter_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-Analytics.list%2C%20tag%3DX%20%E7%BB%9F%E8%AE%A1%E6%8B%A6%E6%88%AA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dtrue%22%2C%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-IMA.list%2C%20tag%3DX%20%E5%85%B1%E4%BA%AB%20IMA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dfalse%22%5D%7D
[x-analytics]: https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22filter_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-Analytics.list%2C%20tag%3DX%20%E7%BB%9F%E8%AE%A1%E6%8B%A6%E6%88%AA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dtrue%22%5D%7D
[x-ima]: https://quantumult.app/x/open-app/add-resource?remote-resource=%7B%22filter_remote%22%3A%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fyuxiqg%2FQuantumult-X%2Fmain%2FX%2FX-IMA.list%2C%20tag%3DX%20%E5%85%B1%E4%BA%AB%20IMA%2C%20inserted-resource%3Dtrue%2C%20enabled%3Dfalse%22%5D%7D
[x-raw-analytics]: https://raw.githubusercontent.com/yuxiqg/Quantumult-X/main/X/X-Analytics.list
[x-raw-ima]: https://raw.githubusercontent.com/yuxiqg/Quantumult-X/main/X/X-IMA.list
