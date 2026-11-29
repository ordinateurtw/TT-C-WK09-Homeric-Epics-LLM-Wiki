# 知識庫日誌

尚未執行資料匯入。

## 2026-11-29｜WP04 第一批正式匯入

- 動作：依人工核准匯入 RAW-001《伊利亞德》（The Iliad）BOOK I。原始文獻為 `raw/iliad-butler.txt`，Samuel Butler 英譯，The Internet Classics Archive 電子文本。
- 批次識別：`RAW-001 / BOOK I / fc21e00ad915b70868be3bcb5643f2d69f144307b0a92a08b4da212fcdf0b056`。
- 新增 29 份正式筆記：人物及神祇 17、事件 6、地點 3、組織及群體 3。更新既有正式筆記 0 份，更新索引 1 份，追加本日誌 1 份。
- 略過：兩份 TEST 筆記、RAW-001 其他卷次及 RAW-002 的敘事內容。失敗項目 0。
- 驗收：29 份 YAML 均可解析，無重複標題或別名衝突。154 個正式筆記間連結構成 77 組互連，無失效連結或孤立頁；每頁至少 3 個連結。95 處英文定位短語均可在 BOOK I 找到。索引 29 筆與正式筆記逐一對應。
- 雜湊複核：兩份 TXT 的 SHA-256 與匯入前一致。RAW-002 為 `aada118f45f5bf070ea7f6f1dc2cf8dab4ef369ef2ef5cb5aa646098be9f7d11`。
- 待查證：第一卷 `the the anger`、`him ing bustling` 的確切字樣，以及克律塞的現代地理定位。筆記保留 `draft` 狀態等待人工複核。


## 2026-11-29｜Graph View v1.1 正式部署（D04-4、D04-5、D04-6、D05）

- 依 RAW-001《伊利亞德》BOOK I 的敘事作用完成 29 個正式節點分級。L1 6 個、L2 16 個、L3 7 個。正式映射為 `1/100/20`、`2/155/53`、`3/200/80`（級別／權重／尺寸）。
- 更新正式筆記 26 份，3 份 PoC 筆記驗證符合規格。更新工作手冊 1 份、範本 4 份並追加本日誌 1 份。新增正式節點 0 個。備份為專案根目錄的 `.graph-view-v1.1-before.zip`。
- RAW-001 `iliad-butler.txt` SHA-256 為 `fc21e00ad915b70868be3bcb5643f2d69f144307b0a92a08b4da212fcdf0b056`。RAW-002 `odyssey-butler.txt` SHA-256 為 `aada118f45f5bf070ea7f6f1dc2cf8dab4ef369ef2ef5cb5aa646098be9f7d11`。兩者前後一致。
- 驗收 PASS。29 份正式筆記、154 條知識連結、95 處英文定位短語、29 筆索引。無斷鏈及重複節點，YAML、JSON 皆可解析。圖譜過濾、五類色碼、第三方外掛與 TEST 筆記通過雜湊比對。人工複核 HOLD。
