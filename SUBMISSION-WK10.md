# 【學校】【學號】【系級】【姓名】認識荷馬史詩：伊利亞德第一至第五卷

## 一、LLM Wiki 主題與簡短介紹

我以 Samuel Butler 英譯《伊利亞德》第一至第五卷建立繁體中文知識庫。Obsidian 用於查閱筆記和圖譜，Codex CLI 依 AGENTS.md 協助整理文獻、合併別名、保留引文及驗收。教學簡報讓初學者沿著五卷敘事理解英雄、榮譽與戰爭。

## 二、LLM Wiki 連結或成果

本次作業為 **TT-C-WK10**，沿用名稱含 WK09 的 [GitHub Repository](https://github.com/ordinateurtw/TT-C-WK09-Homeric-Epics-LLM-Wiki)。本機有 92 份正式筆記、594 條有向知識連結、297 組雙向關聯及 371 處英文定位短語。五個匯入單元同屬《伊利亞德》。[Wiki 索引](wiki/index.md) · [匯入日誌](wiki/log.md)

## 三、教學 HTML 簡報連結

[GitHub Pages 預定網址](https://ordinateurtw.github.io/TT-C-WK09-Homeric-Epics-LLM-Wiki/)，待部署驗收。可先在瀏覽器開啟 [本機十頁簡報](docs/index.html)。

## 四、Loop／Graph 流程

人工核准範圍 → 核對底本與卷次 → 辨識實體並匯入 Wiki → 查詢 Wiki → 逐項對照教學主張與來源 → 生成 HTML → 驗收。Wiki 品質失敗回到實體辨識，來源對不上回到檢索與整理，HTML 功能失敗回到生成。逐卷留證可防止跨卷誤引，生成前檢查可減少返工。[流程圖與重試規格](WORKFLOW.md)

## 五、一次實際執行或檢查紀錄

Batch 02 讓筆記由 29 增至 92，連結由 154 增至 594，定位短語由 95 增至 371。第四卷三處草稿短語在寫入前查回原文並修正。Batch 03 核對 44 筆追溯紀錄，完成靜態與模擬 DOM 驗證。真實瀏覽器與公開網站仍待驗收。[匯入報告](tests/wk10-ingestion-report.md) · [HTML 驗收](tests/wk10-html-acceptance.md)

## 六、反思

現有紀錄不足以計算各節點錯誤率。最具體的資料錯誤是第四卷引文定位。我把檢查移到寫入及生成之前，逐項比對主張、卷次、原文短語與圖譜邊。後續仍須在真實瀏覽器驗證版面與操作，並核對公開網站。[完整反思](REFLECTION.md)
