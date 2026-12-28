/*
  Opens a project part that was locked with scripts/lock-part.mjs. The file
  is encrypted, so without the code neither the text nor the pictures can be
  read, not even from the network tab or the repository.

  A short code can still be found by trying every combination. ITERATIONS
  makes each try slow, but this is a light lock, not a vault.
*/
export const ITERATIONS = 1_500_000

/*
  Returns the part, with each picture's name replaced by a blob: address.
  Returns null when the code is wrong. Throws when the file cannot be loaded.
*/
export async function openLockedPart(url, code) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Could not load ${url}`)
  const file = await response.arrayBuffer()

  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: file.slice(0, 16), iterations: ITERATIONS },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  )

  let plain
  try {
    plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: file.slice(16, 28) }, key, file.slice(28))
  } catch {
    return null // AES-GCM refuses to decrypt with the wrong key
  }

  const jsonEnd = 4 + new DataView(plain).getUint32(0)
  const { part, files } = JSON.parse(new TextDecoder().decode(plain.slice(4, jsonEnd)))

  const addresses = {}
  let at = jsonEnd
  for (const { name, size } of files) {
    addresses[name] = URL.createObjectURL(new Blob([plain.slice(at, at + size)], { type: 'image/jpeg' }))
    at += size
  }
  for (const group of ['shots', 'schematics', 'routing', 'view3d']) {
    part[group] = part[group]?.map(([name, caption]) => [addresses[name], caption])
  }
  return part
}
