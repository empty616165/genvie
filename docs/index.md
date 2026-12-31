# 造境 · 文档权威层级与 AI 索引

本索引用于防止不同 AI 模型与协作者在接手时因文档杂乱而失真。查阅时按 **Tier 0 → Tier 1 → Tier 2 → Tier 3** 优先级采信，低层级文档不能覆盖高层级事实。

## Tier 0：代码与自动化守卫

- 实际代码与配置：`backend/`、`web/`、`yingce-agent/`、`docker-compose*.yml`
- 后端分层静态守卫：`backend/internal/architecture_test.go`
- 推送前统一验证脚本：`scripts/verify-before-push.mjs`

## Tier 1：协作总纲与设计规范

- [AGENTS.md](../AGENTS.md)：AI 协作总纲、仓库边界、工程纪律与部署工作流
- [UI 设计系统](plans/ui-design-system.mdx)：三层 Token、视觉与交互约束
- [AI 审美批改与插件系统](content/docs/plugins/plugin-system.mdx)：协议插件、权限与运行时边界

## Tier 2：现行专题与事实文档

### 部署与开发

- [在线更新与安全回退](content/docs/backend/system-update.mdx)
- [本地开发](content/docs/backend/local-development.mdx)
- [任务运行时稳定性](content/docs/backend/task-runtime-stability.mdx)

### 后端与数据

- [HTTP API 合同](content/docs/backend/http-api.mdx)
- [后端数据库](content/docs/backend/backend-database.mdx)
- [代码功能地图](content/docs/backend/code-map.mdx)
- [渠道、模板与批量配置](content/docs/backend/channel-configuration.mdx)
- [请求协议](content/docs/backend/request-protocols.mdx)
- [官方视频协议](content/docs/backend/official-video-protocols.mdx)
- [视频 Token 计费](content/docs/backend/video-token-billing.mdx)
- [图片用量计费](content/docs/backend/image-usage-billing.mdx)
- [积分奖励](content/docs/backend/credit-rewards.mdx)
- [更新公告](content/docs/backend/update-announcements.mdx)
- [画布操作同步](content/docs/backend/canvas-operations-sync.mdx)
- [相对深度视频](content/docs/backend/video-depth.mdx)

### Agent、模型与语音

- [Agent MCP](content/docs/backend/agent-mcp.mdx)
- [Agent Prompt 策略](content/docs/backend/agent-prompt-policy.mdx)
- [画布 Agent 外观](content/docs/backend/canvas-agent-appearance.mdx)
- [电商 Agent 与知识库](content/docs/backend/ecommerce-agent.mdx)
- [MiniMax H3 图像](content/docs/backend/minimax-h3-image.mdx)
- [MiniMax Speech](content/docs/backend/minimax-speech.mdx)
- [火山方舟 Seed-Audio](content/docs/backend/volcengine-ark-audio.mdx)
- [EvoLink Seed-Audio](content/docs/backend/evolink-seed-audio.mdx)
- [百炼 HappyWan 视频](content/docs/backend/bailian-happywan-video.mdx)
- [百炼 MiniMax 视频](content/docs/backend/bailian-minimax-video.mdx)
- [New API 渠道配置](content/docs/backend/newapi-channel-2.mdx)
- [微信登录](content/docs/backend/wechat-login.mdx)
- [技能策展](content/docs/backend/skill-curation.mdx)
- [画布音频分离](content/docs/canvas/audio-stem.mdx)
- [姿势库](content/docs/canvas/pose-library.mdx)

### 产品、插件与本地连接

- [功能清单](content/docs/overview/features.mdx)
- [灵感内容更新](content/docs/overview/inspiration-content.mdx)
- [电商平台规则](content/docs/overview/ecommerce-platform-rules.mdx)
- [本地连接与 CLI / Agent 接入](content/docs/overview/bridge-cli.mdx)
- [AI 审美批改画布插件](content/docs/plugins/ai-art-critique.mdx)
- [支付插件运行时](content/docs/plugins/payment-plugin-runtime.mdx)
- [插件入口与可见范围](content/docs/plugins/plugin-surfaces.mdx)
- [待测试清单](content/docs/progress/pending-test.mdx)

## Tier 3：专项设计与架构决策

### 设计合同

- [管理后台 UI 与布局规范](design/admin-ui-design-standard.md)
- [管理后台 PC 视觉回归基线](design/admin-ui-visual-regression-baseline.md)
- [团队空间、积分划拨与素材共享](design/team-workspace-design.md)
- [资源访问与 OSS/CDN 分发架构](design/resource-delivery-architecture.md)
- [画布批量生成一致性治理](design/canvas-consistency-repair.mdx)
- [画布节点可读性](design/canvas-node-visual-contrast.mdx)
- [画布浮动控件](design/canvas-floating-controls.mdx)
- [站点及外观与皮肤主题](design/site-appearance-and-skins.mdx)
- [UI 皮肤库架构](design/ui-skin-library.mdx)
- [工作区外壳设计](design/workspace-shell-design.mdx)
- [用户诊断包](design/user-diagnostic-bundle.mdx)
- [yingce-bridge 多设备本地执行架构](design/yingce-bridge-architecture.md)

### 架构决策与计划

- [ADR-0008：自研 UI 组件层与 AntD 替换](adr/0008-ui-component-layer-antd-replacement.md)
- [ADR-0009：媒体产出模型与选用模型分开记录](adr/0009-produced-model-separate-from-selection.md)
- [ADR-0055：图片参数合同](adr/0055-image-parameter-contract.md)
- [UI Kit 实施计划](plans/ui-kit-rollout-plan.mdx)
- [UI 设计系统](plans/ui-design-system.mdx)
