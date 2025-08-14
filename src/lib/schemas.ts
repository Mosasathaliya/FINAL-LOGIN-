import { z } from "zod";
import { TranslationKey } from "./translations";

type TFunction = (key: TranslationKey) => string;

export const registerSchema = (t: TFunction) => z.object({
  fullName: z.string().min(1, { message: t('form.error_fullName_required') }),
  idNumber: z.string().min(1, { message: t('form.error_idNumber_required') }),
  email: z.string().email({ message: t('form.error_email_invalid') }),
  dob: z.date({
    required_error: t('form.error_dob_required'),
    invalid_type_error: t('form.error_dob_invalid'),
  }),
  mobile: z.string().regex(/^\+?[1-9]\d{1,14}$/, {
    message: t('form.error_mobile_invalid'),
  }),
  password: z
    .string()
    .min(8, { message: t('form.error_password_length') }),
});


export const loginSchema = (t: TFunction) => z.object({
  email: z.string().email({ message: t('form.error_email_invalid') }),
  password: z.string().min(1, { message: t('form.error_password_required') }),
});
