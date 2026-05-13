import { AuthForm } from '../components/AuthForm';

export default function Login() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-fuchsia-500/30">
      {/* Background styling for premium feel */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950 via-black to-black"></div>
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600 rounded-full mix-blend-screen filter blur-[128px] opacity-40 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-fuchsia-600 rounded-full mix-blend-screen filter blur-[128px] opacity-40 animate-blob [animation-delay:2s]"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-indigo-600 rounded-full mix-blend-screen filter blur-[128px] opacity-40 animate-blob [animation-delay:4s]"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-md">
        <AuthForm />
      </div>
    </main>
  );
}
