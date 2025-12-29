import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-blue-900 text-white">
            <div className="container-custom py-12">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Seals Valves & Piping Equipment, LLC</h3>
                        <p className="text-blue-100 mb-2">[CITY], Texas</p>
                        <p className="text-blue-100 mb-2">Phone: <a href="tel:[PHONE]" className="hover:text-white">[PHONE]</a></p>
                        <p className="text-blue-100">Email: <a href="mailto:[EMAIL]" className="hover:text-white">[EMAIL]</a></p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-blue-100 hover:text-white">Home</Link></li>
                            <li><Link href="/rfq" className="text-blue-100 hover:text-white">Request Quote</Link></li>
                            <li><Link href="/contact" className="text-blue-100 hover:text-white">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Business Scope */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">What We Provide</h3>
                        <ul className="space-y-2 text-blue-100">
                            <li>Seals & Gaskets</li>
                            <li>Valves</li>
                            <li>Piping Equipment</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-blue-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-blue-100 text-sm">
                        © {currentYear} Seals Valves & Piping Equipment, LLC. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="text-blue-100 hover:text-white text-sm">Privacy Policy</Link>
                        <Link href="/terms" className="text-blue-100 hover:text-white text-sm">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
