import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020202] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="container relative z-10 text-center space-y-8 glass p-16 max-w-2xl mx-auto border-white/10 shadow-2xl">
        <h1 className="text-8xl md:text-9xl font-black text-white/5 select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
          404
        </h1>
        
        <div className="relative z-10 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="gradient-text">Connection</span> Lost
          </h2>
          <p className="text-xl text-gray-400">
            The page you are looking for has been moved, deleted, or possibly never existed.
          </p>
          <div className="pt-8 flex justify-center">
            <Link href="/" className="btn-primary">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
