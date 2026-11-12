<template>
  <form class="contact-form" novalidate @submit.prevent="submit">
    <div class="form-heading">
      <div>
        <span>01 / CONSULTA</span>
        <span>Respuesta humana, sin intermediarios.</span>
      </div>
      <h3>Cuéntenos qué necesita resolver.</h3>
    </div>

    <div class="form-grid">
      <label>
        <span>Nombre y apellido *</span>
        <input v-model.trim="form.nombre" name="nombre" type="text" autocomplete="name" required :aria-invalid="Boolean(errors.nombre)">
        <small v-if="errors.nombre">{{ errors.nombre }}</small>
      </label>
      <label>
        <span>Empresa</span>
        <input v-model.trim="form.empresa" name="empresa" type="text" autocomplete="organization">
      </label>
      <label>
        <span>Email *</span>
        <input v-model.trim="form.email" name="email" type="email" autocomplete="email" required :aria-invalid="Boolean(errors.email)">
        <small v-if="errors.email">{{ errors.email }}</small>
      </label>
      <label>
        <span>Teléfono</span>
        <input v-model.trim="form.telefono" name="telefono" type="tel" autocomplete="tel">
      </label>
      <label class="wide">
        <span>Asunto *</span>
        <select v-model="form.asunto" name="asunto" required :aria-invalid="Boolean(errors.asunto)">
          <option value="" disabled>Seleccione una opción</option>
          <option>Consulta por productos</option>
          <option>Consulta por servicios</option>
          <option>Proyecto a medida</option>
          <option>Otra consulta</option>
        </select>
        <small v-if="errors.asunto">{{ errors.asunto }}</small>
      </label>
      <label class="wide">
        <span>¿Cómo podemos ayudarlo? *</span>
        <textarea v-model.trim="form.mensaje" name="mensaje" rows="5" required :aria-invalid="Boolean(errors.mensaje)" />
        <small v-if="errors.mensaje">{{ errors.mensaje }}</small>
      </label>
      <label class="honeypot" aria-hidden="true">
        <span>Sitio web</span>
        <input v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off">
      </label>
    </div>

    <div class="form-actions">
      <p>Al enviar acepta que usemos sus datos únicamente para responder la consulta. <NuxtLink to="/politica-de-privacidad">Ver política de privacidad.</NuxtLink></p>
      <button type="submit" :disabled="status === 'loading'">
        <span>{{ status === 'loading' ? 'Enviando' : 'Enviar consulta' }}</span>
        <PhPaperPlaneTilt :size="19" />
      </button>
    </div>

    <p v-if="status === 'success'" class="form-message success" role="status">Recibimos su consulta. Gracias por contactarnos.</p>
    <p v-if="status === 'error'" class="form-message error" role="alert">{{ serverError }}</p>
  </form>
</template>

<script setup lang="ts">
import { PhPaperPlaneTilt } from '@phosphor-icons/vue'
import type { ContactPayload } from '~/types/site'

type FormState = Omit<ContactPayload, 'formStartedAt'>
const formStartedAt = Date.now()
const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
const serverError = ref('No pudimos enviar la consulta. Intente nuevamente o escríbanos por email.')
const errors = reactive<Record<string, string>>({})
const form = reactive<FormState>({
  nombre: '', empresa: '', email: '', telefono: '', asunto: '', mensaje: '', website: '',
})

const validate = () => {
  Object.keys(errors).forEach(key => delete errors[key])
  if (form.nombre.length < 2) errors.nombre = 'Ingrese su nombre.'
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Ingrese un email válido.'
  if (!form.asunto) errors.asunto = 'Seleccione el tipo de consulta.'
  if (form.mensaje.length < 10) errors.mensaje = 'Cuéntenos un poco más sobre el proyecto.'
  return Object.keys(errors).length === 0
}

const submit = async () => {
  if (!validate()) return
  status.value = 'loading'
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: { ...form, formStartedAt },
    })
    status.value = 'success'
    Object.assign(form, { nombre: '', empresa: '', email: '', telefono: '', asunto: '', mensaje: '', website: '' })
  } catch (error: unknown) {
    const requestError = error as { data?: { statusMessage?: string } }
    serverError.value = requestError.data?.statusMessage || serverError.value
    status.value = 'error'
  }
}
</script>

<style scoped>
.contact-form { padding: clamp(28px, 3vw, 46px); background: white; }
.form-heading { margin-bottom: clamp(34px, 4vw, 52px); }
.form-heading > div { display: flex; justify-content: space-between; gap: 20px; padding-bottom: 16px; border-bottom: 1px solid var(--line); }
.form-heading span { color: #85898c; font-size: .63rem; letter-spacing: .08em; text-transform: uppercase; }
.form-heading span:last-child { text-align: right; text-transform: none; }
.form-heading h3 { max-width: 650px; margin: 26px 0 0; font-size: clamp(2.45rem, 3.7vw, 4.25rem); font-weight: 400; letter-spacing: -.063em; line-height: .94; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 27px 24px; counter-reset: field; }
label { display: flex; min-width: 0; flex-direction: column; }
label.wide { grid-column: 1 / -1; }
label:not(.honeypot) { position: relative; counter-increment: field; }
label:not(.honeypot)::after { position: absolute; top: 1px; right: 0; color: #b2b5b6; content: '0' counter(field); font-size: .58rem; letter-spacing: .08em; }
label > span { margin-bottom: 12px; color: #5f6468; font-size: .67rem; letter-spacing: .075em; text-transform: uppercase; transition: color .25s; }
label:focus-within > span { color: var(--blue); }
input, select, textarea { width: 100%; border: 0; border-bottom: 1px solid rgba(16,18,20,.22); border-radius: 0; padding: 11px 32px 15px 0; color: var(--onyx); outline: none; background: transparent; font-size: .98rem; transition: border-color .25s, padding-left .25s; }
input:focus, select:focus, textarea:focus { border-color: var(--blue); padding-left: 7px; }
textarea { min-height: 94px; resize: vertical; }
small { margin-top: 7px; color: #a82929; font-size: .68rem; }
.honeypot { position: absolute; left: -10000px; }
.form-actions { display: flex; margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--line); align-items: center; justify-content: space-between; gap: 30px; }
.form-actions p { max-width: 340px; margin: 0; color: #777b7e; font-size: .68rem; line-height: 1.5; }
.form-actions p a { color: var(--blue); text-decoration: underline; text-underline-offset: 3px; }
.form-actions button { display: flex; min-width: 182px; padding: 8px 8px 8px 22px; border: 0; border-radius: 999px; align-items: center; justify-content: space-between; gap: 20px; color: white; background: var(--onyx); cursor: pointer; transition: transform .35s var(--ease), background .3s; }
.form-actions button svg { box-sizing: content-box; padding: 12px; border-radius: 50%; color: var(--onyx); background: white; transition: transform .35s var(--ease); }
.form-actions button:hover { transform: translateY(-3px); background: var(--blue); }
.form-actions button:hover svg { transform: rotate(-12deg); }
.form-actions button:disabled { opacity: .6; cursor: wait; }
.form-message { margin: 26px 0 0; padding: 15px 18px; border-radius: 12px; font-size: .8rem; }
.form-message.success { color: #175d39; background: #e5f5eb; }
.form-message.error { color: #872f2f; background: #f8e8e8; }
@media (max-width: 620px) { .contact-form { padding: 30px 22px 34px; } .form-heading > div span:last-child { display: none; } .form-heading h3 { font-size: clamp(2.7rem, 12vw, 3.75rem); } .form-grid { grid-template-columns: 1fr; gap: 34px; } label.wide { grid-column: auto; } .form-actions { align-items: stretch; flex-direction: column; } .form-actions button { width: 100%; justify-content: space-between; } }
</style>
