# TT-C-WK10｜Batch 03 HTML 驗收

執行地點為原始專案目錄，時間為 2026-11-29（UTC+08:00）。以本機檔案為準，公開網址待部署驗收。

## 實際執行指令與證據

| 編號 | 時間 | 方法及指令 | 實際結果 |
|---|---|---|---|
| T01 | 17:27～17:31 | `node --check docs/assets/slides.js` | 結束碼 0。 |
| T02 | 17:28～17:31 | `node tests/wk10-html-behavior.test.cjs` | 按鈕、左右鍵、分頁狀態、目錄、URL 深連結、返回、全螢幕成功與拒絕分支、列印狀態和 Pages 連結改寫全部通過模擬 DOM 測試。 |
| T03 | 17:30～17:31 | `python3 tests/wk10-html-static.py` | 10 頁、37 個教學內容項、44 筆追溯紀錄、57 次英文位置引用、5 個子圖節點及 4 組關聯。結構、本機相對路徑、兩份 TXT 雜湊通過。 |
| T04 | 17:20～17:31 | `python3 /tmp/wk10-verify.py`、`LC_ALL=C shasum -a 256 -c /tmp/wk10-b03-sha` | 基準與完成後均為 92 筆、594 條、371 處。卷別 95／112／41／39／84。兩份 TXT 及 graph.json 比對成功。 |
| T05 | 17:25～17:27 | `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --disable-background-networking --no-first-run --user-data-dir=/tmp/wk10-chrome-profile --remote-debugging-port=9229 about:blank`。重試指令為 `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-sandbox --disable-gpu --disable-background-networking --no-first-run --user-data-dir=/tmp/wk10-chrome-profile-test --remote-debugging-port=9229 about:blank` | Chrome 158 兩次均以 134 結束，未載入頁面。電腦操作介面另回報原生服務啟動失敗、瀏覽器存取主機不可用，因此無真實瀏覽器截圖。 |
| T06 | 17:31 | Python 逐檔重新計算 SHA-256，與 `/tmp/wk10-b03-protected.json` 的預檢快照比對 | 113 個受檢檔案中 112 個一致。唯一差異為受忽略的個人設定 `.obsidian/workspace.json`。本批寫入指令未修改該檔，保留當下狀態。 |

生成前以 `python3 /tmp/wk10-teach.py` 逐項檢查 Wiki 卷別區段、英文短語與子圖關聯。第二版校稿將第五卷敘事證據補進封面第一項、將帕里斯雙名證據補進第三卷，並將時間軸用語改為「停止參戰」。另於成品規劃中發現 Pages 以 `/docs` 為發布根目錄，超出該目錄的 Wiki 相對連結在公開站無法直接對應，故加入 GitHub 主機名分支改寫，模擬回歸已通過。這些是校稿及相容性改善。瀏覽器啟動問題重試 1 次後維持 HOLD，其他靜態及模擬測試沒有未修復失敗。

## Batch 04｜使用者人工瀏覽驗收

使用者回報八項本機瀏覽測試正常：HTML 首頁顯示、上一頁／下一頁、左右方向鍵、頁碼、目錄及跳轉、來源展開、縮小視窗後閱讀、全螢幕。這些結果來自使用者人工測試。Batch 03 的自動化紀錄仍見 T01～T06。

本次將 QA-05～09、QA-13 更新為 PASS。縮小視窗的結果已記錄，實際手機裝置相容性仍為 HOLD。桌面列印預覽及 16:9 畫面尚未獨立確認，因此 QA-12 保留 HOLD。GitHub Pages 公開網址仍待部署驗收。

## QA-01～QA-20

各列採上表的實際指令及時間。對需真實瀏覽器的項目，模擬證據與人工複測分開記錄。

| QA | 預期 | 實際證據 | 結果 |
|---|---|---|---|
| 01 HTML 存在 | 入口可讀 | T03 讀取 docs/index.html，使用者確認首頁正常顯示 | PASS |
| 02 頁數 | 恰有十頁 | T03 解析十個唯一且依序的段落 | PASS |
| 03 HTML 結構 | 必要結構、標籤配對、ID 可定位 | T03 驗證宣告、堆疊、屬性、片段與 ARIA 參照 | PASS |
| 04 JS 語法 | 解析成功 | T01 結束碼 0 | PASS |
| 05 上一頁／下一頁 | 依序切換且邊界停住 | T02 模擬通過，使用者確認上一頁及下一頁正常 | PASS |
| 06 左右鍵 | 向前及向後切換 | T02 模擬通過，使用者確認左右方向鍵正常 | PASS |
| 07 頁碼 | 首頁 1/10，末頁 10/10 | T02 模擬通過，使用者確認頁碼正確 | PASS |
| 08 目錄與跳轉 | 可跳指定頁及直接開啟片段 | T02 模擬跳頁及深連結通過，使用者確認目錄及跳轉正常 | PASS |
| 09 引用顯示 | 每頁可展開 Wiki、卷次及短語 | T03 驗證十個展開元件及 57 次英文引用，使用者確認可以展開 | PASS |
| 10 本機資源 | 相對資產、內鏈、片段皆有效 | T03 所有本機目標存在，無遠端資產載入 | PASS |
| 11 手機版 | 窄視窗可閱讀、無橫向捲動 | T03 確認媒體查詢，使用者確認縮小視窗仍可閱讀，實際手機待驗 | HOLD |
| 12 桌面版 | 以 16:9 為主且內容可讀，列印可展開來源 | 使用者確認首頁正常，T03 確認比例及列印規則，16:9 畫面及列印預覽待驗 | HOLD |
| 13 全螢幕 | 支援時進出，不支援或遭拒時可繼續閱讀 | T02 降級分支通過，使用者確認全螢幕功能正常 | PASS |
| 14 主張追溯 | Wiki、短語、卷次及圖譜邊皆正確 | T03 加上生成前逐項比對。44 筆對照全數通過 | PASS |
| 15 範圍 | 僅 RAW-001 BOOK I～V | T03 逐引用驗證卷別及排除字樣 | PASS |
| 16 HOLD 排除 | 待查證或校勘事項不進入教學主張 | 生成前依清單審查，T03 檢查高風險字樣 | PASS |
| 17 原資料保護 | Wiki、原檔及圖譜配置一致 | T04、T06，正式筆記、索引、原文與 graph.json 均一致 | PASS |
| 18 公開資料 | 資產無機密、登入需求及完整底本 | T03 憑證、路徑、外部載入與忽略規則檢查，正式交付白名單排除全文 | PASS |
| 19 靜態相容 | /docs 可靜態發布，Wiki 連結可改寫 | T02 主機名分支通過，T03 資產路徑通過。此項為本機相容性檢查 | PASS |
| 20 公開瀏覽 | Pages 網址實際可載入並操作 | 本輪未部署，未測公開網址 | HOLD |

總計 **PASS 17、HOLD 3、FAIL 0**。

## 人工複測

1. 在桌面瀏覽器直接開啟 `docs/index.html`。從第 1 頁用按鈕向前、方向鍵向後，從目錄跳到第 10 頁，確認頁碼、按鈕邊界、來源展開與本機 Wiki 連結。
2. 在桌面展示並開啟列印預覽。核對十頁標題、引用及第 9 頁子圖可辨識。以約 390 px 寬的手機視窗重看第 1、6、9、10 頁，再切換全螢幕，確認版面無水平溢出，遭拒時仍可操作。
3. 待核准部署後再開啟 Pages 預定網址。複查資產、首末頁及至少一條指向 GitHub 的 Wiki 來源，完成 QA-20 後再填正式網址。

## 下一階段交付白名單

- Batch 03 成品與文件：`docs/.nojekyll`、`docs/index.html`、`docs/assets/slides.css`、`docs/assets/slides.js`、`WORKFLOW.md`、`REFLECTION.md`、`SUBMISSION-WK10.md`、`README.md`、`AGENTS.md`、`tests/wk10-traceability.md`、`tests/wk10-html-acceptance.md`、`tests/wk10-html-behavior.test.cjs`、`tests/wk10-html-static.py`。
- 必要既有資料：`.gitignore`、`wiki/index.md`、`wiki/log.md`、四個正式筆記目錄中的 92 份 Markdown、`raw/SOURCES.md`、`tests/acceptance.md`、`tests/wk10-ingestion-report.md`、`templates/` 的四類範本及別名表。共用 Vault 檔案只列 `.obsidian/{app,appearance,core-plugins,graph,templates}.json`。
- 兩份底本全文、TEST、工作區、外掛、啟用清單、下載腳本、備份、暫存、系統檔及憑證維持排除。公開前將六項作業稿的個人欄位維持佔位，個人資料只填於課程作業區。
