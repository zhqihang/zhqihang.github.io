# 站点发布在 GitHub Pages 根地址

新站占用 `https://zhqihang.github.io` 根地址，而不是 `/kane-blog` 子路径。GitHub 只允许名为 `<用户名>.github.io` 的仓库占用根地址，所以本地仓库 `kane-blog` 将被改名为 `zhqihang.github.io`；旧的根站仓库先改名为归档仓库并停用 Pages（不直接删除，保留回滚可能）。

**Considered Options**

- 发布在 `/kane-blog` 子路径：可以保留仓库名 `kane-blog`，但个人站的 URL 是门面，子路径没必要。
- 以后绑定自定义域名：两种方案届时都会变成域名根路径，URL 差异只在过渡期存在，因此不构成反对理由。

**Consequences**

- 仓库改名后，克隆地址与本地目录名会与仓库名不一致，属于已知的小摩擦。
- 旧站内容先归档再清理，等新站上线验证通过后才删除，避免出现"博客打不开"的空窗。
