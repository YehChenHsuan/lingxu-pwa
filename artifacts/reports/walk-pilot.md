已完成，輸出在 `assets/anim/emberkit/`。所有 PNG 都是 **512×512 RGBA**，保留原生透明通道；GIF 是 **512×512、4 格循環**。

| 檔案 | 尺寸 | 檔案大小 |
|---|---:|---:|
| [walk_0.png](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/assets/anim/emberkit/walk_0.png) | 512×512 | 223,869 bytes |
| [walk_1.png](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/assets/anim/emberkit/walk_1.png) | 512×512 | 211,579 bytes |
| [walk_2.png](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/assets/anim/emberkit/walk_2.png) | 512×512 | 222,762 bytes |
| [walk_3.png](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/assets/anim/emberkit/walk_3.png) | 512×512 | 207,547 bytes |
| [hop_0.png](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/assets/anim/emberkit/hop_0.png) | 512×512 | 237,875 bytes |
| [hop_1.png](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/assets/anim/emberkit/hop_1.png) | 512×512 | 218,891 bytes |
| [preview.gif](C:/Users/LENOVO/Downloads/消耗token專題/lingxu/assets/anim/emberkit/preview.gif) | 512×512、4 格 | 283,173 bytes |

**檢查結果：**`sprite-gen inspect` 沒有錯誤或警告；走路四格腳底基線一致，沒有裁切。步幅有呈現交替，但遠側腿部分被遮住，併步兩格也相近；跳躍第二格以抬臂、收腳呈現騰空，垂直升幅較小。`preview.gif` 預覽走路循環。

使用了 `sprite-gen workflow`、`prepare`、`extract`、`compose-atlas`、`inspect`、`compose-gif`。本機 Codex CLI 登入不可用，因此無法走 `gen-set`；條帶由目前可用的 Codex imagegen 產生，再交給 sprite-gen 萃取與檢查。來源帶有原生 alpha；萃取報告也確認背景透明、沒有鄰近 key 色像素。暫存資料已清除。

另有兩點環境狀況：Git 的 `.gitignore:8` 忽略整個 `assets/anim/`，所以這些檔案不會出現在 `git status`；imagegen 也自動將來源稿存入 Codex 管理的 `generated_images` 資料夾，我沒有修改或刪除那些來源稿。