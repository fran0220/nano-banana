<div align="center">
<img width="2816" height="1536" alt="演示截图 | Demo Screenshot" src="https://github.com/user-attachments/assets/0800046e-71aa-4dee-93a6-731b9f914a35" />



# Nano Bananary ｜ 香蕉超市 ｜ ZHO

> 简介（中文）
>
> Nano Bananary 是一个基于 Gemini 图像模型的创作小工具。上传图片，选择玩法（或自定义提示词），即可进行单步生成、局部蒙版编辑、双图输入（如姿势迁移）以及两步链式上色。每次生成的结果都可以一键作为下一次输入，支持历史记录复用与下载，以及并排/滑块/拼接对比图导出。界面默认简体中文，并可在右上角切换中英文。

> Overview (English)
>
> Nano Bananary is a playful image editing and generation tool powered by Gemini. Upload an image, pick a preset (or write your own prompt), and create with single‑step generation, local mask editing, dual‑image inputs (e.g., pose transfer), and a two‑step coloring workflow. Each output can be chained as the next input. History, downloads, and side‑by‑side/slider/stitched comparisons are built‑in. UI defaults to Simplified Chinese with a language toggle.



<img width="1251" height="2051" alt="玩法卡片 | Preset Gallery" src="https://github.com/user-attachments/assets/6b1fc8a2-e86b-403b-be21-97eb2ff65034" />



<img width="1556" height="1086" alt="结果视图 | Result View" src="https://github.com/user-attachments/assets/23953d15-8ebb-4574-bbc9-74b44b79f341" />


</div>


## 无需提示词，丝滑衔接 ｜ Prompt‑free Chaining



https://github.com/user-attachments/assets/39976fe1-fafe-4ecf-94b2-5f6053f92c7f



✅各种玩法一键生成，无需提示词，支持局部涂选、连续编辑：

1⃣选择用法

2⃣上传图片

3⃣点击生成/局部涂选

4⃣直接发送到新玩法中继续


## 核心功能 ｜ Key Features

- 无需提示词的玩法选择，支持局部涂选与连续编辑。
- 结果一键“用作输入”，自然形成创作链条。
- 多图输入（如姿势参考）与两步法（线稿→上色）。
- 并排/滑块/拼接对比视图与下载。
- 历史记录复用与下载。

Key Features (EN)
- Prompt‑free preset selection with local mask editing.
- One‑click “Use as Input” for seamless chaining.
- Dual‑image inputs (e.g., pose reference) and a two‑step pipeline.
- Side‑by‑side/slider/stitched comparisons with download.
- History reuse and downloads.



https://github.com/user-attachments/assets/ca1cc851-ccca-44c6-b3f4-138b0650c0f9



<img width="1664" height="1248" alt="对比拼接示例 | Stitched Comparison Example" src="https://github.com/user-attachments/assets/6260a835-8404-4772-a152-303d10ab9551" />


<img width="1392" height="1280" alt="滑块对比示例 | Slider Comparison Example" src="https://github.com/user-attachments/assets/5cb573dc-78dd-4c5c-8194-9172af94d65d" />



<img width="2048" height="2507" alt="玩法卡图 | Preset Poster" src="https://github.com/user-attachments/assets/a4dd528c-e0a6-4a52-844c-ff0c28d0c99c" />



## Online ｜ 在线体验

- AI Studio: https://ai.studio/apps/drive/1JknFrFFdiOm7FIA8MLOJa_vtJN2g24c1


## Run Locally ｜ 本地运行

- 依赖｜Prerequisites: Node.js

1) 安装依赖｜Install dependencies:
   `npm install`
2) 设置 API Key｜Set `GEMINI_API_KEY` in [.env.local](.env.local)
3) 启动开发服｜Run the app:
   `npm run dev`

注意｜Note:
- 该项目为纯前端直连模型，浏览器可见的密钥存在泄露风险。建议通过后端代理/短期令牌，或为密钥设置严格的域名/IP 限制与配额。
- The project calls the model directly from the client; consider a backend proxy or tight key restrictions to mitigate exposure risk.




## 更新日志 ｜ Changelog

- 2025-09-06

  - 功能更新：增加历史记录功能，方便直接使用已生成的图像作为输入。
  - 玩法更新：已将我的[🍌提示词库](https://github.com/ZHO-ZHO-ZHO/ZHO-nano-banana-Creation)的主要玩法更新上去。

  - Update: Added history panel to reuse outputs as inputs.
  - Presets: Synced most presets from my [🍌 prompt library](https://github.com/ZHO-ZHO-ZHO/ZHO-nano-banana-Creation).


- 2025-09-05

  - 配色更新：Black & Orange。
  - 新增功能：
    1) 放大预览；
    2) 横置对比 + 一键下载；
    3) 滑块对比；
    4) 自定义提示词模块。

  - Theme: Black & Orange.
  - New: Zoom preview; side-by-side comparison + direct download; slider comparison; custom prompt module.


- 2025-08-28

  - 创建项目 / Project created.
  

## Stars 

[![Star History Chart](https://api.star-history.com/svg?repos=ZHO-ZHO-ZHO/Nano-Bananary&type=Date)](https://star-history.com/#ZHO-ZHO-ZHO/Nano-Bananary&Date)


## 关于我 | About me

📬 **联系我**：
- 邮箱：zhozho3965@gmail.com
  

🔗 **社交媒体**：
- 个人页：[-Zho-](https://jike.city/zho)
- Bilibili：[我的B站主页](https://space.bilibili.com/484366804)
- X（Twitter）：[我的Twitter](https://twitter.com/ZHO_ZHO_ZHO)
- 小红书：[我的小红书主页](https://www.xiaohongshu.com/user/profile/63f11530000000001001e0c8?xhsshare=CopyLink&appuid=63f11530000000001001e0c8&apptime=1690528872)

💡 **支持我**：
- B站：[B站充电](https://space.bilibili.com/484366804)
- 爱发电：[为我充电](https://afdian.com/a/ZHOZHO)


## Credits

[Gemini 2.5 Flash Image](https://gemini.google.com/app)
