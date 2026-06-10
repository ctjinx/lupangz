import { createClient } from '@supabase/supabase-js';

// 따옴표 안에 복사한 주소와 키를 각각 넣으세요!
const supabaseUrl = "https://xnypbinjxkfhnoohbigz.supabase.co"; 
const supabaseAnonKey = "sb_publishable_XAq_70CEvT4oLMgCFDd6Ag_x3kJcFQL";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

