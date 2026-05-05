export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-zinc-700 border-t-electric rounded-full animate-spin"></div>
          <div className="absolute top-0 w-12 h-12 border-4 border-transparent border-t-blue-500 rounded-full animate-spin" style={{ animationDuration: '0.8s' }}></div>
        </div>
        <p className="text-zinc-400 text-sm font-medium">Cargando noticias...</p>
      </div>
    </div>
  );
}
