<script setup lang="ts">
import { ref } from 'vue';

const steps = [
  {
    title: 'Quote requested',
    detail: 'A homeowner sends a repair request from the website.',
    source: 'Website form',
    message: 'Two posts are leaning. Can you quote a repair?',
    note: 'Newmarket, Ontario'
  },
  {
    title: 'Lead recorded',
    detail: 'The sales system saves the contact details and repair notes together.',
    source: 'Sales pipeline',
    message: 'Fence repair · Two leaning posts',
    note: 'New lead · Site visit needed'
  },
  {
    title: 'Team notified',
    detail: 'An email sends the estimator straight to the new lead.',
    source: 'Estimator’s inbox',
    message: 'New quote request in Newmarket',
    note: 'Assigned to the estimator'
  },
  {
    title: 'Follow-up scheduled',
    detail: 'The estimator gets a reminder to call on the next business day.',
    source: 'Calendar',
    message: 'Call about the fence repair',
    note: 'Tomorrow · 9 am'
  }
];
const selected = ref(0);
const last = steps.length - 1;
</script>

<template>
  <div class="grid gap-7 lg:grid-cols-[2fr_3fr] lg:items-stretch lg:gap-12">
    <ol class="divide-y divide-base-300 border-y border-base-content">
      <li v-for="(step, index) in steps" :key="step.title">
        <button type="button" :aria-pressed="selected === index" @click="selected = index"
          class="group flex w-full items-baseline gap-4 py-4 text-left sm:gap-6">
          <span class="text-sm font-semibold tabular-nums text-base-content/65 group-aria-pressed:text-secondary">0{{ index + 1 }}</span>
          <span>
            <span class="block text-xl font-semibold tracking-tight underline-offset-4 group-hover:underline group-aria-pressed:text-secondary group-aria-pressed:underline">{{ step.title }}</span>
            <span class="mt-1 block leading-relaxed text-base-content/75">{{ step.detail }}</span>
          </span>
        </button>
      </li>
    </ol>
    <div data-theme="carbon" class="flex min-w-0 flex-col justify-between gap-8 bg-neutral p-6 text-neutral-content sm:p-10 lg:p-12">
      <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span>Example · Fence repair</span>
        <span class="font-semibold text-primary">Step {{ selected + 1 }} of {{ steps.length }}</span>
      </div>
      <div aria-live="polite" aria-atomic="true" class="grid">
        <div v-for="(step, index) in steps" :key="step.title" :aria-hidden="index !== selected"
          class="col-start-1 row-start-1 self-center opacity-0 motion-safe:translate-y-2 motion-safe:transition-[opacity,translate] motion-safe:duration-300 aria-[hidden=false]:translate-y-0 aria-[hidden=false]:opacity-100">
          <h3 class="flex items-center gap-3 text-xs font-semibold tracking-[.15em] text-primary uppercase">
            <span aria-hidden="true" class="h-0.5 w-7 bg-primary"></span>{{ step.source }}
          </h3>
          <p class="mt-5 text-3xl font-semibold leading-tight tracking-[-.04em] text-balance sm:text-4xl xl:text-5xl">{{ step.message }}</p>
          <p class="mt-5 text-lg text-base-content/75">{{ step.note }}</p>
        </div>
      </div>
      <div class="flex flex-wrap gap-3 border-t border-base-content/20 pt-6">
        <button type="button" class="btn btn-primary h-12 px-5 text-base" @click="selected = (selected + 1) % steps.length">
          {{ selected === last ? 'Start again' : 'Next step' }}
        </button>
        <button type="button" class="btn btn-ghost h-12 text-base" :disabled="selected === 0" @click="selected--">Back</button>
      </div>
    </div>
  </div>
</template>
