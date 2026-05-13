'use client';

import { useActionState, useState } from 'react';
import { signUpAction, signInAction, AuthState } from '@/app/actions/auth';

const initialState: AuthState = {
  message: '',
};

export function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);

  // We need two action states since we have two different actions
  const [loginState, loginAction, loginPending] = useActionState(signInAction, initialState);
  const [signupState, signupAction, signupPending] = useActionState(signUpAction, initialState);

  const state = isLogin ? loginState : signupState;
  const action = isLogin ? loginAction : signupAction;
  const isPending = isLogin ? loginPending : signupPending;

  return (
    <div className="w-full max-w-md p-8 sm:p-10 space-y-8 bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20">
      <div className="text-center">
        <h2 className="text-4xl font-extrabold text-white tracking-tight">
          {isLogin ? '로그인' : '회원가입'}
        </h2>
        <p className="mt-3 text-sm text-gray-300">
          {isLogin ? '다시 오신 것을 환영합니다!' : '지금 바로 시작해보세요!'}
        </p>
      </div>

      <form action={action} className="space-y-6 mt-8">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-200">
            이메일
          </label>
          <div className="mt-1.5">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="appearance-none block w-full px-4 py-3.5 border border-white/10 rounded-2xl shadow-inner placeholder-gray-400 bg-black/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
              placeholder="you@example.com"
            />
            {state.errors?.email && (
              <p className="mt-2 text-sm text-red-400">{state.errors.email[0]}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-200">
            비밀번호
          </label>
          <div className="mt-1.5">
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              required
              className="appearance-none block w-full px-4 py-3.5 border border-white/10 rounded-2xl shadow-inner placeholder-gray-400 bg-black/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
              placeholder="••••••••"
            />
            {state.errors?.password && (
              <p className="mt-2 text-sm text-red-400">{state.errors.password[0]}</p>
            )}
          </div>
        </div>

        {state.message && (
          <div className={`p-4 rounded-2xl text-sm ${state.success ? 'bg-green-500/20 text-green-200 border border-green-500/30' : 'bg-red-500/20 text-red-200 border border-red-500/30'}`}>
            {state.message}
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={isPending}
            className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-base font-semibold rounded-2xl text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-fuchsia-400 focus:ring-offset-gray-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:scale-[1.02] active:scale-[0.98]"
          >
            {isPending ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                처리 중...
              </span>
            ) : (
              isLogin ? '로그인' : '회원가입'
            )}
          </button>
        </div>
      </form>

      <div className="mt-8">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 text-gray-400">
              {isLogin ? '계정이 없으신가요?' : '이미 계정이 있으신가요?'}
            </span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm font-semibold text-fuchsia-300 hover:text-fuchsia-200 transition-colors"
          >
            {isLogin ? '새로운 계정 만들기' : '기존 계정으로 로그인하기'}
          </button>
        </div>
      </div>
    </div>
  );
}
