# EAT 互动页面

这是一个可直接部署到 GitHub Pages 的静态网页项目。

## 文件结构

```text
github-deploy/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    ├── images/
    │   ├── frame-15.png
    │   ├── random-food-result.jpg
    │   ├── reselect-page.jpg
    │   └── share-panel.jpg
    └── svg/
        ├── frame-14.svg
        └── group-10.svg
```

## 本地预览

直接打开 `index.html` 即可预览。

## 部署到 GitHub Pages

1. 新建一个 GitHub 仓库。
2. 解压 ZIP，将 `github-deploy` 目录中的全部文件和 `assets` 文件夹上传到仓库根目录；不要只上传 ZIP 或单独的 HTML。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. 分支选择 `main`，目录选择 `/ (root)`，然后保存。
6. 等待 GitHub Pages 完成部署后访问生成的网址。

## 页面交互

- 首页上下两排卡片反向循环滚动。
- 三个心情选项可自由切换，当前选中项为黄色。
- 选择任意心情选项后点击“帮我选”，进入米线结果页。
- 结果页支持“重选”和“分享”界面。
- 相关页面均提供返回或关闭入口。
