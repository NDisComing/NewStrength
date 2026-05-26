<script setup>
import { ref } from 'vue'

const formData = ref({
  name: '',
  phone: '',
  company: '',
  service: ''
})

const submitForm = () => {
  const { name, phone, company, service } = formData.value
  
  if (!name || !phone) {
    alert('Please provide at least your name and phone number.')
    return
  }

  const message = `Hello NewStrength Media!\n\nHere are my details:\nName: ${name}\nPhone: ${phone}\nCompany: ${company || 'N/A'}\nService Needed: ${service || 'N/A'}\n\nI would like to start my journey with you.`
  
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/60199800163?text=${encodedMessage}`
  
  window.open(whatsappUrl, '_blank')
}
</script>

<template>
  <div class="relative w-full max-w-3xl mx-auto -mt-10 lg:-mt-24 z-20 mb-32 px-4 sm:px-6">
    <!-- Glow effect behind the card -->
    <div class="absolute inset-0 bg-gradient-to-br from-blue-100/50 via-purple-100/50 to-pink-100/50 blur-3xl opacity-70 translate-y-10 scale-105 rounded-[3rem] z-0 pointer-events-none"></div>

    <!-- Premium Card -->
    <div class="relative bg-white rounded-[2rem] p-8 md:p-12 lg:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-gray-100 z-10">

      <div class="text-center mb-12">
        <h2 class="text-4xl md:text-5xl font-black text-black tracking-tighter mb-4 uppercase">Start Your Journey</h2>
        <p class="text-gray-500 text-lg font-light max-w-xl mx-auto">Drop your details below and our team will connect with you instantly via WhatsApp.</p>
      </div>

      <form @submit.prevent="submitForm" class="space-y-6">
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Name Field -->
          <div>
            <label for="name" class="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name *</label>
            <input 
              id="name"
              v-model="formData.name" 
              type="text" 
              required
              class="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all placeholder-gray-400"
              placeholder="John Doe"
            />
          </div>

          <!-- Phone Field -->
          <div>
            <label for="phone" class="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Phone Number *</label>
            <input 
              id="phone"
              v-model="formData.phone" 
              type="tel" 
              required
              class="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all placeholder-gray-400"
              placeholder="+60 123 456 789"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Company Field -->
          <div>
            <label for="company" class="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Company Name</label>
            <input 
              id="company"
              v-model="formData.company" 
              type="text" 
              class="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all placeholder-gray-400"
              placeholder="Your Company"
            />
          </div>

          <!-- Service Needed Field -->
          <div class="relative">
            <label for="service" class="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Service Needed</label>
            <select 
              id="service"
              v-model="formData.service"
              class="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all appearance-none cursor-pointer"
              required
            >
              <option value="" disabled selected hidden>Select a service...</option>
              <option value="Web Development">Web Development</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Branding & Design">Branding & Design</option>
              <option value="Content Creation">Content Creation</option>
              <option value="Other">Other</option>
            </select>
            <Icon name="lucide:chevron-down" class="absolute right-5 bottom-4 w-5 h-5 text-gray-500 pointer-events-none" />
          </div>
        </div>

        <!-- Submit Button -->
        <div class="pt-6">
          <button 
            type="submit" 
            class="group relative w-full bg-black text-white font-bold py-5 px-8 rounded-xl uppercase tracking-widest overflow-hidden hover:scale-[1.02] transition-transform duration-300 shadow-xl focus:outline-none"
          >
            <!-- Animated shine sweep -->
            <div class="absolute inset-0 -translate-x-full group-hover:animate-shine bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
            <span class="relative z-10 flex items-center justify-center gap-3">
              Send via WhatsApp
              <Icon name="lucide:send" class="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
@keyframes shine {
  100% { transform: translateX(100%); }
}
.animate-shine {
  animation: shine 1.5s ease-in-out infinite;
}
</style>
