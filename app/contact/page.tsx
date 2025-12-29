import type { Metadata } from 'next';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Get in touch with Seals Valves & Piping Equipment for fast quotes and industrial supply solutions in Texas.",
};

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="bg-blue-900 text-white py-16">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
                    <p className="text-xl text-blue-100">We're here to help with your industrial supply needs</p>
                </div>
            </div>

            <div className="container-custom py-16">
                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Information */}
                    <div className="bg-white p-8 rounded-lg shadow-sm">
                        <h2 className="text-2xl font-bold text-blue-900 mb-6">Get In Touch</h2>

                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">📞 Phone</h3>
                                <a href="tel:[PHONE]" className="text-blue-700 hover:text-blue-900 text-lg">
                                    [PHONE]
                                </a>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">📧 Email</h3>
                                <a href="mailto:[EMAIL]" className="text-blue-700 hover:text-blue-900 text-lg">
                                    [EMAIL]
                                </a>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">📍 Location</h3>
                                <p className="text-gray-900">[ADDRESS]</p>
                                <p className="text-gray-900">[CITY], Texas [ZIP]</p>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">🕐 Business Hours</h3>
                                <p className="text-gray-900">[HOURS]</p>
                                <p className="text-gray-900 text-sm">(Placeholder - update with actual hours)</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Request */}
                    <div className="bg-white p-8 rounded-lg shadow-sm">
                        <h2 className="text-2xl font-bold text-blue-900 mb-6">Quick Request</h2>
                        <p className="text-gray-900 mb-6">
                            Need a quote? Use our simple RFQ form to send us your specifications and we'll respond within 24-48 hours.
                        </p>
                        <Button href="/rfq" variant="primary" className="w-full bg-red-600 hover:bg-red-400 focus:ring-red-600">
                            Request a Quote
                        </Button>

                        <div className="mt-8 pt-8 border-t border-gray-100">
                            <h3 className="font-semibold text-gray-900 mb-4">What We Provide</h3>
                            <ul className="space-y-2 text-gray-900">
                                <li>✓ Seals & Gaskets</li>
                                <li>✓ Valves (Ball, Gate, Globe, Check, Butterfly)</li>
                                <li>✓ Piping Equipment (Flanges, Fittings, Bolting)</li>
                                <li>✓ Fast Quotes & Competitive Pricing</li>
                                <li>✓ Documentation Support</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
