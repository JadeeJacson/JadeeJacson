<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/boot.png">
  <img src="assets/boot.gif" width="100%" alt="Jadee Jacson · Independent Developer · AI Agents + Games">
</picture>

<p align="right"><strong>中文</strong> · <a href="https://github.com/JadeeJacson/JadeeJacson/blob/main/README.en.md">English</a></p>

## Hi, I'm Jadee 👋

我学人工智能，喜欢做自己会用的工具，也喜欢做游戏。最近我在测 Agent 完成一项任务到底要花多少 Token。我还把预算耗尽、上下文塞满、周五还得赶发布的场景做成了游戏。

我正在找第一份 **AI Agent 开发**方向的工作。想聊项目、交流实验结果，或者告诉我游戏哪里太难了，欢迎到对应仓库开 Issue。

## Projects

<table>
<tr>
<td width="33%" valign="top">
<a href="https://github.com/JadeeJacson/token-efficiency-agent"><img src="assets/memory.png" width="100%" alt=""><br><strong>Token Efficiency Agent</strong></a>
<p>把失败、重试和辅助调用都算进去，比较每次成功交付的成本。</p>
</td>
<td width="33%" valign="top">
<a href="https://github.com/JadeeJacson/AgentGuard"><img src="assets/guard.png" width="100%" alt=""><br><strong>AgentGuard</strong></a>
<p>给 Python Agent 的工具调用加上权限检查、人工审批和交付核验。</p>
</td>
<td width="33%" valign="top">
<a href="https://github.com/JadeeJacson/fund-research-assistant"><img src="assets/fund.png" width="100%" alt=""><br><strong>基金仓位决策台</strong></a>
<p>在本地复核持仓。规则给出复核原因，AI 负责解释，决策留给自己。</p>
</td>
</tr>
</table>

**Agent 中断后，恢复任务需要读回多少记忆？** 在一组包含 512 条设置的恢复实验中，我比较了全量加载和按需读取。在 48 对独立测试任务中，按需读取通过了全部 48 题，每次成功交付的模型费用比全量加载低 82.25%。

[实验设计与适用范围](https://github.com/JadeeJacson/token-efficiency-agent/blob/main/docs/research/rm512-closeout.md) · [原始数据](https://github.com/JadeeJacson/token-efficiency-agent/blob/main/docs/research/evidence/rm512.csv)

## Arcade

<table>
<tr>
<td width="33%" valign="top">
<a href="https://github.com/JadeeJacson/token-run"><img src="assets/token.png" width="100%" alt=""><br><strong>Token 燃烧模拟器</strong></a>
<p>在预算和上下文耗尽前，赶上周五 17:59 的发布。</p>
</td>
<td width="33%" valign="top">
<a href="https://github.com/JadeeJacson/black-ice-protocol"><img src="assets/ice.png" width="100%" alt=""><br><strong>黑冰协议</strong></a>
<p>躲过追兵，撑到 AI 内核上传完毕。<br><a href="https://jadeejacson.github.io/black-ice-protocol/">在线玩 ↗</a></p>
</td>
<td width="33%" valign="top">
<a href="https://github.com/JadeeJacson/zero-day"><img src="assets/zero.png" width="100%" alt=""><br><strong>零日</strong></a>
<p>组合卡牌破解节点，用人性换取义体。<br><a href="https://jadeejacson.github.io/zero-day/">在线玩 ↗</a></p>
</td>
</tr>
</table>

## Contribution Quest

过去 26 周的 GitHub 贡献日历也是一张地图。每格代表一天，贡献越多，地块越高。小机器人用 A* 找路，中途还要打碎三块砖才能过闸。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/quest.png">
  <img src="assets/quest.gif" width="100%" alt="机器人在立体贡献日历上寻路、打砖块、抵达终点">
</picture>

[动画源码](https://github.com/JadeeJacson/JadeeJacson/blob/main/scripts/render.mjs) · [地图数据](https://github.com/JadeeJacson/JadeeJacson/blob/main/assets/calendar.json) · [静态画面](https://github.com/JadeeJacson/JadeeJacson/blob/main/assets/quest.png)
