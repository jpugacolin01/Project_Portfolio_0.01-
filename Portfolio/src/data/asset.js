/*
  Turns the name of a file in /public into an address that works wherever
  the site is served from. Use it for every image and download:
    asset('projects/pinball.jpg')
  Pictures from an unlocked part already have a blob: address, which is
  returned as it is.
*/
export const asset = (path) => (path.startsWith('blob:') ? path : import.meta.env.BASE_URL + path)
