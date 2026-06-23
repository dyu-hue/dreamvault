# DreamVault MVP

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

## .env.local

```bash
NEXT_PUBLIC_SUPABASE_URL=你的 Supabase Project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的 Supabase anon public key
DEEPSEEK_API_KEY=你的 DeepSeek API Key
```

## Supabase SQL

见 `supabase.sql`，在 Supabase SQL Editor 中执行。

## 功能范围

已完成：

- Supabase Auth 邮箱登录/注册
- Supabase Auth Google 登录入口
- 创建梦境
- 梦境列表，最新记录优先
- 梦境详情
- 编辑梦境
- 删除梦境，带确认框
- 首页统计：总梦境数、连续记录天数、最长连续记录天数
- 时间轴页面
- 保存后自动调用 DeepSeek 生成结构化梦境分析
- 梦境详情展示摘要、情绪、关键词、洞察和建议
- 洞察页统计真实高频情绪和关键词

未完成：

- 语音转文字
- 社区
- 付费功能
- 搜索、标签、导出等后续版本功能
