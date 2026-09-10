import InvoiceStatus from '@/app/ui/invoices/status';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col gap-6 p-12">
      <h1 className="text-2xl font-bold">Invoice status badges</h1>
      <div className="flex items-center gap-4">
        <InvoiceStatus status="pending" />
        <InvoiceStatus status="paid" />
        <InvoiceStatus status="late" />
        <InvoiceStatus status="draft" />
        <InvoiceStatus status="overdue" />
      </div>
    </main>
  );
}