import { motion } from 'framer-motion'

const sentinelStages = [
  { step: '01', title: 'Telemetry sources', detail: 'Cloud audit events · service logs · infrastructure signals', layer: 'INPUT' },
  { step: '02', title: 'Ingestion & normalisation', detail: 'Go ingestion API · schema validation · enrichment', layer: 'COLLECT' },
  { step: '03', title: 'Event pipeline', detail: 'Queue / stream · buffering · retry and dead-letter handling', layer: 'PROCESS' },
  { step: '04', title: 'Detection & analysis', detail: 'Python detection workers · rules · anomaly scoring', layer: 'DETECT' },
  { step: '05', title: 'Persistence & response', detail: 'Findings store · alert delivery · dashboards and audit trail', layer: 'RESPOND' },
]

const deliveryStages = [
  ['01', 'Event setup', 'Organiser and event configuration'],
  ['02', 'Registration', 'Attendee details and ticket allocation'],
  ['03', 'Payment & confirmation', 'Transaction status and ticket issuance'],
  ['04', 'Check-in operations', 'Attendee validation and entry workflow'],
]

export function EngineeringSystems() {
  return (
    <section id="systems" className="section-padding border-y border-border">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-10 grid gap-5 md:mb-14 md:grid-cols-2 md:items-end"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="section-eyebrow">System thinking</p>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight md:text-6xl">Beyond the interface.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground md:justify-self-end">
            I approach engineering as a connected system: how data enters, how services communicate, where state lives, and how teams operate what gets shipped.
          </p>
        </motion.div>

        <motion.article
          className="overflow-hidden rounded-3xl border border-border bg-card/30"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col gap-3 border-b border-border p-5 md:flex-row md:items-center md:justify-between md:p-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">Architecture study · SentinelX</p>
              <h3 className="mt-2 font-display text-2xl font-medium md:text-3xl">Cloud detection pipeline</h3>
            </div>
            <span className="w-fit rounded-full border border-border px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">Proposed architecture · In development</span>
          </div>

          <div className="grid gap-3 p-5 md:grid-cols-5 md:gap-2 md:p-7">
            {sentinelStages.map((stage, index) => (
              <div key={stage.step} className="relative">
                <div className="h-full rounded-2xl border border-border bg-background p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-primary">{stage.step}</span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">{stage.layer}</span>
                  </div>
                  <h4 className="mt-5 text-sm font-semibold leading-5">{stage.title}</h4>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{stage.detail}</p>
                </div>
                {index < sentinelStages.length - 1 && (
                  <span aria-hidden="true" className="absolute -right-2 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-[10px] text-primary md:flex">›</span>
                )}
              </div>
            ))}
          </div>

          <div className="grid gap-3 border-t border-border bg-background/60 p-5 sm:grid-cols-3 md:p-7">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Service languages</p>
              <p className="mt-2 text-sm font-medium">Go · Python</p>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Infrastructure direction</p>
              <p className="mt-2 text-sm font-medium">AWS · Terraform · Docker</p>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Engineering priorities</p>
              <p className="mt-2 text-sm font-medium">Reliability · Scale · Observability</p>
            </div>
          </div>
        </motion.article>

        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="rounded-3xl border border-border bg-background p-5 md:p-7 lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">Delivery case study · Live events</p>
            <h3 className="mt-3 font-display text-2xl font-medium md:text-3xl">From event setup to attendee check-in.</h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              Delivered ticketing and registration platforms for two live events, replacing manual coordination with connected digital workflows. The engineering work covered cloud hosting, data services, storage, access control, deployment automation, and operational monitoring.
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-4">
              {deliveryStages.map(([step, title, detail]) => (
                <div key={step} className="rounded-xl border border-border bg-card/50 p-3">
                  <span className="font-mono text-[10px] text-primary">{step}</span>
                  <p className="mt-3 text-xs font-semibold">{title}</p>
                  <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card/30 p-5 md:p-7 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">Platform engineering</p>
            <h3 className="mt-3 font-display text-2xl font-medium md:text-3xl">Built to run, not just to demo.</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Production delivery includes the infrastructure and operational work behind the application: environments, managed data services, permissions, deployment workflows, and monitoring.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['AWS EC2', 'RDS', 'S3', 'Docker', 'Terraform', 'GitHub Actions', 'IAM', 'CloudWatch'].map((tool) => (
                <span key={tool} className="rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[10px] text-muted-foreground">{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
