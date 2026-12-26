(() => {
  const root = document.querySelector('#corgi-pet');
  if (!root) return;
  const dog = root.querySelector('.pet-dog');
  const message = root.querySelector('.pet-message');
  const prop = root.querySelector('.pet-prop');
  const requests = {
    food: { symbol: '🥣', label: 'Корги хочет есть. Нажмите, чтобы покормить.', prop: '🥣', animation: 'pet-eat' },
    water: { symbol: '💧', label: 'Корги хочет пить. Нажмите, чтобы дать воды.', prop: 'вода', animation: 'pet-eat' },
    play: { symbol: '🎾', label: 'Корги хочет играть. Нажмите, чтобы бросить мяч.', prop: '🎾', animation: 'pet-play' },
    pet: { symbol: '♡', label: 'Корги хочет, чтобы её погладили. Нажмите на неё.', prop: '♡', animation: 'pet-pat' },
    paw: { symbol: '🐾', label: 'Корги показывает лапку. Нажмите, чтобы угостить её.', prop: '🥕', animation: 'pet-paw' },
    bunny: { symbol: '✦', label: 'Корги делает зайчика. Нажмите, чтобы угостить её.', prop: '🥕', animation: 'pet-bunny' },
    roll: { symbol: '↻', label: 'Корги кувыркается. Нажмите, чтобы угостить её.', prop: '🥕', animation: 'pet-roll' },
    ears: { symbol: '✧', label: 'Корги шевелит ушками. Нажмите, чтобы угостить её.', prop: '🥕', animation: 'pet-ears' }
  };
  const bubble = message.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const random = (min, max) => min + Math.random() * (max - min);
  const choose = list => list[Math.floor(Math.random() * list.length)];
  let timer, need, previous, quietTurns = 0, responding = false;
  const treat = dog.querySelector('.pet-mouth');
  let bite = 0, flight = null, frame;
  function draw(now) {
    if (flight) {
      const t = Math.min(1, (now - flight.start) / flight.duration);
      const x = flight.from + (flight.to - flight.from) * t;
      const y = flight.y0 + (flight.y1 - flight.y0) * t - Math.sin(Math.PI * t) * flight.arc;
      prop.style.left = x + 'px';
      prop.style.top = y + 'px';
    }
    if (!document.hidden) frame = requestAnimationFrame(draw);
  }
  function throwProp(symbol, from, to, y0, y1, duration, arc) {
    prop.textContent = symbol;
    prop.className = 'pet-prop flying';
    flight = {from, to, y0, y1, duration, arc, start: performance.now()};
  }
  function clearProp() {
    flight = null;
    prop.removeAttribute('style');
    prop.className = 'pet-prop';
  }
  function fetchBall() {
    const start = root.getBoundingClientRect().left;
    const edge = innerWidth - root.offsetWidth - 8;
    const sign = start < edge / 2 ? 1 : -1;
    const end = Math.max(8, Math.min(edge, start + sign * 230));
    const box = dog.getBoundingClientRect();
    const center = box.left + box.width / 2;
    const ground = box.bottom - 9;
    const distance = end - start;
    const travel = reduced.matches ? 220 : Math.max(550, Math.abs(distance) * 7);
    function run(to, direction, carrying = false) {
      root.classList.toggle('pet-facing-left', direction < 0);
      root.style.transitionDuration = travel + 'ms';
      root.style.left = to + 'px';
      pose(carrying ? 'pet-return' : 'pet-run');
    }
    const landing = center + distance + sign * box.width * .42;
    root.classList.toggle('pet-facing-left', sign < 0);
    throwProp('🎾', center, landing, ground - 32, ground, reduced.matches ? 180 : 780, reduced.matches ? 0 : 55);
    timer = setTimeout(() => {
      run(end, sign);
      timer = setTimeout(() => {
        pose('pet-lower');
        timer = setTimeout(() => {
          clearProp();
          pose('pet-grip');
          timer = setTimeout(() => {
            run(start, -sign, true);
            timer = setTimeout(() => {
              pose('pet-place');
              timer = setTimeout(() => {
                const drop = center - sign * box.width * .42;
                pose('pet-pat');
                throwProp('🎾', drop, drop - sign * 8, ground - 3, ground, 300, 2);
                timer = setTimeout(live, 950);
              }, 360);
            }, travel);
          }, 420);
        }, 360);
      }, travel);
    }, reduced.matches ? 200 : 320);
  }
  function catchCarrot() {
    const rect = dog.getBoundingClientRect();
    const direction = root.classList.contains('pet-facing-left') ? -1 : 1;
    const mouth = rect.left + rect.width * (.5 + direction * .055);
    const y = rect.top + rect.height * .48;
    const from = Math.max(18, Math.min(innerWidth - 18, mouth + direction * 84));
    throwProp('🥕', from, mouth, y - 25, y, 600, reduced.matches ? 0 : 35);
    timer = setTimeout(() => {
      clearProp(); pose('pet-eat'); bite = 1; treat.textContent = '🥕';
      function chew() {
        bite = Math.max(0, bite - .25);
        treat.style.scale = String(bite);
        timer = setTimeout(bite ? chew : live, 260);
      }
      timer = setTimeout(chew, 330);
    }, 600);
  }
  function pose(name) {
    dog.className = 'pet-dog ' + name;
  }
  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(frame); treat.textContent = ''; treat.style.removeProperty('scale'); bite = 0; clearProp();
    const x = root.getBoundingClientRect().left;
    root.style.transitionDuration = '0s';
    root.style.left = Math.max(8, Math.min(x, innerWidth - root.offsetWidth - 8)) + 'px';
    pose('');
    prop.className = 'pet-prop';
  }
  function live() {
    stop();
    if (document.hidden) return;
    frame = requestAnimationFrame(draw);
    responding = false;
    need = null;
    bubble.hidden = true;
    root.classList.remove('pet-calling');
    dog.setAttribute('aria-label', requests.pet.label);
    if (++quietTurns >= 4) {
      quietTurns = 0;
      need = choose(Object.keys(requests).filter(key => key !== previous));
      previous = need;
      const item = requests[need];
      bubble.hidden = false;
      message.textContent = item.symbol;
      dog.setAttribute('aria-label', item.label);
      pose(item.animation);
      timer = setTimeout(() => {
        message.textContent = 'Уруру';
        root.classList.add('pet-calling');
        timer = setTimeout(live, 6000);
      }, 25000);
      return;
    }
    const here = root.getBoundingClientRect().left;
    const edge = innerWidth - root.offsetWidth - 8;
    if (!reduced.matches && edge > 20 && (quietTurns === 1 || Math.random() < .4)) {
      const direction = here < 80 ? 1 : here > edge - 80 ? -1 : choose([-1, 1]);
      const target = Math.max(8, Math.min(edge, here + direction * random(65, 245)));
      const speed = random(48, 105);
      const duration = Math.abs(target - here) / speed;
      root.classList.toggle('pet-facing-left', target < here);
      root.style.transitionDuration = duration + 's';
      root.style.setProperty('--stride', (34 / speed) + 's');
      pose('pet-walk');
      root.style.left = target + 'px';
      timer = setTimeout(() => {
        pose(choose(['pet-sniff', 'pet-ears']));
        timer = setTimeout(live, random(1500, 3400));
      }, duration * 1000);
    } else {
      pose(choose(['pet-sniff', 'pet-lick', 'pet-rest']));
      timer = setTimeout(live, random(2800, 7000));
    }
  }
  let lastStroke = -Infinity;
  function stroke(event) {
    if (event.pointerType === 'touch' || responding || performance.now() - lastStroke < 1600) return;
    lastStroke = performance.now();
    if (!need) {
      stop();
      pose('pet-pat');
      timer = setTimeout(live, 1500);
    }
    root.classList.remove('stroked');
    void root.offsetWidth;
    root.classList.add('stroked');
  }
  dog.addEventListener('pointerenter', stroke);
  dog.addEventListener('pointermove', stroke);
  dog.addEventListener('click', () => {
    if (responding) return;
    const key = need || 'pet';
    const item = requests[key];
    stop();
    frame = requestAnimationFrame(draw);
    responding = true;
    bubble.hidden = true;
    if (key === 'play') return fetchBall();
    if (item.prop === '🥕') return catchCarrot();
    prop.textContent = key === 'water' ? '' : item.prop;
    prop.classList.add('show', 'prop-' + key);
    pose(item.animation);
    timer = setTimeout(live, 3200);
  });
  document.addEventListener('visibilitychange', live);
  window.addEventListener('resize', live);
  reduced.addEventListener('change', live);
  live();
})();
