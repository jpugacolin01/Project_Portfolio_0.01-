/*
  The sections of the page, in scroll order, and what the 3D model does
  while each one is on screen. Change the order here and in App.jsx to
  reorder the page.

    explode   1 = parts fully apart, 0 = assembled
    x         where the model sits: 0 = centre, 0.24 = a quarter of the
              screen to the right, negative = left (wide screens only)
    opacity   how strongly the model shows
    scale     size of the model

  Between two sections the model glides from one set of values to the next.
*/
export const SECTIONS = [
  { id: 'top', label: null, model: { explode: 1, x: 0.12, opacity: 1, scale: 1 } },
  { id: 'resume', label: 'Resume', model: { explode: 0.5, x: 0.25, opacity: 1, scale: 0.86 } },
  { id: 'about', label: 'About me', model: { explode: 0, x: -0.25, opacity: 1, scale: 0.8 } },
  { id: 'projects', label: 'Projects', model: { explode: 0, x: 0, opacity: 0.13, scale: 1.25 } },
]

/* Phones have no room beside the text: the model stays centred and fades back. */
export const PHONE_MODEL = { x: 0, opacityBehindText: 0.2 }
