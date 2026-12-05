# news-collector

每 30 分钟用 GitHub Actions 抓取金十数据 (Jin10 MCP) 和 MarketWatch (RSS)，按天存成 Markdown。

```
data/jin10/YYYY-MM-DD.md         快讯 (flash) + 文章 (news)
data/marketWatch/YYYY-MM-DD.md   Top Stories
```

日期按每条新闻的发布时间归档，默认时区 America/Toronto，最新在上。

## 设置

1. 在 GitHub 准备好 repo（抓取内容版权归原网站；public repo 会公开这些内容）。
2. 把本目录所有文件 push 上去（包括隐藏的 `.github/` 和 `.gitignore`）：

   ```bash
   git init -b main
   git add .
   git commit -m "init news collector"
   git remote add origin git@github.com:<你的用户名>/<repo名>.git
   git push -u origin main
   ```

3. 到 https://mcp.jin10.com/app/ 登录并创建 MCP Token。
4. repo → Settings → Secrets and variables → Actions → New repository secret，名称 `JIN10_MCP_TOKEN`。
5. repo → Actions → collect-news → Run workflow，手动跑一次确认。

如果 push 步骤报 403：Settings → Actions → General → Workflow permissions 选 "Read and write permissions"。

## 定时触发 (cron-job.org)

GitHub 的 `schedule` 触发不稳定，改由 https://console.cron-job.org 每 30 分钟调用一次 `workflow_dispatch`。

1. 创建 fine-grained token（https://github.com/settings/personal-access-tokens/new）：只选本 repo，Repository permissions → Actions: Read and write。
2. 在 cron-job.org 新建任务：
   - URL: `https://api.github.com/repos/WilliamLoveSoccer/FinancialMarketNews/actions/workflows/collect.yml/dispatches`
   - Schedule: 每 30 分钟
   - Method: `POST`
   - Headers: `Authorization: Bearer <token>`、`Accept: application/vnd.github+json`、`X-GitHub-Api-Version: 2026-03-10`、`Content-Type: application/json`
   - Body: `{"ref":"main"}`
3. Test run 返回 200（旧版 API 为 204）即成功。

token 只保存在 cron-job.org，不要写进本 repo。token 到期后需要更换。

## 本地运行

```bash
npm ci
JIN10_MCP_TOKEN=xxx npm run collect
npm test
```

## 可调参数（环境变量，加在 workflow 的 `env:` 下）

| 变量 | 默认 | 说明 |
| --- | --- | --- |
| `NEWS_TIME_ZONE` | `America/Toronto` | 分天和显示时间用的时区；想按北京时间用 `Asia/Shanghai`（建议在积累数据前决定） |
| `LOOKBACK_HOURS` | `12` | 没碰到已保存内容时，最多往回翻多久 |
| `JIN10_FLASH_MAX_PAGES` | `20` | 每次快讯最多翻页数（每页约 20 条） |
| `JIN10_NEWS_MAX_PAGES` | `3` | 每次文章最多翻页数 |
| `JIN10_REQUEST_DELAY_MS` | `3000` | 两次 Jin10 请求之间的间隔（毫秒） |

增加 MarketWatch feed：改 `src/sources/marketwatch.ts` 里的 `FEEDS`。

## 行为

- 去重依据是 md 文件里的 `<!-- item ... -->` 标记，请不要删除这些注释。
- 一个来源失败时，另一个照常保存，本次 run 显示为失败。
- 某一页抓取失败时，该批次整体不保存，下次重试。
- 第一次运行时快讯可能触发 page cap warning，属正常。
