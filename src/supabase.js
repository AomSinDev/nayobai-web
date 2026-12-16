import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// ถ้ายังไม่ได้ตั้งค่า env จะเป็น null และเว็บจะเก็บข้อมูลในเบราว์เซอร์แทน
export const supabase = url && key ? createClient(url, key) : null;
