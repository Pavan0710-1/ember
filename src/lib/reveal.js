const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const active = new Set();

motionPreference.addEventListener('change', () => {
  if (motionPreference.matches) active.forEach(animation => animation.cancel());
});

export function play(element, frames, duration = 620, delay = 0) {
  if (!element || motionPreference.matches || !element.animate) return;
  element.getAnimations().filter(animation => active.has(animation)).forEach(animation => animation.cancel());
  const animation = element.animate(frames, {
    duration, delay, easing: 'cubic-bezier(.17,.76,.25,1)', fill: 'backwards',
  });
  active.add(animation);
  animation.finished.then(() => active.delete(animation), () => active.delete(animation));
}

export function revealPhoto(photo, direction = 1) {
  const edge = direction > 0 ? '0 93% 0 0' : '0 0 0 93%';
  play(photo, [
    { clipPath: 'inset(' + edge + ')', transform: 'scale(1.14) translateX(' + direction * 3 + '%)' },
    { clipPath: 'inset(0)', transform: 'scale(1)' },
  ], 760);
}
