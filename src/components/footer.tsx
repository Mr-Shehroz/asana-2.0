import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10 pb-6">
      <div className="max-w-[1460px] mx-auto px-4 xl:px-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="bg-gradient-to-tr from-indigo-700 to-indigo-400 rounded-md p-2 flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 12l2 2 4-4" />
                </svg>
              </span>
              <span className="font-bold text-lg text-gray-100 tracking-tight">
                Asana{" "}
                <span className="text-indigo-300">2.0</span>
              </span>
            </Link>
            <p className="text-sm max-w-xs">
              Streamline your workflow with intelligent automation and real-time collaboration.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-gray-100 font-semibold mb-4 text-sm uppercase tracking-wider">Product</h3>
            <ul className="space-y-2">
              <li><Link href="/features" className="hover:text-white transition text-sm">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition text-sm">Pricing</Link></li>
              <li><Link href="/integrations" className="hover:text-white transition text-sm">Integrations</Link></li>
              <li><Link href="/roadmap" className="hover:text-white transition text-sm">Roadmap</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-gray-100 font-semibold mb-4 text-sm uppercase tracking-wider">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/docs" className="hover:text-white transition text-sm">Documentation</Link></li>
              <li><Link href="/guides" className="hover:text-white transition text-sm">Guides</Link></li>
              <li><Link href="/blog" className="hover:text-white transition text-sm">Blog</Link></li>
              <li><Link href="/support" className="hover:text-white transition text-sm">Support</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-gray-100 font-semibold mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-white transition text-sm">About</Link></li>
              <li><Link href="/careers" className="hover:text-white transition text-sm">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-white transition text-sm">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition text-sm">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mb-6"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Asana 2.0. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/terms" className="text-sm text-gray-400 hover:text-gray-200 transition">
              Terms
            </Link>
            <Link href="/privacy" className="text-sm text-gray-400 hover:text-gray-200 transition">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;