(() => {
  'use strict';
  const root = document.getElementById('trade-explorer');
  if (!root) return;
  const slider = document.getElementById('ambiguity');
  const market = document.getElementById('firm-market');
  const groups = [
    { name: 'Small shipments', start: 24, step: 4 },
    { name: 'Medium shipments', start: 80, step: 5 },
    { name: 'Large shipments', start: 160, step: 10 }
  ];
  const firms = groups.flatMap((group, g) => Array.from({ length: 12 }, (_, i) => ({
    id: g * 12 + i, group: g, quantity: group.start + group.step * i
  })));
  let selected = 4;
  const buttons = [];
  const counts = [];
  const fmt = value => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);

  groups.forEach((group, g) => {
    const row = document.createElement('div');
    row.className = 'firm-row';
    const label = document.createElement('div');
    label.className = 'firm-row-label';
    const title = document.createElement('span');
    title.textContent = group.name;
    const count = document.createElement('span');
    counts.push(count);
    label.append(title, count);
    const grid = document.createElement('div');
    grid.className = 'firm-grid';
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', group.name);
    firms.filter(firm => firm.group === g).forEach(firm => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'firm';
      const bar = document.createElement('span');
      bar.className = 'firm-bar';
      bar.setAttribute('aria-hidden', 'true');
      bar.style.height = `${14 + firm.quantity / 270 * 22}px`;
      button.append(bar);
      button.addEventListener('click', () => { selected = firm.id; update(); });
      buttons[firm.id] = button;
      grid.append(button);
    });
    row.append(label, grid);
    market.append(row);
  });

  function update() {
    const ambiguity = Number(slider.value);
    const cost = 10 + 0.6 * ambiguity;
    const exported = [0, 0, 0];
    document.getElementById('ambiguity-level').textContent = `${ambiguity} / 100`;
    firms.forEach(firm => {
      const active = firm.quantity * 0.5 >= cost;
      if (active) exported[firm.group]++;
      const button = buttons[firm.id];
      button.classList.toggle('is-exporting', active);
      button.classList.toggle('is-paused', !active);
      button.setAttribute('aria-pressed', String(selected === firm.id));
      button.setAttribute('aria-label', `${groups[firm.group].name}, firm ${firm.id % 12 + 1}: ${firm.quantity} units, ${active ? 'exports' : 'cost exceeds surplus'}`);
    });
    counts.forEach((count, g) => { count.textContent = `${exported[g]} / 12 export`; });
    const total = exported.reduce((sum, count) => sum + count, 0);
    document.getElementById('market-total').textContent = `${total} of 36 firms export in this illustration · fixed compliance cost: ${fmt(cost)} model units`;
    const firm = firms[selected];
    const surplus = firm.quantity * 0.5;
    const inspector = document.getElementById('firm-inspector');
    inspector.replaceChildren();
    const heading = document.createElement('h3');
    heading.textContent = `Selected firm · ${firm.quantity} units per shipment`;
    const values = document.createElement('dl');
    [ ['Surplus before compliance', fmt(surplus)], ['Fixed compliance cost', fmt(cost)], ['Compliance cost per unit', fmt(cost / firm.quantity)] ].forEach(([name, value]) => {
      const item = document.createElement('div');
      const term = document.createElement('dt');
      const definition = document.createElement('dd');
      term.textContent = name;
      definition.textContent = value;
      item.append(term, definition);
      values.append(item);
    });
    const outcome = document.createElement('p');
    outcome.className = 'firm-outcome';
    outcome.textContent = surplus >= cost
      ? `This shipment covers its compliance cost, leaving ${fmt(surplus - cost)} model units of surplus.`
      : `This shipment does not cover its compliance cost: the cost exceeds its surplus by ${fmt(cost - surplus)} model units.`;
    inspector.append(heading, values, outcome);
    root.querySelectorAll('[data-ambiguity]').forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.ambiguity) === ambiguity));
    });
  }
  slider.addEventListener('input', update);
  root.querySelectorAll('[data-ambiguity]').forEach(button => button.addEventListener('click', () => {
    slider.value = button.dataset.ambiguity;
    update();
  }));
  document.getElementById('reset-market').addEventListener('click', () => {
    slider.value = '35'; selected = 4; update();
  });
  update();
  root.hidden = false;
})();
