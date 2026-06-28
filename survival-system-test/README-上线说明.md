# 高中生生存系统检测｜上线说明

这是一个纯前端静态网站，包含 `index.html`、`styles.css`、`app.js`。上线后不需要服务器数据库，多人可以同时访问、答题、生成结果和海报。

## 最快上线方式：Netlify

1. 打开 https://app.netlify.com/drop
2. 把整个 `survival-system-test` 文件夹，或压缩包 `survival-system-test-online.zip` 拖进去。
3. 等待上传完成，Netlify 会给出一个公开网址。
4. 把这个网址发给同学即可。

## Vercel

1. 打开 https://vercel.com/new
2. 选择上传或导入这个文件夹。
3. Framework Preset 选择 `Other`。
4. Build Command 留空，Output Directory 填 `.`。
5. 部署完成后复制公开网址。

## GitHub Pages

1. 新建一个 GitHub 仓库。
2. 上传本文件夹内所有文件。
3. 打开仓库 Settings -> Pages。
4. Source 选择 `Deploy from a branch`，Branch 选择 `main` 和 `/root`。
5. 保存后等待生成公开网址。

## 注意

- 不要只上传 `index.html`，必须连同 `styles.css` 和 `app.js` 一起上传。
- 如果后续修改题目、文案或样式，重新上传覆盖即可。
- 本测试仅供娱乐，不保存用户数据。
