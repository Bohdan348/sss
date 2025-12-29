'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Metadata } from 'next';
import Button from '@/components/ui/Button';
import { rfqSchema, type RFQFormData } from '@/lib/validations/rfq';

export default function RFQPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors },
        trigger,
    } = useForm<RFQFormData>({
        resolver: zodResolver(rfqSchema),
    });

    const handleNextStep = async () => {
        const fieldsToValidate = currentStep === 1
            ? ['category', 'description'] as const
            : ['name', 'email'] as const;

        const isValid = await trigger(fieldsToValidate);
        if (isValid) {
            setCurrentStep(2);
        }
    };

    const onSubmit = async (data: RFQFormData) => {
        setIsSubmitting(true);
        setSubmitError('');

        try {
            const response = await fetch('/api/rfq', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to submit quote request');
            }

            setSubmitSuccess(true);
        } catch (error) {
            setSubmitError('Failed to submit. Please try again or contact us directly.');
            console.error('Submission error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitSuccess) {
        return (
            <div className="min-h-screen bg-gray-100 py-16">
                <div className="container-custom max-w-2xl">
                    <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                        <div className="text-6xl mb-4">✅</div>
                        <h1 className="text-3xl font-bold text-blue-900 mb-4">
                            Quote Request Submitted!
                        </h1>
                        <p className="text-lg text-gray-900 mb-6">
                            Thank you for your request. We'll review your specifications and get back to you within 24-48 hours.
                        </p>
                        <Button href="/" variant="primary">
                            Return to Home
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 py-16">
            <div className="container-custom max-w-3xl">
                <div className="bg-white p-8 rounded-lg shadow-sm">
                    <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                        Request a Quote
                    </h1>
                    <p className="text-gray-900 mb-8">
                        Complete this form and we'll get back to you with competitive pricing within 24-48 hours.
                    </p>

                    {/* Progress Indicator */}
                    <div className="flex items-center justify-center mb-8">
                        <div className="flex items-center space-x-4">
                            <div className={`flex items-center ${currentStep >= 1 ? 'text-blue-700' : 'text-gray-900'}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${currentStep >= 1 ? 'bg-blue-700 text-white' : 'bg-gray-100'}`}>
                                    1
                                </div>
                                <span className="ml-2 font-medium hidden sm:inline">Specs</span>
                            </div>
                            <div className="w-16 h-0.5 bg-gray-100"></div>
                            <div className={`flex items-center ${currentStep >= 2 ? 'text-blue-700' : 'text-gray-900'}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${currentStep >= 2 ? 'bg-blue-700 text-white' : 'bg-gray-100'}`}>
                                    2
                                </div>
                                <span className="ml-2 font-medium hidden sm:inline">Contact</span>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        {/* Honeypot field (hidden) */}
                        <input
                            type="text"
                            {...register('website')}
                            style={{ display: 'none' }}
                            tabIndex={-1}
                            autoComplete="off"
                        />

                        {/* Step 1: Category and Specs */}
                        {currentStep === 1 && (
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        Category <span className="text-red-600">*</span>
                                    </label>
                                    <select
                                        {...register('category')}
                                        className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                    >
                                        <option value="">Select a category</option>
                                        <option value="Seals">Seals</option>
                                        <option value="Valves">Valves</option>
                                        <option value="Piping Equipment">Piping Equipment</option>
                                    </select>
                                    {errors.category && (
                                        <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        Description / Specifications <span className="text-red-600">*</span>
                                    </label>
                                    <textarea
                                        {...register('description')}
                                        rows={4}
                                        placeholder="Please describe what you need (e.g., size, type, application)..."
                                        className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                                    )}
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                                            Material
                                        </label>
                                        <input
                                            type="text"
                                            {...register('material')}
                                            placeholder="e.g., Stainless Steel, Carbon Steel"
                                            className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                                            Size
                                        </label>
                                        <input
                                            type="text"
                                            {...register('size')}
                                            placeholder="e.g., 2 inch, DN50"
                                            className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                                            Pressure Rating
                                        </label>
                                        <input
                                            type="text"
                                            {...register('pressureRating')}
                                            placeholder="e.g., 150#, 300#, PN16"
                                            className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                                            Quantity
                                        </label>
                                        <input
                                            type="text"
                                            {...register('quantity')}
                                            placeholder="e.g., 10 units"
                                            className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        Timeline / Required By
                                    </label>
                                    <input
                                        type="text"
                                        {...register('timeline')}
                                        placeholder="e.g., ASAP, 2 weeks, by March 15"
                                        className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                    />
                                </div>

                                <div className="flex justify-end">
                                    <Button type="button" onClick={handleNextStep} variant="primary">
                                        Next: Contact Info →
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Contact Info */}
                        {currentStep === 2 && (
                            <div className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                                            Your Name <span className="text-red-600">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            {...register('name')}
                                            className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                        />
                                        {errors.name && (
                                            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                                            Company
                                        </label>
                                        <input
                                            type="text"
                                            {...register('company')}
                                            className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                                            Email <span className="text-red-600">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            {...register('email')}
                                            className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                                            Phone
                                        </label>
                                        <input
                                            type="tel"
                                            {...register('phone')}
                                            className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        Location / City
                                    </label>
                                    <input
                                        type="text"
                                        {...register('location')}
                                        placeholder="e.g., Houston, TX"
                                        className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        Additional Notes
                                    </label>
                                    <textarea
                                        {...register('notes')}
                                        rows={3}
                                        placeholder="Any additional information or special requirements..."
                                        className="w-full px-4 py-3 border border-gray-100 rounded-md focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                                    />
                                </div>

                                {submitError && (
                                    <div className="p-4 bg-red-400 text-white rounded-md">
                                        {submitError}
                                    </div>
                                )}

                                <div className="flex justify-between">
                                    <Button
                                        type="button"
                                        onClick={() => setCurrentStep(1)}
                                        variant="secondary"
                                    >
                                        ← Back
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="primary"
                                        disabled={isSubmitting}
                                        className="bg-red-600 hover:bg-red-400 focus:ring-red-600"
                                    >
                                        {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
                                    </Button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
