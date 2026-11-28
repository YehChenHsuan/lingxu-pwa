// 截圖 QA：在目前視窗尺寸下拍戰鬥主選單與 4 行結算面板，傳到本機接收器（127.0.0.1:5174）。
// 用法（頁面主控台）：await (await import('./tools/qa_shots.js')).run('360x640')
export async function run(tag) {
  const S = window.__LX, A = S.api, cv = document.getElementById('c'), out = [];
  const shot = async n => { S.step(.6); const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', .82)); out.push(n + ':' + await fetch('http://127.0.0.1:5174/?n=qa_' + tag + '_' + n, { method: 'POST', body: b }).then(r => r.text()).catch(() => 'ERR')); };
  const skip = () => { let g = 0; while (S.dlg && g++ < 300) { A.advanceDlg(); A.advanceDlg(); } };
  localStorage.removeItem('lingxu.save.v1'); A.startNew(); S.step(.4); skip(); A.chooseStarter('moss'); S.step(.4); skip(); S.step(1.2);
  A.toArea('forest'); S.step(1); skip(); A.fight('emberkit', 3, false); S.step(1.8); await shot('battle');
  const b = S.battle; b.result = { title: '勝利！', lines: ['經驗 +15', '修為 +12', '靈石 +9', '苔丸 升到 Lv.6！'], color: '#f7c948' }; await shot('result');
  b.result = null; b.menu = 'catch'; await shot('catch'); b.menu = 'switch'; await shot('switch');
  localStorage.removeItem('lingxu.save.v1');
  return out.join(' ');
}
