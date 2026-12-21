/* Jerry Ship · cổng nối giao diện (GitHub) với máy chủ (Apps Script, tệp Api.gs).
   Giữ nguyên cách gọi google.script.run của app cũ, bên dưới đổi sang fetch. */
(function () {
  var C = window.JSHIP_CAUHINH || {};
  var THU = /(^|[?&])thu\b/.test(location.search);
  var API = THU ? C.thu : C.that;
  window.JSHIP_THU = THU;
  window.JSHIP_PRE = THU ? 'thu_' : '';

  /* Chuyển đăng nhập cũ từ "vỏ app" (khóa vo_jship_…) sang, để không phải đăng nhập lại */
  if (!THU) try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf('vo_jship_') === 0) {
        var moi = k.slice(3);
        if (localStorage.getItem(moi) === null) localStorage.setItem(moi, localStorage.getItem(k));
      }
    }
  } catch (e) {}

  function goiApi(fn, args) {
    if (!API || /DAN_LINK/.test(API)) return Promise.reject(new Error('Chưa dán link máy chủ vào tệp cauhinh.js'));
    var ctrl = window.AbortController ? new AbortController() : null;
    var hen = setTimeout(function () { if (ctrl) ctrl.abort(); }, 90000);
    return fetch(API, {
      method: 'POST',
      body: JSON.stringify({ fn: fn, args: args }),
      redirect: 'follow',
      cache: 'no-store',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error('Máy chủ lỗi ' + r.status);
      return r.text();
    }).then(function (t) {
      var o;
      try { o = JSON.parse(t); } catch (e) {
        throw new Error(/<html/i.test(t) ? 'Máy chủ chưa mở cho app (kiểm tra triển khai: Ai có quyền truy cập = Bất kỳ ai)' : 'Máy chủ trả về dữ liệu lạ');
      }
      if (!o.ok) throw new Error(o.loi || 'Lỗi máy chủ');
      return o.v;
    }, function (e) {
      if (e && e.name === 'AbortError') throw new Error('Máy chủ phản hồi quá lâu, thử lại sau');
      throw new Error('Không kết nối được máy chủ (kiểm tra mạng)');
    }).then(function (v) { clearTimeout(hen); return v; }, function (e) { clearTimeout(hen); throw e; });
  }

  function taoRun() {
    var ok = function () {}, loi = function (e) { console.error(e); }, uo;
    var p = new Proxy({}, {
      get: function (_, k) {
        if (k === 'withSuccessHandler') return function (f) { ok = f; return p; };
        if (k === 'withFailureHandler') return function (f) { loi = f; return p; };
        if (k === 'withUserObject') return function (o) { uo = o; return p; };
        if (typeof k !== 'string') return undefined;
        return function () {
          var args = Array.prototype.slice.call(arguments);
          goiApi(k, args).then(function (v) { ok(v, uo); }, function (e) { loi(e, uo); });
        };
      }
    });
    return p;
  }
  window.google = { script: { get run() { return taoRun(); } } };

  if (THU) document.addEventListener('DOMContentLoaded', function () {
    var b = document.createElement('div');
    b.className = 'thuBang';
    b.innerHTML = 'BẢN THỬ NGHIỆM · dữ liệu thử · xem lời chúc: ' +
      '<button type="button" data-k="sn">Sinh nhật</button><button type="button" data-k="12-24">Lễ</button>' +
      '<button type="button" data-k="snle">SN + 1/1</button><button type="button" data-k="tet">Tết</button>';
    b.addEventListener('click', function (e) { var k = e.target.getAttribute('data-k'); if (k) try { if (typeof D !== 'undefined' && D) LCHUC.thu(k); } catch (x) {} });
    document.body.appendChild(b);
    document.body.style.paddingTop = '24px';
  });
})();
