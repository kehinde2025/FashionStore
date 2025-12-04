import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-cream text-deep mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:justify-between gap-6">
          <div>
            <div className="text-2xl font-bold">ModaCasa</div>
            <p className="text-sm text-muted mt-2">Curated fashion for everyday elegance.</p>
          </div>

          <div className="flex gap-8 flex-wrap text-sm">
            <div>
              <h4 className="font-semibold">Company</h4>
              <ul className="mt-2 space-y-1">
                <li><Link href="#">About</Link></li>
                <li><Link href="#">Careers</Link></li>
                <li><Link href="#">Press</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold">Support</h4>
              <ul className="mt-2 space-y-1">
                <li><Link href="#">Contact</Link></li>
                <li><Link href="#">Shipping</Link></li>
                <li><Link href="#">Returns</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-sand/40 mt-6 pt-6 text-sm text-muted text-center">
          © {new Date().getFullYear()} ModaCasa. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
