import { useState, type FormEvent, type ReactNode } from 'react'
import Button from '../components/Button.tsx'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined

const URI = ['Pinatay', 'Nawala', 'Pinahirapan', 'Ikinulong']
const UGNAYAN = ['Kapamilya', 'May pahintulot ng pamilya', 'Mananaliksik']

const input =
  'block min-h-12 w-full border-2 border-ink bg-transparent px-3 py-2 text-[17px] leading-normal placeholder:text-muted'

type Status = 'idle' | 'sending' | 'sent' | 'error'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[15px] font-bold leading-normal">{label}</span>
      {children}
    </label>
  )
}

function Choices({ legend, name, options }: { legend: string; name: string; options: string[] }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[15px] font-bold leading-normal">{legend}</legend>
      <div className="flex flex-wrap gap-x-6">
        {options.map((o, i) => (
          <label key={o} className="flex min-h-11 items-center gap-2 text-[17px]">
            {/* required on one radio covers the whole group */}
            <input type="radio" name={name} value={o} required={i === 0} className="size-5 accent-ink" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function MagAmbag() {
  const [status, setStatus] = useState<Status>('idle')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      if (!ENDPOINT) throw new Error('VITE_FORM_ENDPOINT is not set')
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!res.ok) throw new Error(`Form endpoint answered ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section className="wrap grid gap-x-16 gap-y-12 pb-20 pt-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pb-28 md:pt-16">
      <div>
        <h1 className="display text-[clamp(64px,8vw,112px)]">
          Dagdagan
          <br />
          ang talaan
        </h1>
        <p className="mt-8 max-w-[52ch] text-[19px] leading-[1.6]">
          May alam kang biktima na wala pa sa mapa? Ibahagi ang kaniyang kuwento. Kailangan ng ebidensya, at susuriin
          muna ang bawat entry bago ilagay sa mapa.
        </p>
        <div className="rule-thin mt-10 max-w-[52ch] pt-4">
          <h2 className="text-[17px] font-bold leading-normal">Mga tanggap na ebidensya</h2>
          <p className="mt-2 text-base leading-[1.55]">
            Lumang pahayagan, dokumento ng korte, sinumpaang salaysay, ulat ng human rights group, o pagkilala ng
            HRVCB o Bantayog ng mga Bayani.
          </p>
        </div>
      </div>

      <div className="rule-heavy pt-8">
        {status === 'sent' ? (
          <p role="status" className="text-[22px] font-bold leading-[1.3]">
            Natanggap. Susuriin ito bago ilagay sa mapa.
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-7">
            <Field label="Buong pangalan ng biktima">
              <input name="pangalan" required autoComplete="off" placeholder="Juan dela Cruz" className={input} />
            </Field>

            <div className="grid gap-7 sm:grid-cols-2">
              <Field label="Edad noon">
                <input name="edad" inputMode="numeric" autoComplete="off" placeholder="21" className={input} />
              </Field>
              <Field label="Hanapbuhay">
                <input name="hanapbuhay" autoComplete="off" placeholder="Magsasaka" className={input} />
              </Field>
              <Field label="Lalawigan at bayan">
                <input name="lugar" autoComplete="off" placeholder="Kalinga, Tinglayan" className={input} />
              </Field>
              <Field label="Petsa ng pangyayari">
                <input name="petsa" autoComplete="off" placeholder="Abril 1980" className={input} />
              </Field>
            </div>

            <Choices legend="Ano ang nangyari" name="uri" options={URI} />

            <Field label="Ang kaniyang kuwento">
              <textarea
                name="kuwento"
                required
                rows={7}
                placeholder="Sino siya bago ang pangyayari? Ano ang kaniyang buhay, pamilya, at pinaglaban?"
                className={`${input} resize-y`}
              />
            </Field>

            <Field label="Sanggunian o ebidensya">
              <input
                name="sanggunian"
                required
                autoComplete="off"
                placeholder="Link, pamagat ng pahayagan, o numero ng dokumento"
                className={input}
              />
            </Field>

            <Choices legend="Ano ang ugnayan mo sa biktima" name="ugnayan" options={UGNAYAN} />

            <label className="flex gap-3 text-base leading-[1.55]">
              <input type="checkbox" name="pahintulot" value="oo" required className="mt-1 size-5 shrink-0 accent-ink" />
              <span>
                Pinapayagan kong gamitin ang impormasyong ito ayon sa Data Privacy Act of 2012 (R.A. 10173). Hindi
                ilalathala ang aking pangalan o email.
              </span>
            </label>

            {/* Formspree honeypot: bots fill it, people never see it */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button type="submit" disabled={status === 'sending'} className="disabled:opacity-60">
                Ipasa para suriin
              </Button>
              <p role="status" className="text-base font-bold leading-normal">
                {status === 'sending' && 'Ipinapasa…'}
                {status === 'error' && 'Hindi naipasa. Subukan muli.'}
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
