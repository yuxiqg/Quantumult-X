// NFB-X 1.0 | Quantumult X | 仅控制配套的两个分流策略组。
// 在 QX 策略页分别选择 reject（拦截）或原策略（放行）。
// 在节点菜单运行「NFB 总开关」可暂停两项，再点一次恢复。
// 编辑器和 MCP 的测试执行仅检查状态。无网络请求、证书或定时任务。
(async function () {
  "use strict";
  const groups = [
    {key: "NFB-X统计", normal: "Twitter", label: "X 统计"},
    {key: "NFB-共享IMA", normal: "OpenAI", label: "Google IMA（跨应用）"}
  ];
  const names = groups.map(g => g.key);
  const pref = "nfb.x.restore.v1";
  const interactive = $environment.executor === "event-interaction";
  const show = (title, message) => {
    if (interactive) return $done({title, message});
    console.log(title + " | " + message);
    return $done();
  };
  async function call(action, content) {
    const cmd = {action};
    if (content !== undefined) cmd.content = content;
    const res = await $configuration.sendMessage(cmd);
    if (!res || res.error || !res.ret) throw new Error("请检查 QX 策略组及运行状态");
    return res.ret;
  }
  function read(routes) {
    return groups.map(g => {
      const v = routes[g.key] && routes[g.key][1];
      if (v !== "reject" && v !== g.normal) throw new Error("策略组选择异常，请检查 " + g.key);
      return v === "reject" ? "1" : "0";
    }).join("");
  }
  function summary(bits) {
    return groups.map((g, i) => g.label + (bits[i] === "1" ? "  已拦截" : "  按 " + g.normal + " 分流")).join("\n");
  }
  let changing = false;
  try {
    const mode = await call("get_running_mode");
    if (mode.running_mode !== "filter") return show("NFB 未切换", "请先将 QX 切换到分流模式。");
    const defs = await call("get_customized_policy", names.concat(groups.map(g => g.normal)));
    for (const g of groups) {
      const d = defs[g.key];
      if (!defs[g.normal] || !d || d.type !== "static" || !Array.isArray(d.candidates) ||
          !d.candidates.includes("reject") || !d.candidates.includes(g.normal)) {
        return show("NFB 配置待检查", "请核对 " + g.key + " 和 " + g.normal + "，并安装配套分流片段。");
      }
    }
    const before = read(await call("get_policy_state"));
    if (!interactive) return show("NFB 只读检查", summary(before));
    const pausing = before !== "00";
    const saved = $prefs.valueForKey(pref);
    // 首次启用只拦截 X 统计。共享 SDK 需用户主动选过才会恢复拦截。
    const next = pausing ? "00" : (typeof saved === "string" && /^(10|01|11)$/.test(saved) ? saved : "10");
    if (pausing && !$prefs.setValueForKey(before, pref)) {
      return show("NFB 未切换", "无法保存当前组合，两个开关保持原样。");
    }
    const choices = {};
    groups.forEach((g, i) => {
      if (before[i] !== next[i]) choices[g.key] = next[i] === "1" ? "reject" : g.normal;
    });
    changing = true;
    await call("set_policy_state", choices);
    const after = read(await call("get_policy_state"));
    if (after !== next) return show("NFB 切换未完全生效", summary(after) + "\n请在策略页核对。");
    return show(pausing ? "NFB 已暂停" : "NFB 已启用", summary(after));
  } catch (_) {
    return show("NFB 检查失败", changing ? "请在策略页核对两个 NFB 组的实际选择。" : "未发出切换请求，请核对配套配置和 QX 版本。");
  }
})();
