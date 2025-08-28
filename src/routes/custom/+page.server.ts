import z from 'zod/v4';
import type { PageServerLoad } from './$types';
import { fail } from '@sveltejs/kit';

const prefillData = {
    name: 'Jane Doe',
    email: 'email@example.com',
    password: ''
}

const schema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters long"),
    email: z.email().nonempty("Email is required"),
    password: z.string().min(6, "Password must be at least 6 characters long")
});

export const load = (async () => {
    return {
        form: prefillData
    };
}) satisfies PageServerLoad;

export const actions = {
    default: async ({ request }) => {
        const formData = await request.formData();
        const formResult = {
            name: formData.get('name'),
            email: formData.get('email'),
            password: formData.get('password')
        };

        const result = schema.safeParse(formResult);
        if (!result.success) {
            console.log("Validation errors:", result.error);
            return fail(400, {
                message: 'Form validation failed'
            })
        }

        console.log('form is valid', result.data);
        return {
            success: false
        }
    }
}
