export function GradientBlobCard() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div
        className="relative flex h-[250px] w-[200px] flex-col items-center justify-center overflow-hidden
                   rounded-[14px] shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]"
      >
        <div
          className="absolute top-[5px] left-[5px] z-10 h-[240px] w-[190px] rounded-[10px] bg-white/95
                     outline outline-2 outline-white backdrop-blur-[24px]"
        />

        <div
          className="animate-blob absolute top-1/2 left-1/2 z-0 h-[150px] w-[150px] rounded-full
                     bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 opacity-100 blur-[12px]"
        />
      </div>
    </div>
  )
}
