'use server';

import { revalidatePath } from 'next/cache';
import { setReadDone, togglePracticeItem, recomputeCompletion } from '../lib/db';
import { loadLesson } from '../lib/content';

export async function markRead(slug, done) {
  setReadDone(slug, done);
  recomputeCompletion(slug, loadLesson(slug).practice.length);
  revalidatePath('/');
  revalidatePath(`/lesson/${slug}`);
}

export async function togglePractice(slug, index) {
  togglePracticeItem(slug, index);
  recomputeCompletion(slug, loadLesson(slug).practice.length);
  revalidatePath('/');
  revalidatePath(`/lesson/${slug}`);
}
