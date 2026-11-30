(function () {
  function num(id) {
    var el = document.getElementById(id);
    if (!el) return 0;
    var v = parseFloat(String(el.value || '0').replace(',', '.'));
    return isNaN(v) ? 0 : Math.max(0, Math.min(10, v));
  }

  function recalc() {
    var bach = num('calc-bach');
    var fase = num('calc-fase');
    var e1 = num('calc-esp1');
    var p1 = parseFloat((document.getElementById('calc-p1') || {}).value || '0.2');
    var e2 = num('calc-esp2');
    var p2 = parseFloat((document.getElementById('calc-p2') || {}).value || '0.2');

    var notaBase = bach * 0.6 + fase * 0.4;
    var extra = (e1 >= 5 ? e1 * p1 : 0) + (e2 >= 5 ? e2 * p2 : 0);
    var total = Math.min(14, notaBase + extra);

    var out = document.getElementById('calc-total');
    if (out) out.textContent = total.toFixed(3).replace('.', ',');

    var targetEl = document.getElementById('calc-target');
    var statusEl = document.getElementById('calc-status');
    if (targetEl && statusEl) {
      var target = parseFloat(targetEl.dataset.corte || '0');
      var diff = total - target;
      if (diff >= 0) {
        statusEl.className = 'status-pill status-ok';
        statusEl.textContent = 'Dentro de corte (+' + diff.toFixed(3).replace('.', ',') + ')';
      } else {
        statusEl.className = 'status-pill status-warn';
        statusEl.textContent = 'A ' + Math.abs(diff).toFixed(3).replace('.', ',') + ' puntos del corte';
      }
    }
  }

  ['calc-bach', 'calc-fase', 'calc-esp1', 'calc-p1', 'calc-esp2', 'calc-p2'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', recalc);
  });
  recalc();

  var qInput = document.getElementById('search-q');
  var rSelect = document.getElementById('filter-rama');
  var pSelect = document.getElementById('filter-prov');
  var tbody = document.getElementById('tabla-carreras-body');
  var countEl = document.getElementById('resultados-count');

  if (qInput && tbody) {
    var rows = Array.prototype.slice.call(tbody.querySelectorAll('tr'));
    function filtrar() {
      var q = (qInput.value || '').toLowerCase().trim();
      var rama = rSelect ? rSelect.value : '';
      var prov = pSelect ? pSelect.value : '';
      var visibles = 0;
      rows.forEach(function (tr) {
        var txt = tr.dataset.search || '';
        var okQ = !q || txt.indexOf(q) !== -1;
        var okR = !rama || tr.dataset.rama === rama;
        var okP = !prov || tr.dataset.prov === prov;
        var show = okQ && okR && okP;
        tr.style.display = show ? '' : 'none';
        if (show) visibles++;
      });
      if (countEl) countEl.textContent = visibles + ' titulaciones mostradas';
    }
    qInput.addEventListener('input', filtrar);
    if (rSelect) rSelect.addEventListener('change', filtrar);
    if (pSelect) pSelect.addEventListener('change', filtrar);
  }
})();
