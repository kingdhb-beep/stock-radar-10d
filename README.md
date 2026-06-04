# 美股10日新闻预判雷达

这是一个静态原型站，页面会读取本目录里的行情 JSON 文件，不需要后端服务即可部署。

## 本地运行

```bash
npm run update:data
npm run serve
```

打开 `http://localhost:4173/`。

## 外网部署

把这个目录上传到 GitHub 仓库，并启用 GitHub Pages。仓库使用 `main` 分支后，`.github/workflows/static-site.yml` 会自动部署静态网站。

自动更新时间：北京时间每天 02:00、10:00、16:00、21:00。

## 注意

当前行情来自 Yahoo Finance chart 公共接口，可能存在延迟。实际下单前必须以券商实时行情为准。本工具只用于研究和记录，不构成投资建议。
