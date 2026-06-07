import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type ContactSubmission = {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at?: string;
};

export async function submitContactForm(
  data: Omit<ContactSubmission, "id" | "created_at">
): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase.from("contact_submissions").insert([data]);

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}
