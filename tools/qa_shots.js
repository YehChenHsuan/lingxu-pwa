// 截圖 QA：在目前視窗尺寸下拍據點、探索、戰鬥主選單、道具選單、結算面板與地圖，傳到本機接收器（127.0.0.1:5174）。
// 用法（頁面主控台）：await (await import('./tools/qa_shots.js')).run('360x640')
export async function run(tag) {
  const S = window.__LX, A = S.api, cv = document.getElementById('c'), out = [];
  const shot = async n => { S.step(.6); const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', .82)); out.push(n + ':' + await fetch('http://127.0.0.1:5174/?n=qa_' + tag + '_' + n, { method: 'POST', body: b }).then(r => r.text()).catch(() => 'ERR')); };
  const skip = () => { let g = 0; while (S.dlg && g++ < 300) { A.advanceDlg(); A.advanceDlg(); } };
  localStorage.removeItem('lingxu.save.v1'); A.startNew(); S.step(.4); skip(); A.chooseStarter('emberkit'); S.step(.4); skip(); S.step(1.2); S.toasts.length = 0;
  await shot('town');
  A.toArea('forest'); S.step(1); skip(); S.toasts.length = 0; await shot('area');
  A.fight('moss', 3, false); S.step(1.8); await shot('battle');
  const b = S.battle; b.menu = 'item'; await shot('items');
  b.menu = 'main'; b.result = { title: '勝利！', lines: ['經驗 +15', '修為 +12', '靈石 +9', '焰尾狸 升到 Lv.6！'], color: '#f7c948' }; await shot('result');
  b.result = null; S.battle = null; S.scene = 'area'; A.openSheet('map'); await shot('map'); A.closeSheet();
  localStorage.removeItem('lingxu.save.v1');
  return out.join(' ');
}
