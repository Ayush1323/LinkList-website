import { useSeo } from '../hooks/useSeo';
import { PAGES } from '../data/seo';
import { SHORTCUTS, IN_TOOL_KEYS } from '../data/content';
import PageHeader from '../components/Common/PageHeader';
import { Keys } from '../components/Common';
import ShortcutsSection from '../sections/Shortcuts/ShortcutsSection';

const SHOT_KEYS = [
  ['V', 'Select / move / resize'], ['P', 'Pencil'], ['A', 'Arrow'], ['L', 'Line'], ['R', 'Rectangle'], ['O', 'Ellipse'],
  ['H', 'Highlighter'], ['T', 'Text'], ['N', 'Numbered step'], ['B', 'Blur / pixelate'], ['X', 'Eraser'],
];

export default function ShortcutsPage() {
  useSeo(PAGES['/shortcuts']);
  return (
    <>
      <PageHeader eyebrow="Keyboard shortcuts" title="Every LinkLens Keyboard Shortcut, In One Place." lead="Start any tool from the keyboard, jump between tools, and edit screenshots without reaching for the mouse." />
      <ShortcutsSection id="keyboard" compact />
      <section className="section section-navy" aria-labelledby="ref-title">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="ref-title" className="text-3xl font-extrabold text-white">Tool shortcuts</h2>
            <table className="mt-6 w-full text-left text-[15px]">
              <thead><tr className="border-b border-white/10 text-sm text-slate-500"><th scope="col" className="py-3 font-medium">Tool</th><th scope="col" className="py-3 font-medium">Keys</th><th scope="col" className="hidden py-3 font-medium sm:table-cell">Default</th></tr></thead>
              <tbody>
                {SHORTCUTS.map((s) => (
                  <tr key={s.tool} className="border-b border-white/5">
                    <td className="py-3 pr-3 text-slate-200">{s.tool}</td>
                    <td className="py-3"><Keys keys={s.keys} size="sm" /></td>
                    <td className="hidden py-3 text-sm text-slate-400 sm:table-cell">{s.default ? 'Suggested by Chrome' : 'Assign in Chrome'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-extrabold text-white">While a tool is on</h2>
              <ul className="mt-6 space-y-3">
                {IN_TOOL_KEYS.map((k) => (
                  <li key={k.text} className="flex flex-wrap items-center gap-3 text-slate-300"><Keys keys={k.keys} size="sm" />{k.keys2 && <>/<Keys keys={k.keys2} size="sm" /></>}<span className="text-[15px]">{k.text}</span></li>
                ))}
                <li className="text-[15px] text-slate-400">Any tool shortcut switches straight to that tool; pressing the same one again turns it off.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-white">Screenshot editor</h2>
              <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                {SHOT_KEYS.map(([k, l]) => <li key={k} className="flex items-center gap-2.5 text-[14.5px] text-slate-300"><Keys keys={[k]} size="sm" />{l}</li>)}
              </ul>
              <p className="mt-5 text-[14.5px] leading-relaxed text-slate-400">Undo <Keys keys={['Ctrl/⌘', 'Z']} size="sm" />, redo <Keys keys={['Ctrl/⌘', 'Y']} size="sm" />, copy <Keys keys={['Ctrl/⌘', 'C']} size="sm" />, download <Keys keys={['Ctrl/⌘', 'D']} size="sm" />, save <Keys keys={['Ctrl/⌘', 'S']} size="sm" />. Hold Shift for straight lines, squares and circles; Delete removes the selected annotation; Enter or double-click captures the selected area.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-light" aria-labelledby="custom-title">
        <div className="container-x max-w-3xl">
          <h2 id="custom-title" className="text-3xl font-extrabold text-slate-900">Customising shortcuts</h2>
          <ol className="mt-6 list-decimal space-y-3 pl-5 text-[16px] leading-relaxed text-slate-600">
            <li>Open <code className="rounded bg-slate-100 px-1.5">chrome://extensions/shortcuts</code> in Chrome (type it in the address bar).</li>
            <li>Find LinkLens and click the pencil next to the tool you want.</li>
            <li>Press the key combination you prefer. Letters were chosen to avoid browser keys such as Alt+D (address bar) and Alt+F (menu).</li>
            <li>On Windows, Alt+E can collide with Chrome&apos;s own menu accelerator - rebind it there if it does not fire.</li>
          </ol>
        </div>
      </section>
    </>
  );
}
