import type { Metadata } from 'next';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
    title: "Fast Quotes on Seals, Valves & Piping Equipment",
    description: "Industrial solutions for seals, valves, and piping equipment. Serving Texas with fast quotes, reliable supply, and comprehensive documentation.",
};

export default function HomePage() {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-900 via-blue-700 to-blue-900 text-white">
                <div className="container-custom py-20 lg:py-28">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                            Seals, Valves & Piping Equipment
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto">
                            Fast Quotes, Reliable Supply — Industrial Solutions for Texas and Beyond
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button href="/rfq" variant="primary" className="bg-red-600 hover:bg-red-400 focus:ring-red-600">
                                Request a Quote
                            </Button>
                            <Button href="/contact" variant="secondary" className="border-white text-white hover:bg-white/10">
                                Contact Us
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3 Business Pillars */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">
                        Our Core Business
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Seals */}
                        <div className="bg-gray-100 p-8 rounded-lg">
                            <div className="text-4xl mb-4">🔘</div>
                            <h3 className="text-2xl font-bold text-blue-900 mb-4">Seals</h3>
                            <ul className="space-y-2 text-gray-900">
                                <li>• Gaskets</li>
                                <li>• O-rings</li>
                                <li>• Packing</li>
                                <li>• Seal kits</li>
                                <li>• Custom sealing solutions</li>
                            </ul>
                        </div>

                        {/* Valves */}
                        <div className="bg-gray-100 p-8 rounded-lg">
                            <div className="text-4xl mb-4">⚙️</div>
                            <h3 className="text-2xl font-bold text-blue-900 mb-4">Valves</h3>
                            <ul className="space-y-2 text-gray-900">
                                <li>• Ball valves</li>
                                <li>• Gate valves</li>
                                <li>• Globe valves</li>
                                <li>• Check valves</li>
                                <li>• Butterfly & specialty valves</li>
                            </ul>
                        </div>

                        {/* Piping Equipment */}
                        <div className="bg-gray-100 p-8 rounded-lg">
                            <div className="text-4xl mb-4">🔧</div>
                            <h3 className="text-2xl font-bold text-blue-900 mb-4">Piping Equipment</h3>
                            <ul className="space-y-2 text-gray-900">
                                <li>• Flanges</li>
                                <li>• Fittings</li>
                                <li>• Studs & bolting</li>
                                <li>• Gasket kits</li>
                                <li>• Accessories</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* How We Work */}
            <section className="section-padding bg-blue-100">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">
                        How We Work
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-700 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                1
                            </div>
                            <h3 className="text-xl font-bold text-blue-900 mb-2">Send Specs</h3>
                            <p className="text-gray-900">
                                Submit your requirements through our simple RFQ form or contact us directly
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-700 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                2
                            </div>
                            <h3 className="text-xl font-bold text-blue-900 mb-2">Get Quote</h3>
                            <p className="text-gray-900">
                                Receive competitive pricing and availability within 24-48 hours
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-700 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                3
                            </div>
                            <h3 className="text-xl font-bold text-blue-900 mb-2">Fast Delivery</h3>
                            <p className="text-gray-900">
                                Get your equipment shipped quickly with full documentation support
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Documentation */}
            <section className="section-padding bg-white">
                <div className="container-custom max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
                        Documentation & Certifications
                    </h2>
                    <p className="text-lg text-gray-900 mb-4">
                        Comprehensive documentation packages available on request <span className="text-red-600 font-semibold">(confirm)</span>
                    </p>
                    <p className="text-gray-900">
                        Including datasheets, material test reports (MTR), test reports, inspection and test plans (ITP), and more.
                    </p>
                </div>
            </section>

            {/* Trust/Proof Placeholder */}
            <section className="section-padding bg-gray-100">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">
                        Trusted by Industrial Leaders
                    </h2>
                    <div className="bg-white p-12 rounded-lg text-center border-2 border-dashed border-gray-300">
                        <p className="text-gray-900 text-lg">
                            Customer logos and testimonials will be displayed here
                        </p>
                        <p className="text-gray-900 text-sm mt-2">
                            (Placeholder for future content)
                        </p>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="section-padding bg-blue-900 text-white">
                <div className="container-custom text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Request a quote today and experience fast, reliable industrial supply solutions
                    </p>
                    <Button href="/rfq" variant="primary" className="bg-red-600 hover:bg-red-400 focus:ring-red-600">
                        Request a Quote Now
                    </Button>
                </div>
            </section>
        </>
    );
}
