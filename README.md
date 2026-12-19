# Composer Studio for DeepSeek Harness

本地 DSH bundle，在发送框内增加项目感知的提示词优化和边说边显示的实时听写。

## 功能

- **优化提示词**：点击发送框工具栏的「优化提示词」。`index.js` 注册同源、默认需要认证的 `POST /api/local/composer-studio/optimize`；它从当前 Session 解析工作区，收集精简的目录/清单/README、Git 状态与最近对话，再调用当前 DSH 默认模型改写草稿。只修改草稿，不会发送消息；优化期间草稿被改动时不会覆盖。含引用/命令的草稿会被拒绝优化以避免破坏结构；优化后提供「恢复原文」入口。
- **实时听写**：复用 DSH 自带的语音设置、识别 Provider、语言与设备选择。录音时浏览器以 16 kHz PCM 采样，约每 1.7 秒把短音频块提交给同一 `speech.transcribe` 服务，在输入框活动栏中实时显示不断增长的字幕；停止时再提交完整录音，以完整识别结果写入草稿。实时字幕在停止前不会写入草稿，所以不会误发送半句话；取消/失焦只丢弃本次听写。

## 组合方式

- `dsh.bundle.patch` 禁用原 `ui-voice-input` 行并插入本 bundle 的 Host 插件。
- `client.js` 基于 DSH 0.3.0-rc.4 的 MIT 语音输入客户端构建：保留原有设置页、安装引导与错误分类，用 `StudioVoiceInput` 替换录音控制，并新增 `StudioPromptOptimizer`。
- 实时字幕使用当前配置的识别服务。云端识别按音频时长计费，分块加最终完整识别会比一次性识别使用更多音频时长；静音块不会发送。
- 停止时如果完整识别失败或返回空，界面会把实时字幕作为待确认文字显示并提示，不会静默当成功写入；用户可手动插入或重新录音。
- 优化失败、超时或输出达到长度上限时保留原稿并显示对应提示；不会静默覆盖。

## 文件

- `index.js`：Host 端项目上下文采集、模型调用和同源优化路由。
- `client.js`：浏览器端 bundle（由 `src/build-client.cjs` 生成）。
- `src/studio-client-injected.js`：可读的客户端新增代码。
- `cordis.patch.yml`：bundle 补丁。
- `docs/DETAIL.md`：插件详情页。

## 从 Git 安装到另一台电脑

仓库地址：<https://github.com/jp18363992110-hue/dsh-composer-studio>

前置条件：

- 目标电脑的 DSH 版本与 `^0.3.0-rc.4` 兼容；`client.js` 是从 DSH 0.3.0-rc.4 的语音客户端生成的。
- 先在 DSH 的插件页启用内置的“语音输入”Bundle（`@deepseek-ai/dsh-experimental-voice-input-bundle`），提供语音 Provider、设置页和 `speech.transcribe`。
- macOS 上需要授予 DSH 麦克风权限；使用云端识别时需要登录 DeepSeek 或配置 API key，使用 SenseVoice 本地识别时需要在语音插件页下载模型。

在目标电脑的终端中执行（profile 名通常是 `desktop`，Web CLI 可能是 `web`）：

```bash
dsh plugin --profile desktop add github:jp18363992110-hue/dsh-composer-studio
```

固定到某个提交的安装方式：

```bash
dsh plugin --profile desktop add github:jp18363992110-hue/dsh-composer-studio#<完整提交SHA>
```

也可以让 DSH Agent 调用 `plugin_manager` 的 `install_bundle`，传入相同的 Git spec 作为 `target`。安装会自动启用 bundle；如果当前 DSH 启用了 HMR，通常无需重启。若语音输入仍在，确认 `ui-voice-input` 已被本插件的 `cordis.patch.yml` 替换，并允许麦克风权限。

## 重建客户端

客户端产物由 DSH 0.3.0-rc.4 自带的 `@deepseek-ai/dsh-experimental-client-ui-voice-input/lib/client.js` 派生。安装该 DSH 版本后，将原始产物放到 `src/voice-client.original.js`，然后：

```powershell
node src/build-client.cjs
```

构建脚本会校验每个替换锚点；DSH 升级导致 bundle 结构变化时会明确失败，不会静默生成坏包。
