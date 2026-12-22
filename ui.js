(function () {
  'use strict';
  var doc = document;
  var body = doc.body;
  var consoleEl = doc.getElementById('console');
  var logOutput = doc.getElementById('log-output');
  var bar = doc.getElementById('ui-bar');
  var countEl = doc.getElementById('ui-count');
  var stepEl = doc.getElementById('ui-step');
  var stateEl = doc.getElementById('ui-state');
  var timeEl = doc.getElementById('ui-time');
  var stageEl = doc.getElementById('ui-stage');
  var doneEl = doc.getElementById('success-banner');
  var statusText = doc.getElementById('status-text');
  var fwEl = doc.getElementById('fw-detect');
  var TOTAL = 21;
  var started = Date.now();
  var finished = false;
  var timer = null;

  function elapsed() {
    return ((Date.now() - started) / 1000).toFixed(1).replace('.', ',') + ' sn';
  }

  function paint() {
    if (!consoleEl) return true;

    if (fwEl && !fwEl.hidden && fwEl.textContent.indexOf('PS5 firmware') !== -1) {
      var m = fwEl.textContent.match(/firmware (\S+)/);
      if (m) fwEl.textContent = 'PS5 ' + m[1] + (fwEl.classList.contains('fw-ok') ? ' · destekleniyor' : ' · desteklenmiyor');
    }

    var lines = (consoleEl.textContent || '').split('\n');
    var okCount = 0, lastOk = '', failLine = '', pid = '';
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (line.indexOf('\u2713') !== -1) {
        okCount++;
        lastOk = line.replace('\u2713', '').replace(/^\[\+\]\s*/, '').trim();
      }
      if (line.indexOf('\u2717') !== -1 && !failLine) failLine = line.replace(/^\[-\]\s*/, '').trim();
      if (line.indexOf('pid = ') !== -1) pid = line.slice(line.indexOf('pid = ') + 6).trim();
    }

    if (timeEl) timeEl.textContent = elapsed();

    var isDone = (doneEl && !doneEl.hidden) || !!pid;
    if (isDone) {
      finished = true;
      body.classList.add('is-done');
      body.classList.remove('is-fail');
      if (bar) bar.style.width = '100%';
      if (countEl) countEl.textContent = TOTAL + ' / ' + TOTAL;
      if (stateEl) stateEl.textContent = 'TAMAMLANDI';
      if (stageEl) stageEl.textContent = 'jailbreak';
      if (stepEl) stepEl.textContent = 'ELF çalıştı — PS5 hazır' + (pid ? ' · pid ' + pid.slice(0, 34) : '');
      if (logOutput) logOutput.scrollTop = logOutput.scrollHeight;
      return true;
    }

    var isFail = !!failLine || !!doc.querySelector('#console .log-err') ||
      (statusText && statusText.textContent === 'Unsupported firmware');
    if (isFail) {
      finished = true;
      body.classList.add('is-fail');
      if (stateEl) stateEl.textContent = 'HATA';
      if (stageEl) stageEl.textContent = 'durdu';
      if (stepEl) stepEl.textContent = failLine || 'Zincir başarısız — PS5\'i yeniden başlatıp tekrar dene';
      if (logOutput) logOutput.scrollTop = logOutput.scrollHeight;
      return true;
    }

    if (statusText && statusText.textContent === 'Hazır' && okCount > 0) statusText.textContent = 'Çalışıyor';
    var capped = Math.min(okCount, TOTAL);
    if (bar) bar.style.width = Math.round((capped / TOTAL) * 100) + '%';
    if (countEl) countEl.textContent = capped + ' / ' + TOTAL;
    if (lastOk && stepEl) stepEl.textContent = lastOk;
    if (lastOk && stageEl) stageEl.textContent = 'zincir';
    if (stateEl && okCount > 0 && stateEl.textContent === 'Hazır') stateEl.textContent = 'ÇALIŞIYOR';
    return false;
  }

  function loop() {
    if (paint() && timer) {
      clearInterval(timer);
      timer = null;
    }
    if (sendBtn && body.classList.contains('is-done') && sendBtn.getAttribute('aria-disabled') === 'true') {
      sendBtn.removeAttribute('aria-disabled');
    }
  }

  // ---------- Payload Manager: PS5'e gönder (elfldr :9021) ----------
  var sendBtn = doc.getElementById('btn-pldmgr-send');
  var toolMsg = doc.getElementById('tool-msg');

  function setToolMsg(text, isErr) {
    if (!toolMsg) return;
    toolMsg.textContent = text;
    toolMsg.className = 'tool-msg' + (isErr ? ' is-err' : '');
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', function (ev) {
      var url = sendBtn.getAttribute('href');
      if (!body.classList.contains('is-done')) { ev.preventDefault(); return; }
      ev.preventDefault();
      setToolMsg('PS5\u2019e gönderiliyor\u2026', false);
      var navigate = function (msg, isErr) {
        setToolMsg(msg, isErr !== false);
        window.location.href = url;
      };
      try {
        if (typeof fetch !== 'function') { navigate('', false); return; }
        fetch(url, { mode: 'cors', cache: 'no-store' }).then(function (res) {
          if (res && res.ok) {
            setToolMsg('\u2713 PS5\u2019e gönderildi \u2014 Payload Manager başlatılıyor. Panel: http://<PS5-IP>:8084', false);
          } else {
            navigate('elfldr yanıt vermedi \u2014 yönlendiriliyorum\u2026');
          }
        }, function () {
          navigate('Doğrudan istek engellendi \u2014 yönlendiriliyorum\u2026');
        });
      } catch (e) {
        window.location.href = url;
      }
    });
  }

  timer = setInterval(loop, 200);
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', loop);
  else loop();
  window.addEventListener('load', loop);
  if (finished) loop();
})();
