# 來源清冊

| ID | 作品 | 作者 | 譯者 | 版本 | 檔內標示的來源網址 | 本機檔名 | 編碼 | 卷數 | 檔案大小（位元組） | SHA-256 | 驗收狀態 |
|---|---|---|---|---|---|---|---|---|---:|---|---|
| RAW-001 | The Iliad（《伊利亞德》） | Homer（荷馬，依檔首署名） | Samuel Butler | The Internet Classics Archive 英譯電子文本。翻譯初版年份及電子文本修訂日期待查證。 | [檔首所載網址](http://classics.mit.edu//Homer/iliad.html) | iliad-butler.txt | US-ASCII | 24（I–XXIV） | 808297 | `fc21e00ad915b70868be3bcb5643f2d69f144307b0a92a08b4da212fcdf0b056` | PASS（本機可讀、卷次結構及雜湊）；HOLD（逐段完整性與文字異常待查證） |
| RAW-002 | The Odyssey（《奧德賽》） | Homer（荷馬，依檔首署名） | Samuel Butler | The Internet Classics Archive 英譯電子文本。翻譯初版年份及電子文本修訂日期待查證。 | [檔首所載網址](http://classics.mit.edu//Homer/odyssey.html) | odyssey-butler.txt | US-ASCII | 24（I–XXIV） | 611299 | `aada118f45f5bf070ea7f6f1dc2cf8dab4ef369ef2ef5cb5aa646098be9f7d11` | PASS（本機可讀、卷次結構及雜湊）；HOLD（逐段完整性與文字異常待查證） |

兩檔檔首均明列 `By Homer` 及 `Translated by Samuel Butler`，並標示由 The Internet Classics Archive 提供。網址依檔首登錄，網站現況及實際下載路徑待查證。檔尾的 1994–2000 為網站呈現版權聲明。保留原檔版權聲明，公開前依發布地與版本核對權利。

兩檔均可全檔嚴格解碼為 ASCII。每檔各有 24 個連續且唯一的卷標題、24 段非空且互異的卷正文，以及第 XXIV 卷後的 `THE END` 和版權附記。檢查卷末與收尾時，未發現缺卷、整卷重複或明顯的檔尾截斷。卷內是否有局部缺字、漏段或重複段落，仍待依可靠版本逐段查證。

- RAW-001 第一卷可見 `the the anger` 和 `him ing bustling` 等文字異常。
- RAW-002 第三卷以逗號接到第四卷開頭，句意可跨卷銜接。第四卷開頭另有 `Lacedaemon them where` 和 `the of abode Menelaus` 等文字異常，成因待查證。
