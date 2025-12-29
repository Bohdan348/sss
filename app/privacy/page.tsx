import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Privacy policy for Seals Valves & Piping Equipment, LLC",
};

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="bg-blue-900 text-white py-16">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold">Privacy Policy</h1>
                </div>
            </div>

            <div className="container-custom py-16">
                <div className="bg-white p-8 md:p-12 rounded-lg shadow-sm max-w-4xl mx-auto prose prose-blue prose-lg">
                    <p className="text-sm text-gray-900">Last updated: {new Date().toLocaleDateString()}</p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Introduction</h2>
                    <p className="text-gray-900">
                        Seals Valves & Piping Equipment, LLC ("we," "our," or "us") respects your privacy. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website and services.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Information We Collect</h2>
                    <p className="text-gray-900">
                        When you submit a quote request or contact us, we may collect:
                    </p>
                    <ul className="text-gray-900 list-disc pl-6 space-y-2">
                        <li>Name and company name</li>
                        <li>Email address and phone number</li>
                        <li>Location information</li>
                        <li>Product specifications and requirements</li>
                        <li>Any additional information you provide</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">How We Use Your Information</h2>
                    <p className="text-gray-900">We use your information to:</p>
                    <ul className="text-gray-900 list-disc pl-6 space-y-2">
                        <li>Respond to your quote requests</li>
                        <li>Provide customer service and support</li>
                        <li>Process orders and transactions</li>
                        <li>Improve our products and services</li>
                        <li>Send relevant business communications (with your consent)</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Data Protection</h2>
                    <p className="text-gray-900">
                        We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Sharing Your Information</h2>
                    <p className="text-gray-900">
                        We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our website and conducting our business, under strict confidentiality agreements.
                    </p>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Your Rights</h2>
                    <p className="text-gray-900">You have the right to:</p>
                    <ul className="text-gray-900 list-disc pl-6 space-y-2">
                        <li>Access your personal information</li>
                        <li>Correct inaccurate information</li>
                        <li>Request deletion of your information</li>
                        <li>Opt-out of marketing communications</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-blue-900 mt-8 mb-4">Contact Us</h2>
                    <p className="text-gray-900">
                        If you have questions about this Privacy Policy, please contact us at:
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
