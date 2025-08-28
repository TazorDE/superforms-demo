import { fail } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

const prefillData = {
    name: 'Jane Doe',
    email: 'email@example.com',
    password: ''
}

export const load = (async () => {
    return {
        form: prefillData
    };
}) satisfies PageServerLoad;

export const actions = {
    default: async ({ request }) => {
        // Get form data 
        const formResponse = await request.formData();

        const name = formResponse.get('name');
        const email = formResponse.get('email');
        const password = formResponse.get('password');

        if (!name || !email || !password) {
            console.log('Form schema missing vital components')
            return fail(422, { message: 'Form schema missing vital components' })
        }

        if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
            console.log('Form schema types not valid')
            return fail(422, {
                message: 'Form schema type conditions not met'
            })
        }

        if (name.length < 2) {
            console.log('Name must be at least 2 characters long')
            return fail(400, {
                message: 'Name must be at least 2 characters long'
            })
        }

        // Drastic oversimplification of email validation use something better here
        if (!email.includes('@')) {
            console.log('Not a valid email adress')
            return fail(400, {
                message: 'E-Mail must be a valid email address'
            })
        }

        if (password.length < 6) {
            console.log('Password must be at least 6 characters long')
            return fail(400, {
                message: 'Password must be at least 6 characters long'
            })
        }

        // Do something with the validated data here
        console.log('Form validated successfully', { name, email, password })
        return {
            success: true
        }
    }
}
