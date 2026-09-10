import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRightIcon,
  ArrowsRightLeftIcon,
  DocumentTextIcon,
  FolderIcon,
  NewspaperIcon,
  TagIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import FinSphereLogo from '@/app/ui/finsphere-logo';
import styles from '@/app/ui/home.module.css';
import { lusitana } from '../app/ui/fonts.js';

const features = [
  {
    name: 'Customer management',
    description: 'Create, edit, and search your clients with clear activity and totals.',
    icon: UserGroupIcon,
  },
  {
    name: 'Products catalog',
    description: 'Track services and SKUs with consistent pricing and currencies.',
    icon: TagIcon,
  },
  {
    name: 'Projects tracking',
    description: 'Plan and monitor project status and billables at a glance.',
    icon: FolderIcon,
  },
  {
    name: 'Invoices & PDF',
    description: 'Generate invoices, update status, and download professional PDFs.',
    icon: DocumentTextIcon,
  },
  {
    name: 'Currency converter',
    description: 'Quick, reliable conversions—also available as a dashboard widget.',
    icon: ArrowsRightLeftIcon,
  },
  {
    name: 'Financial news feed',
    description: 'Stay informed with a curated feed right inside your workspace.',
    icon: NewspaperIcon,
  },
];

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col bg-white text-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-gray-100 px-6 py-4 md:px-12">
        <FinSphereLogo />
        <Link
          href="/login"
          className="flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
        >
          Log in <ArrowRightIcon className="w-4" />
        </Link>
      </header>

      {/* Hero */}
      <section className="flex flex-col gap-10 px-6 py-16 md:flex-row md:items-center md:px-12 md:py-24">
        <div className="flex flex-col gap-6 md:w-1/2">
          <span className="self-start rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
            New • Currency &amp; News widgets included
          </span>
          <h1 className={`${lusitana.className} text-4xl font-bold leading-tight tracking-tight md:text-5xl`}>
            Run your business from one dashboard
          </h1>
          <div className="h-1 w-12 rounded-full bg-indigo-600" aria-hidden="true" />
          <p className="text-base text-gray-600 md:text-lg">
            FinSphere helps freelancers and small teams manage customers,
            products, projects, and invoices—plus a built-in currency converter
            and financial news feed—so you can focus on getting paid and
            growing.
          </p>
          <Link
            href="/login"
            className="flex items-center gap-2 self-start rounded-md bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
          >
            Get started <ArrowRightIcon className="w-4" />
          </Link>
        </div>
        <div className="md:w-1/2">
          <div className="relative">
            {/* Dotted grid backdrop */}
            <div className={styles.heroPattern} aria-hidden="true" />
            {/* Logo and dashboard screenshots */}
            <div className="rounded-xl border border-dashed border-gray-300 bg-white/60 p-6 shadow-sm backdrop-blur">
              {/* Desktop hero image */}
              <Image
                src="/hero-desktop.png"
                width={1000}
                height={760}
                className="hidden w-full md:block"
                alt="Screenshots of the FinSphere dashboard showing the desktop layout"
                priority
              />
              {/* Mobile hero image */}
              <Image
                src="/hero-mobile.png"
                width={560}
                height={620}
                className="block w-full md:hidden"
                alt="Screenshots of the FinSphere dashboard showing the mobile layout"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 px-6 py-16 md:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            Everything you need to operate professionally
          </h2>
          <p className="mt-3 text-gray-600">
            Clean information architecture, fast navigation, and practical tools
            built on modern Next.js patterns.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.name}
                className="flex gap-4 rounded-xl border border-gray-200 bg-white p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{feature.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call to action */}
      <section className="px-6 py-12 md:px-12">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-2xl bg-indigo-600 px-8 py-8 text-white md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-semibold">
              Ready to streamline your workflow?
            </h2>
            <p className="mt-1 text-sm text-indigo-100">
              Log in to access the full FinSphere dashboard experience.
            </p>
          </div>
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-50"
          >
            Log in <ArrowRightIcon className="w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto flex flex-col gap-2 border-t border-gray-100 px-6 py-6 text-xs text-gray-500 md:flex-row md:items-center md:justify-between md:px-12">
        <p>© 2025 FinSphere</p>
        <p>MIT xPro Capstone Project</p>
      </footer>
    </main>
  );
}