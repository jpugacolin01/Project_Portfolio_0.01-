import { useState } from 'react'
import { asset } from '../data/asset.js'
import { openLockedPart } from '../data/lockedPart.js'
import { Lock } from './ui/icons.jsx'

const opened = new Map() // file -> the unlocked part, kept until the page is reloaded

const MESSAGES = {
  wrong: 'That code is not right. Try again.',
  failed: 'The files could not be loaded. Check your connection and try again.',
}

/*
  Asks for the access code, then hands the unlocked part to `children`:
    <LockedPart file="projects/x/pcb.locked">{(data) => ...}</LockedPart>
*/
export default function LockedPart({ file, children }) {
  const [part, setPart] = useState(opened.get(file))
  const [code, setCode] = useState('')
  const [state, setState] = useState('idle') // idle | busy | wrong | failed

  if (part) return children(part)

  async function submit(event) {
    event.preventDefault()
    if (state === 'busy') return
    setState('busy')
    try {
      const result = await openLockedPart(asset(file), code.trim())
      if (!result) {
        setState('wrong')
        setCode('')
        return
      }
      opened.set(file, result)
      setPart(result)
    } catch {
      setState('failed')
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col items-start gap-5">
      <Lock className="size-8" />
      <div>
        <h4 className="text-xl font-medium">This section is restricted</h4>
        <p className="mt-1 max-w-[52ch] text-soft">Enter the access code to see the PCB design.</p>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-2">
          <span className="label">Access code</span>
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            required
            value={code}
            onChange={(event) => setCode(event.target.value)}
            aria-invalid={state === 'wrong'}
            aria-describedby="lock-message"
            className="h-12 w-44 rounded-[10px] border border-white/50 bg-transparent px-4 font-mono text-lg tracking-[0.3em] outline-offset-3 focus-visible:outline-2 focus-visible:outline-ink"
          />
        </label>
        <button type="submit" disabled={state === 'busy'} className="pill pill-solid h-12 disabled:opacity-60">
          {state === 'busy' ? 'Unlocking…' : 'Unlock'}
        </button>
      </div>
      <p id="lock-message" role="status" className="min-h-6">
        {MESSAGES[state]}
      </p>
    </form>
  )
}
