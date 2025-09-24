import z from "zod";

export const CreateLeadSchema = z.object({
    name: z.string()
                .min(1, 'O campo nome é obrigatório')
                .refine((name) => /^[A-Za-z\s]+$/.test(name), "Digite um nome válido"),
    phone: z.string()
                .refine((phone) => phone.replace(/\D+/g, '').length === 11, 'Digite um numero válido'),
    email: z.email(),
})
