(() => {
  'use strict';

  function compareText(before, after) {
    const diff = globalThis.Diff || require('./vendor/jsdiff.js');
    const words = () => diff.diffWordsWithSpace(before, after, {maxEditLength: 300, timeout: 50});
    const lines = () => diff.diffLines(before, after, {maxEditLength: 1500, timeout: 100});
    return (before.length + after.length <= 24_000 ? words() || lines() : lines()) || [
      {value: before, removed: true}, {value: after, added: true}
    ];
  }

  if (typeof module !== 'undefined') {
    module.exports = {compareText};
    return;
  }

  globalThis.createMeetingComparison = ({api, dateTime}) => {
    const byId = id => document.getElementById(id);
    const selects = [byId('compareFirst'), byId('compareSecond')];
    const type = byId('compareType');
    const status = byId('compareStatus');
    const titles = [byId('compareFirstTitle'), byId('compareSecondTitle')];
    const dates = [byId('compareFirstDate'), byId('compareSecondDate')];
    const texts = [byId('compareFirstText'), byId('compareSecondText')];
    const results = byId('compareResults');
    let jobs = new Map();
    let request;

    function startRequest() {
      request?.abort();
      request = new AbortController();
      return request.signal;
    }

    function clearResults() {
      results.hidden = true;
      for (const element of [...titles, ...dates, ...texts]) element.textContent = '';
    }

    function reset() {
      request?.abort();
      jobs.clear();
      for (const select of selects) {
        select.replaceChildren(new Option('Válassz megbeszélést', ''));
        select.disabled = true;
      }
      type.selectedIndex = 0;
      status.textContent = '';
      clearResults();
    }

    async function open() {
      reset();
      const signal = startRequest();
      status.textContent = 'Megbeszélések betöltése…';
      try {
        const list = await api('/meetings', {signal});
        if (signal.aborted) return;
        jobs = new Map(list.map(job => [job.id, job]));
        for (const select of selects) {
          for (const job of jobs.values()) select.add(new Option(job.title || 'Megbeszélés', job.id));
          select.disabled = jobs.size < 2;
        }
        status.textContent = jobs.size < 2 ? 'Az összehasonlításhoz legalább két megbeszélés kell.' : '';
      } catch {
        if (!signal.aborted) status.textContent = 'A lista nem tölthető be. Nyisd meg újra az Összehasonlítás menüpontot.';
      }
    }

    function renderDiff(changes) {
      for (const change of changes) {
        texts.forEach((element, index) => {
          if ((index === 0 && change.added) || (index === 1 && change.removed)) return;
          const part = document.createElement(change.added ? 'ins' : change.removed ? 'del' : 'span');
          part.textContent = change.value;
          element.append(part);
        });
      }
    }

    async function loadResult(job, kind, signal) {
      const url = '/meetings/' + encodeURIComponent(job.id);
      const detail = await api(url, {signal});
      const pending = ['queued', 'running', 'cancel_requested'].includes(detail.status);
      const unavailable = pending ? 'Az eredmény feldolgozás alatt áll.' : 'Ehhez a megbeszéléshez nincs ilyen eredmény.';
      const date = detail.started_at && detail.started_at !== 'Nincs megadva'
        ? dateTime(detail.started_at) : 'Rögzítve: ' + dateTime(job.time);
      try {
        const text = await api(url + '/' + kind, {signal});
        return {date, text, unavailable};
      } catch (error) {
        if (error.status !== 404) throw error;
        return {date, text: '', unavailable};
      }
    }

    async function render() {
      const signal = startRequest();
      const selected = selects.map(select => select.value);
      clearResults();
      status.textContent = '';
      selects.forEach((select, index) => {
        for (const option of select.options) {
          option.disabled = option.value !== '' && option.value === selected[1 - index];
        }
      });
      if (selected[0] === selected[1] || !selected.every(id => jobs.has(id))) {
        if (selected[0] && selected[0] === selected[1]) status.textContent = 'Két különböző megbeszélést válassz.';
        return;
      }

      status.textContent = 'Eredmények betöltése…';
      try {
        const meetings = selected.map(id => jobs.get(id));
        const values = await Promise.all(meetings.map(job => loadResult(job, type.value, signal)));
        if (signal.aborted) return;
        values.forEach((value, index) => {
          titles[index].textContent = meetings[index].title || 'Megbeszélés';
          dates[index].textContent = value.date;
        });
        if (values.every(value => typeof value.text === 'string' && value.text.trim())) {
          renderDiff(compareText(values[0].text, values[1].text));
          status.textContent = values[0].text === values[1].text
            ? 'A két szöveg azonos.' : 'Balra a törölt, jobbra a hozzáadott részek láthatók.';
        } else {
          values.forEach(({text, unavailable}, index) => {
            texts[index].textContent = typeof text === 'string' && text.trim() ? text : unavailable;
          });
          status.textContent = 'A kiemeléshez mindkét eredmény szükséges.';
        }
        results.hidden = false;
      } catch {
        if (!signal.aborted) status.textContent = 'Az eredmények nem tölthetők be. Próbáld újra a kiválasztást.';
      }
    }

    for (const input of [...selects, type]) input.addEventListener('change', render);
    return {open, reset};
  };
})();
