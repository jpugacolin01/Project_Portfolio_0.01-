/*
  Turns the name of a file in /public into an address that works wherever
  the site is served from. Use it for every image and download:
    asset('projects/pinball.jpg')
*/
export const asset = (path) => import.meta.env.BASE_URL + path
