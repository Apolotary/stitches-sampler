const threads = [
  {
    name: 'Picture to sound',
    color: '#9fcdb5',
    mark: 'M1 8 Q4 1 7 6 T13 6 M15 3 V10 M18 1 V12 M21 5 V8',
    stops: [
      ['sampler', 'Switch on Sound and open two squares on the cloth. Listen for the first voice underneath the second.'],
      ['stitches', 'Connect a drum to the EYE block. Watch the picture reel change on each hit.'],
      ['remote-viewing', 'Start the board, then drag across the monochrome face. Let go to hear and see the controls return.'],
      ['signal', 'Start a scan of the test card. Hold an effect as the scan passes a sharp edge and listen to the change.']
    ]
  },
  {
    name: 'Magnetic feedback',
    color: '#d9bf7f',
    mark: 'M1 9 C5 9 4 3 9 3 S16 9 13 10 S10 2 17 4 L22 7',
    stops: [
      ['desk', 'Spin the Lodestone over the zither. Listen for the low strings giving way to higher ones as the magnet speeds up.'],
      ['gaze', 'Drag a ringing guitar toward its amp. Listen for the point where the amp starts sustaining the strings.'],
      ['noise', 'Raise a second fader on the no-input mixer. Listen for the two feedback loops beating against each other.'],
      ['deluxe', 'On the rack side of the poster, find Noise’s mixer. Follow a channel through the feedback bus and back into the mix.']
    ]
  },
  {
    name: 'Cutting pictures',
    color: '#c6aee6',
    mark: 'M1 9 H6 V3 H11 V9 H16 V3 H22',
    stops: [
      ['omen', 'Watch the woodcuts change on a hit. The same clock advances the pictures and the four sequenced voices.'],
      ['stitches', 'Patch the kick and snare to different pictures. Watch the drum pattern become an edit of the reel.'],
      ['av', 'Send the same image through Lines and Time. Compare the ridgeline with a slit-scan built from successive moments.'],
      ['rig', 'Follow a cable from one picture window into another. A visual effect from A\\V now occupies a separate processor.']
    ]
  },
  {
    name: 'Slicing time',
    color: '#f39878',
    mark: 'M1 8 L4 8 L7 3 L7 10 L12 3 L12 10 L17 3 L17 8 H22',
    stops: [
      ['orbit', 'Stretch a recording, then freeze it. Watch the ground lose speed and stop with the tape head.'],
      ['break', 'Tap a loaded video’s slices out of order. Listen to the audio jump to the same moments as the picture.'],
      ['kastle', 'Find the breaks in Wave Bard’s sample banks. Turn Length into reverse and hear the slice play from its other end.']
    ]
  }
];

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function button(className, label, action) {
  const node = element('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function threadMark(line) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 13');
  svg.setAttribute('width', '24');
  svg.setAttribute('height', '13');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', line);
  svg.append(path);
  return svg;
}

export function initTrails({projects, edges, selectStep, reset}) {
  const host = document.getElementById('trails');
  const top = element('div', 'trail-top');
  const label = element('span', 'trail-title', 'Trace a thread');
  label.id = 'trail-title';
  const choices = element('div', 'trail-choices');
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-labelledby', label.id);
  top.append(label, choices);

  const player = element('div', 'trail-player');
  player.id = 'trail-player';
  player.hidden = true;
  const itinerary = element('div', 'trail-itinerary');
  itinerary.setAttribute('role', 'group');
  const index = element('span', 'trail-progress');
  const stops = element('ol', 'trail-stops');
  itinerary.append(index, stops);
  const prompt = element('p', 'trail-prompt');
  prompt.setAttribute('role', 'status');
  prompt.setAttribute('aria-atomic', 'true');
  const announced = element('span', 'trail-sr');
  const promptText = element('span');
  prompt.append(announced, promptText);
  const controls = element('div', 'trail-controls');
  const previous = button('trail-action', 'Back', () => move(position - 1));
  const next = button('trail-action', 'Next', () => move(position + 1));
  previous.setAttribute('aria-label', 'Previous stop');
  next.setAttribute('aria-label', 'Next stop');
  const leave = button('trail-exit', 'Exit thread', () => {
    const trigger = choiceButtons[active];
    clear();
    reset();
    trigger?.focus({preventScroll: true});
  });
  controls.append(previous, next, leave);
  player.append(itinerary, prompt, controls);
  host.replaceChildren(top, player);

  let active = -1;
  let position = 0;
  let routeIds = [];
  let stopButtons = [];
  const choiceButtons = threads.map((thread, i) => {
    const choice = button('trail-choice', thread.name, () => start(i));
    choice.prepend(threadMark(thread.mark));
    choice.style.setProperty('--thread-color', thread.color);
    choice.setAttribute('aria-pressed', 'false');
    choice.setAttribute('aria-controls', player.id);
    choices.append(choice);
    return choice;
  });

  function clear() {
    active = -1;
    position = 0;
    routeIds = [];
    stopButtons = [];
    choices.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
    player.hidden = true;
    stops.replaceChildren();
    promptText.textContent = '';
    announced.textContent = '';
  }

  function move(to) {
    if (active < 0 || to < 0 || to >= routeIds.length) return;
    position = to;
    const id = routeIds[to];
    const adjacent = routeIds[to === 0 ? 1 : to - 1];
    const edge = edges.find(({a,b}) =>
      (a === id && b === adjacent) || (a === adjacent && b === id)
    );
    stopButtons.forEach((stop, i) => {
      if (i === to) stop.setAttribute('aria-current', 'step');
      else stop.removeAttribute('aria-current');
    });
    const focused = document.activeElement;
    previous.disabled = to === 0;
    next.disabled = to === routeIds.length - 1;
    index.textContent = (to + 1) + ' / ' + routeIds.length;
    index.setAttribute('aria-label', 'Stop ' + (to + 1) + ' of ' + routeIds.length);
    announced.textContent = projects[id].title + ', stop ' + (to + 1) + ' of ' + routeIds.length + '. ';
    promptText.textContent = threads[active].stops[to][1];
    selectStep(id, edge, [...routeIds]);
    if (focused === next && next.disabled) leave.focus({preventScroll: true});
    if (focused === previous && previous.disabled) next.focus({preventScroll: true});
  }

  function start(i) {
    active = i;
    const thread = threads[i];
    routeIds = thread.stops.map(([id]) => id);
    choiceButtons.forEach((choice, n) => choice.setAttribute('aria-pressed', String(i === n)));
    player.style.setProperty('--thread-color', thread.color);
    itinerary.setAttribute('aria-label', thread.name + ' stops');
    stops.replaceChildren();
    stopButtons = routeIds.map((id, n) => {
      const projectName = projects[id].title;
      const shortName = projectName.replace(/^Stitches\s+/, '');
      const b = button('trail-stop', shortName, () => move(n));
      b.setAttribute('aria-label', 'Stop ' + (n + 1) + ', ' + projectName);
      const item = element('li');
      item.append(b);
      stops.append(item);
      return b;
    });
    player.hidden = false;
    move(0);
  }

  return {clear};
}
