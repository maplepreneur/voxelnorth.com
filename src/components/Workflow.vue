<script setup lang="ts">
import { computed, ref } from 'vue';

const steps = [
  ['Quote requested', 'A homeowner submits a fence repair request through your website.'],
  ['Lead recorded', 'Their contact details and repair notes go into one new lead in your sales pipeline.'],
  ['Team notified', 'The estimator gets an email with the job details and a link to the lead.'],
  ['Follow-up scheduled', 'A reminder appears on the estimator’s calendar for the next business day.']
];
const selected = ref(0);
const current = computed(() => steps[selected.value]);
</script>

<template>
  <div class="border border-base-300 rounded-box bg-neutral p-6 sm:p-9">
    <div class="flex justify-between gap-3 border-b border-base-300 pb-5 text-sm">
      <span>Example · Fence repair</span>
      <span class="text-primary">Step {{ selected + 1 }} of {{ steps.length }}</span>
    </div>
    <div class="my-6 flex gap-2" aria-hidden="true">
      <span v-for="(_, index) in steps" :key="index" class="h-1 flex-1" :class="index <= selected ? 'bg-primary' : 'bg-base-300'"></span>
    </div>
    <div aria-live="polite" class="min-h-36">
      <h3 class="text-2xl font-semibold">{{ current[0] }}</h3>
      <p class="mt-3 leading-relaxed text-base-content/80">{{ current[1] }}</p>
    </div>
    <div class="flex flex-wrap gap-3">
      <button class="btn btn-primary" @click="selected = (selected + 1) % steps.length">
        {{ selected === steps.length - 1 ? 'Start again' : 'Next step' }}
      </button>
      <button class="btn btn-ghost" :disabled="selected === 0" @click="selected--">Back</button>
    </div>
  </div>
</template>
