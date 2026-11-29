# 荷馬史詩 LLM Wiki

**TT-C-WK10｜TAICA 生成式 AI｜Batch 02**

本作業以荷馬史詩示範如何由生成式 AI 協助整理文獻、建立可查證的繁體中文知識庫，再以 Obsidian 瀏覽實體、事件與關聯。本階段的正式匯入範圍為 Samuel Butler 英譯《伊利亞德》第一至第五卷。

## 目前成果

- 92 份正式知識筆記及 92 筆索引，包含 33 位人類角色、15 個神祇節點、24 個事件、13 個地點及 7 個組織或群體。
- 594 條正式筆記間的 Wikilinks，構成 297 組雙向關聯。
- 371 處英文原文定位短語，保留來源 ID、作品及卷次。驗收未發現失效連結或重複節點。

從 [知識庫索引](wiki/index.md) 開始。Obsidian 用於閱讀筆記、反向連結與圖譜。Codex CLI 協助核對來源、匯入知識、維護索引與執行驗收。[AGENTS.md](AGENTS.md) 定義人工核准、來源引用、別名合併、原檔保護及 Graph View 工作規範。

## Graph View v1.1

| 分類 | 色碼 |
|---|---|
| 人物 human | `#527CC5` |
| 神祇 deity | `#9061ED` |
| 事件 event | `#16877D` |
| 地點 location | `#D9A441` |
| 組織 organization | `#8492A6` |

| 等級 | `importance_level` | `importance_weight` | `node_size` |
|---|---:|---:|---:|
| L1 補充節點 | 1 | 100（100%） | 20 |
| L2 重要節點 | 2 | 155（155%） | 53 |
| L3 核心節點 | 3 | 200（200%） | 80 |

分級依核准底本中的敘事作用與因果關係判定。百分比表示重要性權重相對於 L1 的比例。Graph View 的實際畫面尺寸由 Obsidian 渲染。

## 專案結構

| 路徑 | 用途 |
|---|---|
| `wiki/characters/` | 人物與神祇 |
| `wiki/events/`、`wiki/locations/`、`wiki/organizations/` | 事件、地點、組織與群體 |
| `wiki/index.md`、`wiki/log.md` | 正式索引與匯入紀錄 |
| `templates/` | 四類筆記範本及別名對照 |
| `raw/SOURCES.md` | 原始文獻來源、版本與 SHA-256 |
| `.obsidian/` | 可攜式 Vault 設定及 Graph View 分組 |
| `tests/` | 匯入與 HTML 驗收紀錄、來源矩陣及本機測試 |
| `docs/` | 十頁離線教學簡報與本機資源 |
| `assets/`、`pages/` | 附件與後續網頁的預留目錄 |

## 在 Obsidian 開啟

1. 在 GitHub Repository 的 **Code → Download ZIP** 下載並解壓縮，或用 Git 複製此 Repository。
2. 在 Obsidian 選擇 **Open folder as vault**，開啟含 `AGENTS.md` 的專案根目錄。
3. 開啟 `wiki/index.md` 瀏覽筆記，或開啟全域 Graph View 查看五類配色。
4. 若要重現三級尺寸，在 Obsidian 的 **設定 → 社群外掛 → 瀏覽** 搜尋 **Custom Node Size**，安裝並啟用。開啟一個全域 Graph View 後，外掛讀取筆記的 `node_size`。本專案測試使用 1.0.0，外掛本體由使用者在自己的 Vault 安裝。[Obsidian 外掛頁](https://community.obsidian.md/plugins/custom-node-size)

## 原始文獻與使用範圍

底本為 The Internet Classics Archive 提供的荷馬（Homer）作品、Samuel Butler 英譯電子文本。RAW-001 為《伊利亞德》，RAW-002 為《奧德賽》，各含 24 卷。本批次匯入 RAW-001 第二至第五卷，保留第一卷既有成果。

需要核對引文時，可從來源頁下載其純文字版本，放到本機 `raw/`，並用 `shasum -a 256 raw/*.txt` 與清冊比對。若雜湊不同，應保留差異並查證版本，再進行引用或匯入。公開交付包含來源清冊與英文定位短語，兩份 TXT 全文保留於本機。來源站允許教育用途的文本散布，商業及其他非教育用途須依來源站權利說明取得許可。[來源清冊](raw/SOURCES.md) · [《伊利亞德》](https://classics.mit.edu/Homer/iliad.html) · [《奧德賽》](https://classics.mit.edu/Homer/odyssey.html) · [來源站使用許可](https://classics.mit.edu/Help/permissions.html)

## 工作包狀態

| 狀態 | 工作 |
|---|---|
| 已完成 | WP02 底本取得與本機驗收、WP04《伊利亞德》第一卷正式匯入、Graph View v1.1 五類配色與三級映射設定 |
| 已完成 | WP05 Batch 02，《伊利亞德》第二至第五卷增量匯入 |
| 待驗收 | Graph View 畫面人工複核、問答引用驗收 |
| 已完成 | WP06／WP07 十頁 HTML、來源矩陣與本機靜態驗收、WK10 交付文件 |
| 待驗收 | HTML 真實瀏覽器及 GitHub Pages 公開網址 |

匯入與圖譜部署紀錄請見 [Wiki 日誌](wiki/log.md)。

教學素材與驗收見 [WK10 批次匯入報告](tests/wk10-ingestion-report.md)。


## 教學簡報與作業交付

用瀏覽器直接開啟 [docs/index.html](docs/index.html)。可用上一頁、下一頁、左右方向鍵或簡報目錄，展開每頁來源核對 Wiki 及英文短語。

《伊利亞德》第一至第五卷分別對應 ING-001 至 ING-005。課程作業編號為 TT-C-WK10，既有遠端 Repository 名稱保留 WK09 識別。

- [工作流程與 Mermaid 圖](WORKFLOW.md)
- [實作反思](REFLECTION.md)
- [來源追溯矩陣](tests/wk10-traceability.md)
- [HTML 驗收紀錄](tests/wk10-html-acceptance.md)
- [正式作業繳交稿](SUBMISSION-WK10.md)

GitHub Pages 待授權後由 main 的 /docs 發布。資產採相對路徑，公開版的 Wiki 及來源文件會指向 GitHub Repository。發布後仍須實際檢查網址、鍵盤導覽、全螢幕、手機版與來源連結。 [預定網址](https://ordinateurtw.github.io/TT-C-WK09-Homeric-Epics-LLM-Wiki/)
