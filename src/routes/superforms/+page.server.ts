import type { PageServerLoad } from './$types';
import { superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { z } from 'zod/v4';

const schema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters long"),
    email: z.email().nonempty("Email is required"),
    password: z.string().min(6, "Password must be at least 6 characters long")
});

export const load = (async () => {
    const form = await superValidate({
        name: 'Jane Doe',
        email: 'email@example.com',
        password: ''
        // @ts-expect-error zod4 and superforms type incompatibility
    }, zod4(schema))

    return { form };
}) satisfies PageServerLoad;


export const actions = {
    default: async ({ request }) => {
        // @ts-expect-error zod4 and superforms type incompatibility
        const form = await superValidate(request, zod4(schema));
        console.log(form);
        console.log('form has been submitted');

        // Handle unsuccessful submission
        if (!form.valid) {
            console.log('unsuccessfully');
            return {
                success: false
            }
        }

        // handle successful submission
        console.log('successfully');
        return {
            success: true
        }
    }
}