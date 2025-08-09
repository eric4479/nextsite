import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-12 md:grid-cols-4 text-sm">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">Mission Metal Buildings</h3>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Premium metal buildings designed for Florida&apos;s unique climate.</p>
          <p className="mt-4 font-medium text-slate-900 dark:text-slate-200"><a href="tel:+13219775059">(321) 977-5059</a></p>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/products" className="hover:text-primary-600">Products</Link></li>
            <li><Link href="/gallery" className="hover:text-primary-600">Gallery</Link></li>
            <li><Link href="/blog" className="hover:text-primary-600">Articles</Link></li>
            <li><Link href="/faq" className="hover:text-primary-600">FAQ</Link></li>
            <li><Link href="/about" className="hover:text-primary-600">About</Link></li>
            <li><a href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform" className="hover:text-primary-600">Quote Form</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">Building Types</h4>
          <ul className="space-y-2">
            <li><Link href="/commercial-buildings" className="hover:text-primary-600">Commercial Buildings</Link></li>
            <li><Link href="/metal-garages" className="hover:text-primary-600">Metal Garages</Link></li>
            <li><Link href="/agricultural-barns" className="hover:text-primary-600">Agricultural Barns</Link></li>
            <li><Link href="/carports" className="hover:text-primary-600">Carports</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">Contact</h4>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li>Mon-Sat 8a-6p</li>
            <li><a href="https://design.missionmb.com/" className="text-primary-600">3D Designer</a></li>
            <li><a href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform" className="text-primary-600">Get a Quote</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-800 py-6 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 sm:items-center justify-between text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Mission Metal Buildings. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-primary-600">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-primary-600">Terms</Link>
            <Link href="/accessibility" className="hover:text-primary-600">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
