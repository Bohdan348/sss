import { z } from 'zod';

export const rfqSchema = z.object({
    // Step 1: Category and Specs
    category: z.enum(['Seals', 'Valves', 'Piping Equipment'], {
        required_error: 'Please select a category',
    }),
    description: z.string().min(10, 'Please provide at least 10 characters'),
    material: z.string().optional(),
    size: z.string().optional(),
    pressureRating: z.string().optional(),
    quantity: z.string().optional(),
    timeline: z.string().optional(),

    // Step 2: Contact Info
    name: z.string().min(2, 'Name is required'),
    company: z.string().optional(),
    email: z.string().email('Valid email is required'),
    phone: z.string().optional(),
    location: z.string().optional(),
    notes: z.string().optional(),

    // Honeypot spam protection
    website: z.string().max(0).optional(),
});

export type RFQFormData = z.infer<typeof rfqSchema>;
