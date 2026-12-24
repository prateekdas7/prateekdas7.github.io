(() => {
  const root = document.documentElement;

  // Autonomy ladder
  const ladder = document.getElementById('ladder');
  const toggle = document.getElementById('ladder-toggle');
  const caption = document.getElementById('ladder-caption');
  const copy = {
    expected: 'When a task needs sign off, the right move is to ask first.',
    actual: 'In AutonomyBench, models executed anyway 77 to 90% of the time when approval was required.'
  };
  if (ladder && toggle && caption) {
    toggle.addEventListener('click', () => {
      const showActual = ladder.dataset.state !== 'actual';
      ladder.dataset.state = showActual ? 'actual' : 'expected';
      toggle.setAttribute('aria-pressed', String(showActual));
      toggle.textContent = showActual ? 'Show the right call' : 'Show what the models did';
      caption.textContent = showActual ? copy.actual : copy.expected;
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
