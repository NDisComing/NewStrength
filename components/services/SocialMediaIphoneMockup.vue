<template>
  <div class="relative w-[210px] sm:w-[230px] aspect-[9/19] mx-auto select-none group/phone transition-transform duration-500 hover:-translate-y-2 hover:rotate-1 shrink-0">
    <!-- Outer Ambient Glow -->
    <div class="absolute -inset-4 bg-gradient-to-tr from-purple-500/25 via-pink-500/25 to-rose-500/25 rounded-[55px] blur-xl opacity-60 group-hover/phone:opacity-90 transition-opacity duration-500 pointer-events-none"></div>

    <!-- Phone Chassis Frame (Titanium Finish) -->
    <div class="relative w-full h-full rounded-[44px] border-[5px] border-[#1f1f23] bg-black p-1.5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/20 overflow-hidden flex flex-col justify-between">
      
      <!-- Dynamic Island Bar -->
      <div class="absolute top-2.5 left-1/2 -translate-x-1/2 w-[80px] h-[22px] bg-black rounded-full z-30 flex items-center justify-between px-2 shadow-sm">
        <div class="w-3 h-3 rounded-full bg-[#101014] border border-[#222228]"></div>
        <div class="w-2 h-2 rounded-full bg-[#090d14] border border-[#161f2e]"></div>
      </div>

      <!-- Speaker Bar -->
      <div class="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-0.5 bg-[#25252a] rounded-full z-30"></div>

      <!-- Inner Screen Screen -->
      <div class="relative w-full h-full rounded-[36px] overflow-hidden bg-white text-neutral-900 flex flex-col justify-between p-3 pt-9 shadow-inner">
        
        <!-- Screen Top Header Bar -->
        <div class="flex items-center justify-between text-[10px] font-semibold tracking-wider text-neutral-800 mb-2 px-1">
          <span>9:41</span>
          <div class="flex items-center gap-1.5">
            <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 20.35a1 1 0 0 0 1.41 1.41l2.74-2.74C10.04 19.5 11 19.8 12 19.8c4.97 0 9-4.03 9-9s-4.03-9-9-9z"/></svg>
            <div class="w-4 h-2 rounded-sm border border-neutral-800 p-0.5 flex items-center">
              <div class="w-full h-full bg-neutral-800 rounded-px"></div>
            </div>
          </div>
        </div>

        <!-- Social Media Feed Preview -->
        <div class="flex-1 flex flex-col gap-2.5 overflow-hidden">
          
          <!-- Story Highlights Row -->
          <div class="flex items-center gap-2 overflow-x-hidden pb-1 border-b border-black/5">
            <div v-for="n in 4" :key="n" class="w-7 h-7 rounded-full p-[1.5px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shrink-0">
              <div class="w-full h-full bg-white rounded-full border border-white flex items-center justify-center text-[8px] font-bold text-black">
                NS
              </div>
            </div>
          </div>

          <!-- Feed Post Preview -->
          <div class="bg-white border border-neutral-100 rounded-2xl p-2.5 flex flex-col gap-2 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-5 h-5 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-[8px] font-bold text-white">
                  NS
                </div>
                <div>
                  <div class="text-[9px] font-bold leading-tight text-neutral-900">newstrength.media</div>
                  <div class="text-[7px] text-neutral-500">Sponsored</div>
                </div>
              </div>
              <svg class="w-3 h-3 text-neutral-400" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
            </div>

            <!-- Post Image Visual -->
            <div class="w-full aspect-square rounded-xl bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 p-2.5 flex flex-col justify-between relative overflow-hidden group-hover/phone:scale-[1.02] transition-transform duration-300">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_60%)]"></div>
              <span class="text-[8px] font-black uppercase tracking-widest text-white/90 bg-black/40 px-2 py-0.5 rounded-full w-max backdrop-blur-sm">Viral Content</span>
              <div class="text-white font-extrabold text-[11px] tracking-tight leading-snug">
                Scaling Brands <br />+350% Engagement
              </div>
            </div>

            <!-- Engagement Stats -->
            <div class="flex items-center justify-between text-neutral-600 pt-0.5 text-[8.5px]">
              <div class="flex items-center gap-2">
                <span class="flex items-center gap-1 font-bold text-pink-500">
                  <svg class="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  24.5k
                </span>
                <span class="text-neutral-500">1.2k comments</span>
              </div>
              <svg class="w-2.5 h-2.5 text-neutral-400 fill-current" viewBox="0 0 24 24"><path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>
            </div>
          </div>

        </div>

        <!-- Bottom Home Indicator Line -->
        <div class="w-20 h-1 bg-black/20 rounded-full mx-auto mt-2 pointer-events-none"></div>

      </div>

    </div>
  </div>
</template>
