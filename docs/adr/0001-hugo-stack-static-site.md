# 用 Hugo + Stack 主题生成静态站点

站点用 Hugo 生成静态 HTML，主题用 `hugo-theme-stack`，Markdown 源文与代码一起放在 Git 仓库里，GitHub Actions 在 push 到 `main` 时构建并发布到 GitHub Pages。选 Hugo 是因为它是单个二进制文件、不依赖 Node，不存在 lockfile 腐烂的问题，构建是秒级的；选 Stack 是因为它自带中文界面、暗色模式、搜索、目录、标签和相关文章，而这些正是这个站需要的全部功能。内容始终是仓库里的 Markdown，随时可以换生成器离开。

**Considered Options**

- Hexo + Butterfly：用户此前两次搭建都用的这套，主题成熟、零学习成本；但两次都只把构建产物提交进了 Git、源码丢失，且 Node 依赖与插件生态有老化风险。
- Astro：改样式最灵活、最现代；但生态变动快、面向中文博客的现成主题少。
- 托管平台（Notion 类）：省事，但内容与样式都被平台锁定，不符合"自己掌控"的目标。
