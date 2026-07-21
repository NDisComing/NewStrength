<template>
  <div class="absolute inset-0 flex items-center justify-center overflow-visible pointer-events-none z-0">
    <!-- Radial Hero Glow directly behind the center -->
    <div class="absolute w-[650px] h-[650px] bg-[radial-gradient(circle,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.015)_50%,transparent_70%)] rounded-full blur-2xl pointer-events-none"></div>

    <!-- Orbit 1 (Radius 220px • Just outside globe radius 176px • Crisp & Clear) -->
    <OrbitingCircleItem :radius="220" :duration="22" :delay="0" :path="true" pathClass="stroke-black/20">
      <img src="~/assets/images/insta_logo.svg" alt="Instagram" class="w-7 h-7 object-contain" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="220" :duration="22" :delay="5.5" :path="false">
      <img src="~/assets/images/facebook_logo.webp" alt="Facebook" class="w-7 h-7 object-contain" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="220" :duration="22" :delay="11" :path="false">
      <img src="~/assets/images/tiktok_logo.png" alt="TikTok" class="w-7 h-7 object-contain" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="220" :duration="22" :delay="16.5" :path="false">
      <img src="~/assets/images/xhs_logo.png" alt="XiaoHongShu" class="w-7 h-7 object-contain rounded-full" />
    </OrbitingCircleItem>

    <!-- Orbit 2 (Radius 300px • Reverse) -->
    <OrbitingCircleItem :radius="300" :duration="28" :delay="0" :reverse="true" :path="true" pathClass="stroke-black/15">
      <!-- YouTube -->
      <svg class="w-6 h-6 text-[#FF0000]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="300" :duration="28" :delay="7" :reverse="true" :path="false">
      <!-- X / Twitter -->
      <svg class="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="300" :duration="28" :delay="14" :reverse="true" :path="false">
      <!-- LinkedIn -->
      <svg class="w-5 h-5 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="300" :duration="28" :delay="21" :reverse="true" :path="false">
      <!-- WhatsApp -->
      <svg class="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.76.459 3.475 1.33 4.986L2 22l5.163-1.354A9.953 9.953 0 0 0 12.012 22c5.508 0 9.99-4.478 9.99-9.984s-4.482-9.984-9.99-9.984zm5.82 14.28c-.244.686-1.417 1.31-1.956 1.366-.51.054-1.168.084-3.376-.826-2.825-1.165-4.636-4.04-4.776-4.227-.14-.187-1.144-1.522-1.144-2.903 0-1.38.726-2.06 1.006-2.34.28-.28.615-.35.82-.35.204 0 .408.002.587.01.19.008.448-.072.7.532.258.618.88 2.148.956 2.302.076.154.128.336.026.54-.102.204-.154.332-.304.512-.15.18-.316.402-.45.54-.15.152-.306.318-.13.62.176.302.78 1.288 1.674 2.086 1.15.1.026 2.138 1.48 2.41 1.72.272.24.432.204.59-.016.158-.22.686-.8.868-1.074.182-.274.364-.228.614-.136.25.092 1.588.75 1.86.884.272.134.454.2.52.314.068.114.068.662-.176 1.348z"/>
      </svg>
    </OrbitingCircleItem>

    <!-- Orbit 3 (Radius 390px • Medium Depth) -->
    <OrbitingCircleItem :radius="390" :duration="36" :delay="0" :path="true" pathClass="stroke-black/10" className="scale-95 opacity-90">
      <!-- Pinterest -->
      <svg class="w-6 h-6 text-[#E60023]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.62 0 12.017 0z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="390" :duration="36" :delay="9" :path="false" className="scale-95 opacity-90">
      <!-- Spotify -->
      <svg class="w-6 h-6 text-[#1ED760]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.62.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="390" :duration="36" :delay="18" :path="false" className="scale-95 opacity-90">
      <!-- Snapchat -->
      <svg class="w-6 h-6 text-[#FFFC00]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.037 2c-4.103 0-6.732 2.883-6.732 6.096 0 1.547.608 3.01 1.621 4.025-.097.669-.537 1.52-1.464 2.12-.138.089-.208.256-.171.414.037.158.17.274.331.288 1.956.177 3.328-.564 4.062-1.124.757.243 1.542.366 2.353.366.809 0 1.594-.123 2.352-.366.733.56 2.105 1.301 4.062 1.124.161-.014.294-.13.331-.288.037-.158-.033-.325-.171-.414-.927-.6-1.367-1.451-1.464-2.12 1.013-1.015 1.621-2.478 1.621-4.025 0-3.213-2.629-6.096-6.732-6.096z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="390" :duration="36" :delay="27" :path="false" className="scale-95 opacity-90">
      <!-- Discord -->
      <svg class="w-6 h-6 text-[#5865F2]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
      </svg>
    </OrbitingCircleItem>

    <!-- Orbit 4 (Radius 480px • Soft Blur) -->
    <OrbitingCircleItem :radius="480" :duration="44" :delay="0" :reverse="true" :path="true" pathClass="stroke-black/10" className="scale-90 opacity-85 blur-[0.5px]">
      <img src="~/assets/images/insta_logo.svg" alt="Instagram" class="w-7 h-7 object-contain" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="480" :duration="44" :delay="11" :reverse="true" :path="false" className="scale-90 opacity-85 blur-[0.5px]">
      <!-- Apple -->
      <svg class="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.31c.64-.78 1.08-1.85.96-2.93-.93.04-2.06.62-2.73 1.4-.59.69-1.11 1.78-.97 2.84 1.04.08 2.1-.53 2.74-1.31z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="480" :duration="44" :delay="22" :reverse="true" :path="false" className="scale-90 opacity-85 blur-[0.5px]">
      <img src="~/assets/images/tiktok_logo.png" alt="TikTok" class="w-7 h-7 object-contain" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="480" :duration="44" :delay="33" :reverse="true" :path="false" className="scale-90 opacity-85 blur-[0.5px]">
      <!-- Google -->
      <svg class="w-6 h-6" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.15C3.26 21.3 7.31 24 12 24z"/>
        <path fill="#FBBC05" d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.26C.46 8.23 0 10.06 0 12s.46 3.77 1.26 5.39l4.02-3.15z"/>
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.26 6.61l4.02 3.15c.95-2.85 3.6-4.96 6.72-4.96z"/>
      </svg>
    </OrbitingCircleItem>

    <!-- Orbit 5 (Radius 580px) -->
    <OrbitingCircleItem :radius="580" :duration="52" :delay="0" :path="true" pathClass="stroke-black/5" className="scale-85 opacity-75 blur-[1px]">
      <img src="~/assets/images/facebook_logo.webp" alt="Facebook" class="w-8 h-8 object-contain" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="580" :duration="52" :delay="13" :path="false" className="scale-85 opacity-75 blur-[1px]">
      <!-- YouTube -->
      <svg class="w-7 h-7 text-[#FF0000]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="580" :duration="52" :delay="26" :path="false" className="scale-85 opacity-75 blur-[1px]">
      <img src="~/assets/images/xhs_logo.png" alt="XiaoHongShu" class="w-8 h-8 object-contain rounded-full" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="580" :duration="52" :delay="39" :path="false" className="scale-85 opacity-75 blur-[1px]">
      <!-- LinkedIn -->
      <svg class="w-7 h-7 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
      </svg>
    </OrbitingCircleItem>

    <!-- Orbit 6 (Radius 690px) -->
    <OrbitingCircleItem :radius="690" :duration="60" :delay="0" :reverse="true" :path="true" pathClass="stroke-black/5" className="scale-80 opacity-65 blur-[1.5px]">
      <img src="~/assets/images/insta_logo.svg" alt="Instagram" class="w-8 h-8 object-contain" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="690" :duration="60" :delay="15" :reverse="true" :path="false" className="scale-80 opacity-65 blur-[1.5px]">
      <img src="~/assets/images/tiktok_logo.png" alt="TikTok" class="w-8 h-8 object-contain" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="690" :duration="60" :delay="30" :reverse="true" :path="false" className="scale-80 opacity-65 blur-[1.5px]">
      <!-- Pinterest -->
      <svg class="w-7 h-7 text-[#E60023]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.62 0 12.017 0z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="690" :duration="60" :delay="45" :reverse="true" :path="false" className="scale-80 opacity-65 blur-[1.5px]">
      <!-- Spotify -->
      <svg class="w-7 h-7 text-[#1ED760]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.62.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    </OrbitingCircleItem>

    <!-- Orbit 7 (Radius 810px) -->
    <OrbitingCircleItem :radius="810" :duration="72" :delay="0" :path="true" pathClass="stroke-black/5" className="scale-75 opacity-50 blur-[2px]">
      <img src="~/assets/images/facebook_logo.webp" alt="Facebook" class="w-8 h-8 object-contain" />
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="810" :duration="72" :delay="18" :path="false" className="scale-75 opacity-50 blur-[2px]">
      <!-- X / Twitter -->
      <svg class="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="810" :duration="72" :delay="36" :path="false" className="scale-75 opacity-50 blur-[2px]">
      <!-- Discord -->
      <svg class="w-7 h-7 text-[#5865F2]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
      </svg>
    </OrbitingCircleItem>

    <OrbitingCircleItem :radius="810" :duration="72" :delay="54" :path="false" className="scale-75 opacity-50 blur-[2px]">
      <img src="~/assets/images/xhs_logo.png" alt="XiaoHongShu" class="w-8 h-8 object-contain rounded-full" />
    </OrbitingCircleItem>
  </div>
</template>

<script setup lang="ts">
import OrbitingCircleItem from '../ui/OrbitingCircleItem.vue'
</script>
