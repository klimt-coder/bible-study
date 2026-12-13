# 教會聖經學習網站 · 零基礎免費上線與長期更新教學

這份指南專為 **沒有架站經驗的新手** 撰寫。我們選用全球最穩定且完全免費的 **GitHub Pages** 來放置網站，不但免租伺服器、沒有廣告、手機與電腦都能快速打開，也非常適合您往後長期更新主題！

---

## 網站資料夾結構（先認識您電腦裡的檔案）

您的網站放在電腦的 `e:\klimt\Antigravity\html\`，結構非常單純：

```text
html/
├── index.html                  ← 網站主畫面（簡單樸素，自動讀取主題清單）
├── topics.js                   ← ⭐ 主題清單總表（新增/修改主題都改這裡）
├── assets/
│   └── site.css                ← 共用外觀樣式
├── topics/
│   ├── paul-journeys/
│   │   └── index.html          ← 主題一：保羅宣教旅程（已完成）
│   └── coming-soon.html        ← 籌備中主題的共用預告頁
└── DEPLOY_GUIDE.md             ← 您現在看到的教學檔
```

---

## 第一階段：免費把網站放到網路上（只需做一次！）

我們使用 **GitHub（免費帳號）＋ GitHub Desktop（全按鈕介面，不用背指令）**，共四個簡單步驟：

### 步驟 1：申請一個免費的 GitHub 帳號
1. 用瀏覽器打開 https://github.com/signup
2. 輸入您的 **Email**、設定 **密碼** 與 **使用者名稱 (Username)**（建議用好記的英文小寫，例如 `grace-church` 或 `bible-notes`，以後網站網址會長得像 `https://您的帳號.github.io/bible-study/`）。
3. 到 Email 信箱收驗證碼完成註冊（如果跳出付費方案，選免費的 **Free** 即可）。

### 步驟 2：安裝 GitHub Desktop（以後一鍵更新網頁的小幫手）
1. 打開 https://desktop.github.com/ 下載 Windows 版並安裝。
2. 安裝好打開後，點 **Sign in to GitHub.com**，登入剛才註冊的帳號。

### 步驟 3：把電腦裡的網站資料夾上傳到 GitHub
1. 在 GitHub Desktop 左上角選單點 **File → Add local repository...**
2. 選擇資料夾：`e:\klimt\Antigravity\html`
3. 如果畫面提示「這個資料夾還不是 repository，要建立一個嗎？(create a repository)」，請點 **create a repository**：
   - **Name（專案名稱）**：輸入英文，例如 `bible-study`（這會成為網址的後半段）
   - 其他維持預設，點 **Create Repository**。
4. 接著點上方藍色的 **Publish repository（發布到 GitHub）**：
   - ⚠️ **重要**：把 **「Keep this code private（保持私密）」的勾勾取消**（因為免費版 GitHub Pages 需要設為公開 Public，教會弟兄姊妹才打得開）。
   - 點 **Publish repository**，等待幾秒鐘就上傳完成了！

### 步驟 4：打開網站開關（啟用 GitHub Pages）
1. 打開瀏覽器登入 https://github.com ，點進剛才上傳的 `bible-study` 專案。
2. 點上方分頁列最右邊的 **Settings（設定）**。
3. 在左側選單找到並點擊 **Pages**。
4. 在 **Build and deployment → Branch** 處：
   - 把 `None` 改成 **`main`**（旁邊保持 `/ (root)`）
   - 點 **Save（儲存）**。
5. 等待約 **1～2 分鐘** 重新整理網頁，上方就會出現一行綠色字：
   > **Your site is live at `https://您的帳號.github.io/bible-study/`**

🎉 **大功告成！** 把這個網址複製貼到教會 LINE 群組或做成 QR Code，弟兄姊妹用手機或電腦點下去就能直接閱讀！

---

## 第二階段：以後長期編輯與更新網站（只要 30 秒！）

未來每當您跟我一起討論新增了一個新主題（例如「耶穌的腳蹤」或「耶穌的比喻」），或是修改了任何錯字：

1. 我們會直接在您電腦的 `e:\klimt\Antigravity\html\` 把新主題做好、並更新 `topics.js`。
2. 您只要打開 **GitHub Desktop**：
   - 左側會自動列出這次修改了哪些檔案。
   - 在左下角 Summary 格子隨便寫一句紀錄（例如：`新增耶穌的比喻主題` 或 `更新保羅故事內容`）。
   - 點藍色的 **Commit to main** 按鈕。
   - 再點上方的 **Push origin** 按鈕。
3. 等約 **1 分鐘**，教會的公開網站就會自動變成最新版！原本發給弟兄姊妹的網址完全不用改！

---

## 未來擴充新主題的規則（給您與未來的我們參考）

1. **獨立資料夾**：每個新主題都放在 `topics/主題英文名/index.html`（例如 `topics/jesus-footsteps/index.html`），彼此獨立不互相干擾。
2. **返回主頁按鈕**：每個主題頁首放一個 `← 主頁` 連結回到 `../../index.html`。
3. **登錄到總表**：打開 `topics.js`，把該主題的 `status` 改成 `"ready"`、把 `url` 指向新檔案，主畫面就會自動把它從「籌備中」移到「已上線主題」。
