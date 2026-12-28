/*
  Encrypts one project part (text and pictures) into a single file that the
  site can only open with the access code. See src/data/lockedPart.js for
  the reading side.

    PART_CODE=... node scripts/lock-part.mjs <folder> <output file>

  <folder> holds part.json (same shape as a part in src/data/projects.js)
  and the pictures it names. Keep that folder and the code out of the
  repository: the repository is public.

  File layout: 16 bytes salt, 12 bytes iv, then AES-GCM ciphertext of
  [4 bytes length of the JSON][JSON { part, files }][the pictures, joined].
*/
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ITERATIONS } from '../src/data/lockedPart.js'

const [folder, output] = process.argv.slice(2)
const code = process.env.PART_CODE
if (!folder || !output || !code) throw new Error('Usage: PART_CODE=... node scripts/lock-part.mjs <folder> <output file>')

const part = JSON.parse(readFileSync(join(folder, 'part.json'), 'utf8'))
const names = ['shots', 'schematics', 'routing', 'view3d'].flatMap((group) => (part[group] ?? []).map(([name]) => name))
const pictures = names.map((name) => readFileSync(join(folder, name)))
const files = names.map((name, i) => ({ name, size: pictures[i].length }))

const json = Buffer.from(JSON.stringify({ part, files }))
const length = Buffer.alloc(4)
length.writeUInt32BE(json.length)

const salt = crypto.getRandomValues(new Uint8Array(16))
const iv = crypto.getRandomValues(new Uint8Array(12))
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey'])
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS },
  base,
  { name: 'AES-GCM', length: 256 },
  false,
  ['encrypt'],
)
const locked = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, Buffer.concat([length, json, ...pictures]))

writeFileSync(output, Buffer.concat([salt, iv, Buffer.from(locked)]))
console.log(`${output}: ${names.length} pictures, ${(locked.byteLength / 1e6).toFixed(1)} MB`)
