const focus = [
  ['Medical imaging', 'Brain CT analysis is a main area of interest in my biomedical research.'],
  ['Scientific informatics and data', 'Data science and validation applied to biomedical work.'],
  ['Biomedical sensors', 'Sensor systems for measuring biomedical signals.'],
];

const roles = [
  ['Student Intern', 'NIOT'],
  ['Coordinator', 'IIC'],
];

const linkedin = 'https://www.linkedin.com/in/harisharan-bme-core';
const github = 'https://github.com/Harisharandbme';

export default function App() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 font-sans sm:py-20">
      <header className="flex flex-col-reverse gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-6xl leading-none sm:text-8xl">Harisharan D</h1>
          <p className="mt-6 max-w-xl text-xl text-zinc-300">
            Final-year Biomedical Engineering student in Chennai, working on medical imaging,
            scientific informatics and sensor systems.
          </p>
          <p className="mt-6 flex gap-6 text-blue-400">
            <a className="underline" href={linkedin}>LinkedIn</a>
            <a className="underline" href={github}>GitHub</a>
          </p>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}profile.jpg`}
          alt="Harisharan D"
          width={200}
          height={200}
          className="h-48 w-48 shrink-0 rounded-full border border-zinc-700 object-cover"
        />
      </header>

      <section className="mt-24">
        <h2 className="font-display text-4xl">What I work on</h2>
        <dl className="mt-8 divide-y divide-zinc-800 border-y border-zinc-800">
          {focus.map(([name, text]) => (
            <div key={name} className="grid gap-2 py-6 sm:grid-cols-[1fr_2fr]">
              <dt className="text-lg font-semibold">{name}</dt>
              <dd className="text-zinc-400">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20 grid gap-12 sm:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl">Roles</h2>
          <ul className="mt-6 space-y-3">
            {roles.map(([role, place]) => (
              <li key={place}>
                {role}, <span className="text-zinc-400">{place}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-4xl">Tools and goals</h2>
          <p className="mt-6">MATLAB, Python and Java.</p>
          <p className="mt-3 text-zinc-400">Preparing for GATE 2027.</p>
        </div>
      </section>
    </main>
  );
}
