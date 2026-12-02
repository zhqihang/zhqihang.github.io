# 启航

个人站点：中文技术笔记与随笔。线上地址 <https://zhqihang.github.io>。

## 结构

```
config/_default/     站点配置（菜单、参数、URL、Markdown 渲染）
content/tech/        技术板块
content/essay/       随笔板块
content/page/        独立页面：关于、项目、归档、搜索
assets/              头像、favicon、自定义样式与图标
themes/              Stack 主题（vendored，版本 v4.0.3）
docs/adr/            架构决策记录
GLOSSARY.md          站点词汇表
```

## 本地开发

需要两样东西（版本以 `.github/workflows/deploy.yml` 为准）：

- Hugo 0.171.0（[官方发布页](https://github.com/gohugoio/hugo/releases)，非 extended 版本即可）
- Dart Sass 1.108.2（Hugo 0.171 起 SCSS 编译依赖它，独立二进制，不需要 Node）

```bash
hugo server
```

打开 <http://localhost:1313>。

## 写作

```bash
hugo new content tech/my-note/index.md
```

- 文章放在 `content/tech/` 或 `content/essay/` 下，用 page bundle（每篇一个目录，图片放同目录）
- 草稿加 `draft: true`，`hugo server -D` 可预览草稿
- URL 规则：文章 `/tech/<slug>/`、`/essay/<slug>/`；独立页面 `/<slug>/`

## 发布

仓库必须命名为 `zhqihang.github.io` 才能占用根地址（见 `docs/adr/0002-serve-at-pages-root.md`）。推送到 `main` 即触发 `.github/workflows/deploy.yml`：Hugo 构建 → GitHub Pages 发布。首次部署需要在仓库 Settings → Pages 中把 Source 设为 GitHub Actions。

## 评论

giscus，评论存在本仓库的 GitHub Discussions 里。仓库必须是公开的，且 Discussions 已开启，并在 <https://github.com/apps/giscus> 安装 giscus App。

## 许可

- 站点内容（文章、图片）版权归作者所有
- `themes/hugo-theme-stack/` 是 Stack 主题，GPL-3.0，版权归 Jimmy Cai
