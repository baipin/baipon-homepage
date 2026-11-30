# baipon-homepage

静态多语言入口网站，正式域名为 https://baipon.com。

简体中文首页保留在 /，项目页保留在 /projects.html。其他语言位于 /en/、/zh-TW/、/yue-HK/、/id/、/ja/ 和 /ko/，各自有 projects.html。语言由网址决定，不根据 localStorage 自动改写或重定向。

## 修改内容

- 项目顺序、链接、封面及运行状态：data/projects.json。
- 七种语言的所有文案（含项目标题、说明及语言名称）：data/translations.json。
- 页面布局：scripts/templates/index.html 和 scripts/templates/projects.html。
- 项目使用稳定的 i18nKey，对应翻译中的 pN_title 和 pN_desc；没有独立的中英文项目文案副本。

修改后使用 Node.js 22 执行：

~~~sh
node scripts/build-localized.cjs
node scripts/build-localized.cjs --check
node scripts/verify-localized.cjs
~~~

将源文件和生成的 HTML、sitemap.xml、robots.txt 一起提交。静态托管无需运行 Node.js；所有项目文字已写入 HTML，不依赖 JavaScript 翻译。GitHub Actions 会检查生成文件和各语言页面是否一致。

每个页面包含独立 canonical、完整互相对应的 hreflang（含 x-default）、本地化标题、描述、Open Graph 及项目结构化数据。廣東話页面的 HTML lang 为 yue-HK，搜索引擎的 hreflang 使用 zh-HK，以符合其语言代码要求。

本地预览请从仓库根目录启动 HTTP 服务，例如 python -m http.server 8000，再打开 http://localhost:8000/。不要直接使用 file:// 打开页面。

语言选择使用 MDUI 2 的 Material Design 下拉菜单与单选菜单项，当前语言以勾选状态标记。各项保留独立语言页面链接；禁用 JavaScript 时显示普通语言链接作为后备。
