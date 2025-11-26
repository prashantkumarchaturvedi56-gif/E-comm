"use client";

export function PromoVideo() {
  return (
    <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
      <video
        className="absolute top-1/2 left-1/2 w-full h-full object-cover transform -translate-x-1/2 -translate-y-1/2"
        autoPlay
        loop
        muted
        playsInline
        src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
      />
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 shadow-lg">The Future of Electronics is Here</h2>
        <p className="text-base sm:text-lg md:text-xl text-white/90 shadow-md max-w-2xl">
          Experience innovation like never before. Shop our latest collection of cutting-edge gadgets.
        </p>
      </div>
    </div>
  );
}
