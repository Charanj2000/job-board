import { z } from 'zod';

export const jobSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  location: z.string().min(2, 'Location is required'),
  type: z.enum(['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship']),
  salary: z.string().optional(),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  requirements: z.string().min(5, 'Requirements must be at least 5 characters'),
  applyUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
});

export type JobFormData = z.infer<typeof jobSchema>;