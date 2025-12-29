import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "Terms of service for Seals Valves & Piping Equipment, LLC",
};

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="bg-blue-900 text-white py-16">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold">Terms of Service</h1>
                </div>
            </div>

            <div className="container-custom py-16">
                <div className="bg-white p-8 md:p-12 rounded-lg shadow-sm max-w-4xl mx-auto prose prose-blue prose-lg">
                    <p className="text-sm text-gray-900">Last updated: {new Date().toLocaleDateString()}</p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Agreement to Terms</h2>
                    <p className="text-gray-900">
                        By accessing or using the website and services of Seals Valves & Piping Equipment, LLC, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Use of Services</h2>
                    <p className="text-gray-900">
                        Our services are provided for business and commercial purposes. You agree to use our website and services only for lawful purposes and in accordance with these Terms.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Quote Requests</h2>
                    <p className="text-gray-900">
                        Quote requests submitted through our website are non-binding inquiries. We will make reasonable efforts to respond within 24-48 hours. All quotes are subject to availability, pricing changes, and final confirmation.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Product Information</h2>
                    <p className="text-gray-900">
                        We strive to provide accurate product information and specifications. However, we do not warrant that product descriptions, specifications, or other content on our website is accurate, complete, reliable, current, or error-free.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Pricing and Payment</h2>
                    <p className="text-gray-900">
                        All prices are subject to change without notice. Payment terms will be established in writing for each transaction. We reserve the right to refuse any order.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Limitation of Liability</h2>
                    <p className="text-gray-900">
                        To the fullest extent permitted by law, Seals Valves & Piping Equipment, LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services or products.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Intellectual Property</h2>
                    <p className="text-gray-900">
                        All content on this website, including text, graphics, logos, and images, is the property of Seals Valves & Piping Equipment, LLC or its content suppliers and is protected by copyright and other intellectual property laws.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Modifications</h2>
                    <p className="text-gray-900">
                        We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to the website. Your continued use of our services after changes are posted constitutes acceptance of the modified terms.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Governing Law</h2>
                    <p className="text-gray-900">
                        These Terms shall be governed by and construed in accordance with the laws of the State of Texas, without regard to its conflict of law provisions.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Contact Information</h2>
                    <p className="text-gray-900">
                        For questions about these Terms of Service, please contact us at:
                    </p>
                    <p className="text-gray-900">
                        Email: <a href="mailto:[EMAIL]" className="text-blue-700 hover:text-blue-900">[EMAIL]</a><br />
                        Phone: <a href="tel:[PHONE]" className="text-blue-700 hover:text-blue-900">[PHONE]</a>
                    </p>
                </div>
            </div>
        </div>
    );
}
