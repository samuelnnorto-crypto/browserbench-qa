'use strict';
const paths = {
  ext: 'M6 18 18 6M6 6h12v12',
  code: 'M8 5 2 12l6 7m8-14 6 7-6 7M14 3l-4 18',
  down: 'M12 3v13m-6-6 6 6 6-6M3 15v5h18v-5',
  close: 'M5 5l14 14M5 19 19 5',
  pair: 'M2 4h8v16H2Zm12 0h8v16h-8Z',
  wipe: 'M9 4H2v16h7M15 4h7v16h-7M12 2v20',
  diff: 'M2 4h13v12H2Zm7 4h13v12H9Z',
  again: 'M4 4v6h6M4 10a8.5 8.5 0 1 1-.2 5',
  mobile: 'M6 2h12v20H6ZM11 19h2',
  tablet: 'M3 4h18v16H3Zm15 7v2',
  desktop: 'M2 3h20v14H2Zm10 14v4m-5 0h10',
  ok: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3.5 3.5 6.5-7',
  bad: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 7v6m0 4v.2',
  handle: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  pointer: 'M8 6l6 6-6 6',
};
const $ = (s) => document.getElementById(s);
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>';
const cases = BenchData.cases;
let zh = new URLSearchParams(location.search).get('lang') === 'zh',
  current = 0,
  build = 'regression',
  mode = 'pair',
  mark = true,
  live = false;
const t = (a, b) => (zh ? b : a),
  active = () => cases[current],
  result = () => active().builds[build];
const version = (k = build) =>
  k === 'fixed'
    ? t('Fixed', '修复版')
    : k === 'baseline'
      ? t('Baseline', '基准版')
      : t('Regression', '问题版');
const engines = { chromium: 'Chromium', firefox: 'Firefox', webkit: 'WebKit' };
const select = (id, yes) => $(id).setAttribute('aria-pressed', yes ? 'true' : 'false');
const engine = (e) => '<s aria-hidden="true" class="engine ' + e + '"></s>';
const flagged = (b) => b.findings.length > 0;
const badge = (bad) =>
  '<span class="state ' +
  (bad ? 'bad' : '') +
  '">' +
  icon(bad ? 'bad' : 'ok') +
  '<span>' +
  (bad ? t('Fail', '异常') : t('Pass', '通过')) +
  '</span></span>';
const num = (n) => n.toLocaleString('en-US');
const dlg = document.querySelector('dialog');
function text() {
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-t]').forEach((el) => {
    el.textContent = t(...el.dataset.t.split('|'));
  });
  document.querySelectorAll('[data-i]').forEach((el) => {
    el.querySelector('svg')?.remove();
    el.insertAdjacentHTML('afterbegin', icon(el.dataset.i));
  });
  $('lang').textContent = t('中文', 'EN');
  $('mark').setAttribute('aria-label', t('Highlight price', '标记票价'));
  $('close').setAttribute('aria-label', t('Close', '关闭'));
}
function matrix() {
  const total = cases.filter(({ builds: b }) => !flagged(b[build])).length;
  $('score').textContent = total + ' / ' + cases.length + t(' pass', ' 通过');
  $('bar').innerHTML = cases
    .map((c) => '<i class="' + (flagged(c.builds[build]) ? 'bad' : '') + '"></i>')
    .join('');
  $('cases').innerHTML = [...new Set(cases.map((c) => c.engine))]
    .map((e) => {
      const group = cases.filter((c) => c.engine === e);
      return (
        '<div class="block"><div class="group">' +
        engine(e) +
        engines[e] +
        ' <em>' +
        group[0].version.split('.')[0] +
        '</em></div>' +
        group
          .map((c) => {
            const j = cases.indexOf(c),
              bad = flagged(c.builds[build]);
            return (
              '<button class="run" data-n="' +
              j +
              '" aria-pressed="' +
              (j === current) +
              '" aria-label="' +
              engines[e] +
              ' ' +
              c.width +
              ' × ' +
              c.height +
              ' ' +
              (bad ? t('failed', '异常') : t('passed', '通过')) +
              '">' +
              icon(c.width < 500 ? 'mobile' : c.width < 1100 ? 'tablet' : 'desktop') +
              '<span>' +
              c.width +
              '<span class="height"> × ' +
              c.height +
              '</span></span>' +
              badge(bad) +
              '</button>'
            );
          })
          .join('') +
        '</div>'
      );
    })
    .join('');
}
function price(b) {
  return b.targets.find((x) => x.label === 'Total price')?.rect;
}
function note(b) {
  if (!mark || !price(b)) return '';
  const r = price(b),
    x = r.x - 6,
    y = r.y - 5,
    limit = b.findings.find((i) => i.type === 'clipped')?.limit;
  const right = limit ? limit.x + limit.w : r.x + r.w;
  const rect = [x / b.width, y / b.height, (right - x + 6) / b.width, (r.h + 10) / b.height].map(
    (v) => v * 100 + '%',
  );
  return (
    '<div class="annotation ' +
    (flagged(b) ? 'bad' : 'good') +
    '" style="left:' +
    rect[0] +
    ';top:' +
    rect[1] +
    ';width:' +
    rect[2] +
    ';height:' +
    rect[3] +
    '"></div>'
  );
}
const shot = (b, alt) => '<img draggable="false" src="report/' + b.file + '" alt="' + alt + '">';
function frame(left, right, body) {
  const a = active();
  return (
    '<figure><figcaption class="framehead"><span>' +
    left +
    '</span>' +
    right +
    '</figcaption><div class="screen" style="aspect-ratio:' +
    a.width +
    '/' +
    a.height +
    '">' +
    body +
    '</div></figure>'
  );
}
function fit() {
  if (live) {
    sizeFrame();
    return;
  }
  const el = $('stage'),
    style = getComputedStyle(el),
    count = mode === 'pair' ? 2 : 1;
  const room =
    el.clientWidth - 2 * parseFloat(style.paddingLeft) - (count - 1) * parseFloat(style.columnGap);
  const maxH =
    innerWidth <= 610
      ? 480
      : el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - 31;
  const width = Math.max(
    30,
    Math.min(room / count, (maxH * active().width) / active().height, active().width * 1.15),
  );
  for (const fig of el.querySelectorAll('figure')) fig.style.width = width + 'px';
}
function evidence() {
  const a = active(),
    b = result(),
    base = a.builds.baseline,
    stage = $('stage');
  const bad = flagged(b),
    clip = b.findings.find((f) => f.type === 'clipped');
  const expected = shot(base, t('Baseline ticket', '基准截图')),
    now = shot(b, version() + ' ' + a.width + 'px');
  stage.dataset.mode = mode;
  if (mode === 'pair') {
    stage.innerHTML =
      frame(version('baseline'), badge(flagged(base)), expected + note(base)) +
      frame(version(), badge(bad), now + note(b));
  } else if (mode === 'wipe') {
    stage.innerHTML = frame(
      version('baseline'),
      '<span>' + version() + '</span>',
      expected +
        note(base) +
        '<div class="overlay">' +
        now +
        note(b) +
        '</div><div class="divider">' +
        icon('handle') +
        '</div>' +
        '<input type="range" min="0" max="100" value="70" id="slide" aria-label="' +
        t('Compare screenshots', '滑动对比') +
        '">',
    );
    $('slide').oninput = (e) =>
      e.target.parentElement.style.setProperty('--split', e.target.value + '%');
  } else {
    stage.innerHTML = frame(
      t('Changed pixels', '变动像素'),
      '<small>' + num(b.diff.changed) + ' / ' + num(b.diff.pixels) + '</small>',
      shot(b.diff, t('Changed pixels in pink', '粉色为变动像素')) + (bad ? note(base) : ''),
    );
  }
  const summary = clip
    ? t('Total price clipped by ' + clip.px + ' px', '总价被截断 ' + clip.px + ' 像素')
    : bad
      ? t('Layout checks need review', '需要复核布局')
      : t('All marked elements fit', '所有标记元素均正常显示');
  const detail =
    num(b.diff.changed) +
    t(' changed pixels', ' 个像素变化') +
    ' · ' +
    b.checked +
    t(' targets checked', ' 个检测目标') +
    ' · ' +
    (bad ? t('1 affected element', '1 个元素异常') : t('No layout warnings', '无布局告警'));
  $('finding').innerHTML =
    '<span class="findIcon ' +
    (bad ? '' : 'pass') +
    '">' +
    icon(bad ? 'bad' : 'ok') +
    '</span><div><h3>' +
    summary +
    '</h3><p>' +
    detail +
    '</p></div><button id="inspect">' +
    t('Inspect', '查看详情') +
    icon('pointer') +
    '</button>';
  $('inspect').onclick = inspect;
  fit();
}
function openDialog(heading, body) {
  $('dtitle').textContent = heading;
  $('modalBody').innerHTML = body;
  dlg.showModal();
}
function inspect() {
  const b = result(),
    a = active(),
    clip = b.findings.find((f) => f.type === 'clipped');
  const tally = clip
    ? t(
        'Two measurements describe the same clipped price. Its right edge extends ',
        '两条告警指向同一处票价截断。价格右侧超出票价行 ',
      ) +
      clip.px +
      t(' px beyond the fare row and ', ' 像素，超出视口 ') +
      b.findings.find((f) => f.type === 'viewport')?.px +
      t(' px beyond the viewport.', ' 像素。')
    : t(
        'The title, fare row, price and continue button all fit within their visible bounds.',
        '标题、票价行、价格和继续按钮均在可见范围内。',
      );
  openDialog(
    t('Layout evidence', '布局证据'),
    '<p>' +
      engines[a.engine] +
      ' ' +
      a.version +
      ' · ' +
      a.width +
      ' × ' +
      a.height +
      ' · ' +
      version() +
      '</p><p>' +
      tally +
      '</p><pre>' +
      'grid-template-columns:\n  minmax(' +
      (build === 'fixed' ? 0 : '238px') +
      ', 1fr) auto;\ncolumn-gap: 10px;\noverflow: hidden;</pre><p>' +
      t(
        'The same-engine comparison counts a pixel once if any RGB channel changes by more than ',
        '同一引擎内，若任一 RGB 通道的变化超过 ',
      ) +
      b.diff.threshold +
      t(
        '. A layout finding and a pixel change are independent signals.',
        '，该像素记为一次变化。布局告警与像素差异分别检测。',
      ) +
      '</p><a class="download" href="report/' +
      b.file +
      '" target="_blank" rel="noopener">' +
      t('Open full screenshot', '打开原图') +
      icon('ext') +
      '</a><a class="download" href="docs/field-note.html" target="_blank" rel="noopener">' +
      t('Read the fix and reproduction steps', '查看复现与修复方法') +
      icon('ext') +
      '</a>',
  );
}
function download() {
  const link = (url, name, desc) =>
    '<a download class="download" href="report/' +
    url +
    '"><div><strong>' +
    name +
    '</strong><small>' +
    desc +
    '</small></div>' +
    icon('down') +
    '</a>';
  openDialog(
    t('Recorded test report', '下载录制报告'),
    '<p>' +
      t(
        'All 9 cases, including the baseline, regression and fixed builds. Live width tests are separate.',
        '包含 9 组基准、问题和修复版本的记录。本机实时检测单独运行。',
      ) +
      '</p>' +
      link(
        'report.html',
        t('Portable HTML', '离线 HTML'),
        t('All cases with embedded screenshots. Print from any browser.', '内嵌截图，可用浏览器打印。'),
      ) +
      link(
        'results.json',
        t('Measurements · JSON', '测量明细 · JSON'),
        t('Browser versions, target boxes and RGB differences.', '浏览器版本、元素边界与差异统计。'),
      ) +
      link(
        result().file,
        version() + ' · PNG',
        engines[active().engine] + ' / ' + active().width + ' × ' + active().height,
      ),
  );
}
function sizeFrame() {
  const px = +$('width').value,
    el = $('frameSpace'),
    s = Math.min(1, (el.clientWidth - 26) / px);
  $('px').textContent = px + ' px';
  $('preview').width = px;
  $('preview').style.transform = 'translateX(-50%) scale(' + s + ')';
  el.style.height = 565 * s + 48 + 'px';
}
function liveLoad() {
  sizeFrame();
  $('liveResult').textContent = t('Measuring…', '正在测量…');
  $('css').textContent =
    'grid-template-columns:\n  minmax(' + (build === 'fixed' ? '0' : '238px') + ', 1fr) auto;';
  $('preview').src = 'demo/index.html?build=' + build + '&run=' + Date.now();
}
window.addEventListener('message', (e) => {
  if (
    e.source !== $('preview').contentWindow ||
    e.data?.kind !== 'ticket-measure' ||
    !live ||
    e.data.build !== build
  )
    return;
  const { info } = e.data;
  if (!Array.isArray(info?.findings) || !Number.isFinite(info.width)) return;
  const c = info.findings.find((f) => f.type === 'clipped');
  const summary =
    c && Number.isFinite(c.px)
      ? t('Price clipped by ' + c.px + ' px.', '总价被截断 ' + c.px + ' 像素。')
      : t('The total is visible.', '总价完整显示。');
  $('liveResult').innerHTML = badge(flagged(info)) + '<p></p>';
  $('liveResult').querySelector('p').textContent = info.width + ' px · ' + summary;
});
function render() {
  const a = active();
  $('layout').classList.toggle('testing', live);
  $('recorded').hidden = live;
  $('live').hidden = !live;
  $('meta').innerHTML = live
    ? t('Local fixture in this tab', '当前标签页的实时样例')
    : engine(a.engine) +
      engines[a.engine] +
      ' ' +
      a.version.split('.')[0] +
      '<i></i>' +
      a.width +
      ' × ' +
      a.height +
      '<i></i>' +
      t('Recorded', '录制结果');
  select('compare', !live);
  select('test', live);
  select('mark', mark);
  for (const key of ['pair', 'wipe', 'diff']) select(key, mode === key);
  for (const key of ['regression', 'fixed']) select(key, build === key);
  if (live) liveLoad();
  else {
    matrix();
    evidence();
  }
}
$('modalBody').addEventListener('click', (e) => {
  const link = e.target.closest('a[download]');
  if (!link || !link.href.endsWith('results.json')) return;
  e.preventDefault();
  const blob = URL.createObjectURL(
    new Blob([JSON.stringify(BenchData, null, 2) + '\n'], { type: 'application/json' }),
  );
  const a = document.createElement('a');
  a.href = blob;
  a.download = 'results.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(blob), 15000);
});
$('cases').onclick = (e) => {
  const el = e.target.closest('[data-n]');
  if (!el) return;
  current = +el.dataset.n;
  render();
  document.querySelector('[data-n="' + current + '"]').focus({ preventScroll: true });
};
$('compare').onclick = () => {
  live = false;
  render();
};
$('test').onclick = () => {
  live = true;
  render();
};
$('lang').onclick = () => {
  zh = !zh;
  text();
  render();
};
$('mark').onclick = () => {
  mark = !mark;
  select('mark', mark);
  evidence();
};
$('again').onclick = liveLoad;
$('width').oninput = sizeFrame;
$('close').onclick = () => dlg.close();
$('export').onclick = download;
for (const key of ['pair', 'wipe', 'diff'])
  $(key).onclick = () => {
    mode = key;
    render();
  };
for (const key of ['regression', 'fixed'])
  $(key).onclick = () => {
    build = key;
    render();
  };
live = location.hash === '#live';
text();
render();
window.addEventListener('resize', fit);
document.fonts.ready.then(fit);
