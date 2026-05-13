'use server';

import { createClient } from '@/utils/supabase/server';
import { z } from 'zod';
import { redirect } from 'next/navigation';

const authSchema = z.object({
  email: z.string().email({ message: '유효한 이메일을 입력해주세요.' }),
  password: z.string().min(6, { message: '비밀번호는 최소 6자 이상이어야 합니다.' }),
});

export type AuthState = {
  message: string;
  success?: boolean;
  errors?: {
    email?: string[];
    password?: string[];
  };
};

export async function signUpAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const validatedFields = authSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return {
      message: '입력값을 확인해주세요.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const { email, password } = validatedFields.data;
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    return {
      message: error.message,
      success: false,
    };
  }

  return {
    message: '회원가입이 완료되었습니다. 로그인해주세요.',
    success: true,
  };
}

export async function signInAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const validatedFields = authSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return {
      message: '입력값을 확인해주세요.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const { email, password } = validatedFields.data;
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      message: '이메일 또는 비밀번호가 올바르지 않습니다.',
      success: false,
    };
  }

  // 성공 시 홈으로 이동 (현재 페이지 새로고침 효과, 로그인 상태 반영)
  redirect('/?success=true');
}
