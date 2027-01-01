'use client';

import { useState } from 'react';
import { Activity, ArrowRight, Boxes, Cpu, Database, GitPullRequest, HardDrive, Linkedin, Mail, Menu, Network, ScrollText, Server, Shield, X } from 'lucide-react';
import Link from 'next/link';
import { ViewCvLink } from '@/components/view-cv-link';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Journey', href: '/journey' },
  { label: 'Skills', href: '/skills' },
  { label: 'Contact', href: '/contact' },
];

const migrationSteps = [
  { title: 'Start with two nodes', detail: 'Set up the Kubernetes cluster while applications were still running on dedicated Docker servers.', icon: Boxes },
  { title: 'Move one application', detail: 'Migrate an application into Kubernetes, freeing up the server it used to run on.', icon: ArrowRight },
  { title: 'Add the freed server', detail: 'Join that server to the cluster, then repeat the process for the next application.', icon: Server },
];

const outcomes = [
  {
    title: 'Distributed storage',
    metric: '79 persistent volumes with two replicas',
    description: 'Designed Longhorn storage classes for different workloads and managed replica placement on dedicated NVMe disks.',
    icon: Database,
  },
  {
    title: 'Data optimization',
    metric: '4.31 TiB reclaimed',
    description: 'Applied lossless raster compression across 429 validated datasets. Used database records to identify and remove 15,333 unreferenced files.',
    icon: HardDrive,
  },
  {
    title: 'Centralized logging',
    metric: '2.05+ billion log events',
    description: 'Deployed Elasticsearch and Kibana with Fluent Bit collection. The Kibana dashboard shows this volume over a 15-month window and lets me investigate by namespace, pod, or node.',
    icon: ScrollText,
  },
  {
    title: 'Service reliability',
    metric: '27 public endpoints monitored',
    description: 'Built dashboards for availability, response time, SLOs, and error budgets with Prometheus, Grafana, and Blackbox Exporter.',
    icon: Activity,
  },
  {
    title: 'Cluster networking',
    metric: 'Consolidated application routing',
    description: 'Designed application exposure with Traefik, Gateway API, and MetalLB. Consolidated routing and reduced direct LoadBalancer exposure for migrated services.',
    icon: Network,
  },
  {
    title: 'Deployment automation',
    metric: 'About 60 minutes to 1 minute',
    description: 'Cut the time of a documented deployment workflow using in-cluster GitHub Actions runners and SonarQube quality gates.',
    icon: GitPullRequest,
  },
  {
    title: 'Runtime security and recovery',
    metric: 'Independent cloud backups',
    description: 'Operate Falco and Falcosidekick for runtime security, Kubernetes RBAC for access control, and Vault for secrets. Maintain backup workflows with an independent cloud destination.',
    icon: Shield,
  },
  {
    title: 'Workstation backup agent',
    metric: 'Daily, versioned workstation backups',
    description: 'Built a Go agent that copies selected employee folders to centralized QNAP storage, keeps backup history, and supports file recovery.',
    icon: Server,
  },
  {
    title: 'CPU-based LLM inference',
    metric: '26–35% higher prompt-processing throughput',
    description: 'Deployed llama.cpp workloads on Kubernetes and measured the throughput gain after tuning in a controlled benchmark.',
    icon: Cpu,
  },
];

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300';

export default function Journey() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="relative z-10 border-b border-slate-800 bg-slate-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className={`flex items-center gap-3 rounded-lg ${focus}`}>
            <span className="text-xl font-bold">Mehdi Chebbi</span>
          </Link>
          <button
            type="button"
            aria-controls="journey-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen(!menuOpen)}
            className={`rounded-lg p-2 text-sky-200 md:hidden ${focus}`}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav
            id="journey-navigation"
            aria-label="Main navigation"
            className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-slate-800 bg-slate-950 p-4 md:static md:flex md:flex-row md:border-0 md:p-0`}
          >
            {navigation.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={href === '/journey' ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-4 py-2 text-sm transition-colors hover:bg-slate-800 ${focus} ${href === '/journey' ? 'bg-sky-400/15 font-medium text-sky-200' : 'text-slate-300'}`}
              >
                {label}
              </Link>
            ))}
            <ViewCvLink />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section aria-labelledby="oss-role" className="relative isolate grid gap-6 overflow-hidden border-b border-slate-800 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(14,165,233,0.13),transparent_65%)]" />
          <div>
            <p className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-sky-300">Sahara and Sahel Observatory</p>
            <h1 id="oss-role" className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Infrastructure Architect <br className="hidden sm:block" />&amp; DevOps Engineer
            </h1>
          </div>
          <p className="font-mono text-sm text-slate-300"><time dateTime="2025-09">September 2025</time>–Present</p>
        </section>

        <section aria-labelledby="migration-title" className="py-10 sm:py-14">
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <h2 id="migration-title" className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                Growing the cluster one migration at a time
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-slate-300">
                Each legacy server ran one Docker application. By moving the app first, I could reuse its server to grow the Kubernetes cluster as the migration progressed. The resulting platform provides 238 CPU cores and about 680 GiB of RAM across control-plane and worker nodes.
              </p>
            </div>

            <ol aria-label="Migration sequence" className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/60 px-5 sm:px-7">
              {migrationSteps.map(({ title, detail, icon: Icon }) => (
                <li key={title} className="flex items-start gap-4 py-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-sky-400/25 bg-sky-400/10 text-sky-300">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="operations-title" className="border-t border-slate-800 pb-12 pt-8 sm:pb-16">
          <h2 id="operations-title" className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Improving the production platform</h2>
          <ul className="mt-5 divide-y divide-slate-800">
            {outcomes.map(({ title, metric, description, icon: Icon }) => (
              <li key={title} className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:gap-8">
                <div className="flex items-start gap-3">
                  <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-sky-300" />
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 font-mono text-sm text-sky-300">{metric}</p>
                  </div>
                </div>
                <p className="pl-8 leading-relaxed text-slate-300 sm:pl-0">{description}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-slate-400 sm:px-6 lg:px-8">
          <p>Mehdi Chebbi · Platform &amp; DevOps Engineer</p>
          <div className="flex gap-5">
            <a href="https://www.linkedin.com/in/mehdi-chebbi22/" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 hover:text-sky-300 ${focus}`}>
              <Linkedin aria-hidden="true" className="size-4" /> LinkedIn
            </a>
            <a href="mailto:mehdichebbi111@gmail.com" className={`inline-flex items-center gap-2 hover:text-sky-300 ${focus}`}>
              <Mail aria-hidden="true" className="size-4" /> Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
