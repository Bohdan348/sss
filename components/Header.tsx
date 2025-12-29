'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="container-custom">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <div className="text-2xl font-bold text-blue-900">
                            <span className="text-blue-700">SVP</span> Equipment
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-900 hover:text-blue-700 font-medium transition-colors">
                            Home
                        </Link>
                        <Link href="/rfq" className="text-gray-900 hover:text-blue-700 font-medium transition-colors">
                            Request Quote
                        </Link>
                        <Link href="/contact" className="text-gray-900 hover:text-blue-700 font-medium transition-colors">
                            Contact
                        </Link>
                    </nav>

                    {/* Phone CTA */}
                    <div className="hidden md:block">
                        <a
                            href="tel:[PHONE]"
                            className="inline-flex items-center px-4 py-2 text-blue-700 font-semibold hover:text-blue-900 transition-colors"
                        >
                            📞 [PHONE]
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-100">
                        <nav className="flex flex-col space-y-4">
                            <Link href="/" className="text-gray-900 hover:text-blue-700 font-medium">
                                Home
                            </Link>
                            <Link href="/rfq" className="text-gray-900 hover:text-blue-700 font-medium">
                                Request Quote
                            </Link>
                            <Link href="/contact" className="text-gray-900 hover:text-blue-700 font-medium">
                                Contact
                            </Link>
                            <a href="tel:[PHONE]" className="text-blue-700 font-semibold">
                                📞 [PHONE]
                            </a>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
