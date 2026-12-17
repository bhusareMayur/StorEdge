import { useState } from 'react';
import { Boxes, ArrowLeftRight, BellRing, AlertTriangle, Info, AlertOctagon } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { DUMMY_SKU_ROWS, DUMMY_MOVEMENTS, DUMMY_ALERTS } from '../data/siteData';
import usePageTitle from '../hooks/usePageTitle';

type Tab = 'inventory' | 'movement' | 'alerts';

const TABS: { id: Tab; label: string; icon: typeof Boxes }[] = [
  { id: 'inventory', label: 'Live Inventory', icon: Boxes },
  { id: 'movement', label: 'Inbound / Outbound', icon: ArrowLeftRight },
  { id: 'alerts', label: 'Alerts', icon: BellRing },
];

const ALERT_STYLE = {
  warning: { icon: AlertTriangle, cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  critical: { icon: AlertOctagon, cls: 'bg-red-50 text-red-700 border-red-200' },
  info: { icon: Info, cls: 'bg-sky-50 text-sky-700 border-sky-200' },
};

const STATUS_BADGE: Record<string, string> = {
  'In Stock': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Low Stock': 'bg-amber-50 text-amber-700 border-amber-200',
  'Dispatch Due': 'bg-red-50 text-red-700 border-red-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'In Transit': 'bg-sky-50 text-sky-700 border-sky-200',
  Scheduled: 'bg-amber-50 text-amber-700 border-amber-200',
};

export default function TechnologyPage() {
  usePageTitle('WMS Technology');
  const [tab, setTab] = useState<Tab>('inventory');

  return (
    <>
      <PageHeader
        title="WMS Technology"
        subtitle="Every client gets dashboard access to their stock — here is a preview with sample data."
      />

      <section className="bg-softgray py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
            {/* Window bar */}
            <div className="flex items-center gap-2 border-b border-line bg-softgray px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-amber-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="ml-3 text-xs font-semibold text-slate-500">
                StorEdge WMS — Client Dashboard (Preview)
              </span>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 overflow-x-auto border-b border-line p-3" role="tablist" aria-label="WMS views">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`flex shrink-0 items-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition-colors ${
                    tab === id
                      ? 'bg-navy text-white'
                      : 'text-slate-500 hover:bg-softgray hover:text-navy'
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-6">
              {tab === 'inventory' && (
                <div className="overflow-x-auto" role="tabpanel" aria-label="Live inventory">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-line text-xs font-bold uppercase tracking-wide text-slate-400">
                        <th className="pb-3 pr-4">SKU</th>
                        <th className="pb-3 pr-4">Product</th>
                        <th className="pb-3 pr-4 text-right">Qty</th>
                        <th className="pb-3 pr-4">Zone</th>
                        <th className="pb-3 pr-4">Status</th>
                        <th className="pb-3">FIFO Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {DUMMY_SKU_ROWS.map((row) => (
                        <tr key={row.sku} className="text-slate-700 transition-colors hover:bg-softgray">
                          <td className="py-3 pr-4 font-bold text-navy">{row.sku}</td>
                          <td className="py-3 pr-4">{row.product}</td>
                          <td className="py-3 pr-4 text-right font-semibold">{row.qty}</td>
                          <td className="py-3 pr-4">{row.zone}</td>
                          <td className="py-3 pr-4">
                            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE[row.status]}`}>
                              {row.status}
                            </span>
                          </td>
                          <td className="py-3">{row.fifo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {tab === 'movement' && (
                <ul className="space-y-3" role="tabpanel" aria-label="Inbound and outbound">
                  {DUMMY_MOVEMENTS.map((m) => (
                    <li
                      key={m.id}
                      className="flex flex-col gap-2 rounded-lg border border-line p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            m.type === 'Inbound'
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border-sky-200 bg-sky-50 text-sky-700'
                          }`}
                        >
                          {m.type}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-navy">
                            {m.id} <span className="font-normal text-slate-500">— {m.time}</span>
                          </p>
                          <p className="mt-0.5 text-sm text-slate-600">{m.detail}</p>
                        </div>
                      </div>
                      <span className={`shrink-0 self-start rounded-full border px-2.5 py-0.5 text-xs font-semibold sm:self-center ${STATUS_BADGE[m.status]}`}>
                        {m.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {tab === 'alerts' && (
                <ul className="space-y-3" role="tabpanel" aria-label="Alerts">
                  {DUMMY_ALERTS.map((a, i) => {
                    const style = ALERT_STYLE[a.level];
                    const Icon = style.icon;
                    return (
                      <li
                        key={i}
                        className={`flex items-start gap-3 rounded-lg border p-4 text-sm font-medium ${style.cls}`}
                      >
                        <Icon size={18} className="mt-0.5 shrink-0" />
                        {a.text}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
