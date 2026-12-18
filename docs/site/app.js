(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const names = ['Evidence specialist', 'Summary specialist', 'Review specialist'];
  function run() {
    const mode = $('#flow-mode').value;
    const policy = $('#success-policy').value;
    const outcomes = names.map((_, i) => $('#outcome-' + i).value === 'success');
    $('#success-policy').disabled = mode !== 'parallel';
    $('#coordinator-label').textContent = mode[0].toUpperCase() + mode.slice(1);
    $('#flow-label').textContent = mode.toUpperCase() + (mode === 'parallel' ? ' / ' + policy.toUpperCase() : ' / LEFT TO RIGHT');
    let stopped = false;
    const visited = outcomes.map(success => {
      if (stopped) return false;
      if ((mode === 'sequence' && !success) || (mode === 'selector' && success)) stopped = true;
      return true;
    });
    const result = mode === 'parallel' ? (policy === 'all' ? outcomes.every(Boolean) : outcomes.some(Boolean)) : mode === 'sequence' ? outcomes.every(Boolean) : outcomes.some(Boolean);
    const list = $('#flow-steps'); list.replaceChildren();
    names.forEach((name, i) => {
      const li = document.createElement('li');
      li.className = !visited[i] ? 'skipped' : outcomes[i] ? 'passed' : 'failed';
      const index = document.createElement('small'); index.textContent = 'SPECIALIST ' + String(i + 1).padStart(2, '0');
      const title = document.createElement('strong'); title.textContent = name;
      const status = document.createElement('span'); status.textContent = !visited[i] ? 'NOT REACHED' : outcomes[i] ? 'SUCCESS' : 'FAILURE';
      li.append(index, title, status); list.append(li);
    });
    $('#flow-verdict').textContent = (result ? 'Success' : 'Failure') + ' · ' + visited.filter(Boolean).length + ' of 3 specialists reached';
    $('#flow-explanation').textContent = mode === 'parallel' ? 'All three children are evaluated. The selected policy requires ' + (policy === 'all' ? 'every child to succeed.' : 'at least one child to succeed.') : mode === 'sequence' ? 'Children are evaluated in order. The sequence stops at the first failure and succeeds only if all children succeed.' : 'Children are evaluated in order. The selector stops at the first success and fails only if every child fails.';
  }
  $('#run-flow').addEventListener('click', run);
  $('#flow-mode').addEventListener('change', () => { $('#success-policy').disabled = $('#flow-mode').value !== 'parallel'; });
  $('#reset-flow').addEventListener('click', () => { $('#flow-mode').value = 'parallel'; $('#success-policy').value = 'all'; names.forEach((_, i) => { $('#outcome-' + i).value = 'success'; }); run(); });
  run();
})();
