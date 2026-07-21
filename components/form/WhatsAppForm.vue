<script setup>
import { ref } from 'vue'

const formData = ref({
  name: '',
  email: '',
  message: ''
})

const submitForm = () => {
  const { name, email, message } = formData.value
  
  if (!name || !message) {
    alert('Please provide your name and a message.')
    return
  }

  const text = `Hello NewStrength Media!\n\nName: ${name}\nEmail: ${email || 'N/A'}\nMessage: ${message}`
  const encodedMessage = encodeURIComponent(text)
  const whatsappUrl = `https://wa.me/60199800163?text=${encodedMessage}`
  
  window.open(whatsappUrl, '_blank')
}
</script>

<template>
  <div class="relative w-full max-w-6xl mx-auto -mt-10 lg:-mt-24 z-20 mb-32 px-4 sm:px-6">
    
    <div class="flex flex-col md:flex-row bg-[#0a0a0a] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
      
      <!-- Left Column (Image + Testimonial) -->
      <div class="relative w-full md:w-1/2 min-h-[400px] md:min-h-[650px] overflow-hidden">
        <!-- Background Image -->
        <img 
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000" 
          alt="Nature Landscape" 
          class="absolute inset-0 w-full h-full object-cover"
        />
        <!-- Overlay Grain/Tint (optional) -->
        <div class="absolute inset-0 bg-black/10 mix-blend-overlay"></div>

        <!-- Floating Testimonial Card -->
        <div class="absolute inset-0 flex items-center justify-center p-6 md:p-12">
          <div class="bg-[#171717] p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 max-w-sm w-full relative group transition-transform duration-500 hover:scale-[1.02]">
            <p class="text-white font-medium text-lg leading-relaxed mb-6 tracking-tight">
              "NewStrength helped me build digital campaigns that automate my marketing without me having to write any code."
            </p>
            <div class="flex items-center gap-3">
              <img src="https://i.pravatar.cc/150?img=11" alt="Avatar" class="w-10 h-10 rounded-full border border-white/10 object-cover" />
              <div>
                <div class="text-white font-semibold text-sm tracking-tight">Manu</div>
                <div class="text-neutral-500 text-xs">CEO of Acetell</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column (Form) -->
      <div class="w-full md:w-1/2 bg-[#0a0a0a] p-8 md:p-14 lg:p-16 flex flex-col justify-center">
        <!-- Logo -->
        <div class="mb-8">
           <!-- Minimalist A/NS Logo -->
           <svg class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M12 2L2 22H6L12 10L18 22H22L12 2Z" fill="currentColor" />
           </svg>
        </div>

        <!-- Header -->
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">Contact us</h2>
        <p class="text-[#a1a1aa] text-sm mb-10 leading-relaxed">
          We're here to help with any questions. Email us at <br class="hidden lg:block"/>
          <a href="mailto:contact@newstrength.media" class="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors">contact@newstrength.media</a>.
        </p>

        <!-- Form -->
        <form @submit.prevent="submitForm" class="space-y-6">
          <!-- Name -->
          <div class="space-y-2">
            <label for="name" class="block text-sm font-semibold text-white tracking-tight">Name</label>
            <input 
              id="name"
              v-model="formData.name"
              type="text"
              required
              class="w-full bg-[#171717] border border-white/5 rounded-xl px-4 py-3.5 text-white placeholder-[#71717a] focus:outline-none focus:ring-1 focus:ring-white/20 transition-all text-sm"
              placeholder="Alison Burgers"
            />
          </div>

          <!-- Email -->
          <div class="space-y-2">
            <label for="email" class="block text-sm font-semibold text-white tracking-tight">Email</label>
            <input 
              id="email"
              v-model="formData.email"
              type="email"
              class="w-full bg-[#171717] border border-white/5 rounded-xl px-4 py-3.5 text-white placeholder-[#71717a] focus:outline-none focus:ring-1 focus:ring-white/20 transition-all text-sm"
              placeholder="you@email.com"
            />
          </div>

          <!-- Message -->
          <div class="space-y-2">
            <label for="message" class="block text-sm font-semibold text-white tracking-tight">Message</label>
            <textarea 
              id="message"
              v-model="formData.message"
              required
              rows="4"
              class="w-full bg-[#171717] border border-white/5 rounded-xl px-4 py-3.5 text-white placeholder-[#71717a] focus:outline-none focus:ring-1 focus:ring-white/20 transition-all text-sm resize-none"
              placeholder="How can we help you?"
            ></textarea>
          </div>

          <!-- Submit -->
          <button 
            type="submit" 
            class="w-full bg-white hover:bg-neutral-200 text-black font-semibold py-3.5 px-4 rounded-xl transition-colors text-sm mt-2"
          >
            Send
          </button>
        </form>
      </div>

    </div>
  </div>
</template>

<style scoped>
input:-webkit-autofill,
textarea:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 30px #171717 inset !important;
  -webkit-text-fill-color: white !important;
}
</style>
