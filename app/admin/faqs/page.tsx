import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { RowDataPacket } from 'mysql2';
import { requireAdmin } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';
import { Area, Field, SaveRow } from '@/components/admin/fields';
import { ConfirmSubmit } from '@/components/admin/ConfirmSubmit';

type FaqRow = RowDataPacket & { id: number; question: string; answer: string; sort_order: number };

async function saveFaq(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id') || 0);
  const question = String(formData.get('question') || '').trim();
  if (!question) redirect('/admin/faqs');
  const values = [
    question,
    String(formData.get('answer') || ''),
    Number(formData.get('sort_order') || 0),
  ];

  if (id) {
    await query('UPDATE faqs SET question=?, answer=?, sort_order=? WHERE id=?', [...values, id]);
  } else {
    await query('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)', values);
  }

  revalidatePath('/');
  revalidatePath('/pricing');
  revalidatePath('/process');
  revalidatePath('/admin/faqs');
  redirect('/admin/faqs');
}

async function deleteFaq(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id'));
  if (Number.isInteger(id) && id > 0) {
    await query('DELETE FROM faqs WHERE id = ?', [id]);
  }
  revalidatePath('/');
  revalidatePath('/pricing');
  revalidatePath('/admin/faqs');
  redirect('/admin/faqs');
}

export default async function AdminFaqs({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const params = await searchParams;
  const rows = await query<FaqRow>('SELECT * FROM faqs ORDER BY sort_order');
  const editing = params.edit ? await queryOne<FaqRow>('SELECT * FROM faqs WHERE id = ? LIMIT 1', [Number(params.edit)]) : null;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-[22px] font-bold uppercase tracking-[-0.02em]">FAQs</h1>
        {editing ? (
          <Link href="/admin/faqs" className="text-[12px] text-ink/50 underline">
            Cancel edit
          </Link>
        ) : null}
      </div>

      <form action={saveFaq} className="mt-4 grid gap-3 border border-[var(--line-ink)] bg-white p-4">
        <input type="hidden" name="id" value={editing?.id ?? ''} />
        <Field label="Question" name="question" defaultValue={editing?.question} required />
        <Area label="Answer" name="answer" defaultValue={editing?.answer} rows={4} />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
        <SaveRow label={editing ? 'Update FAQ' : 'Create FAQ'} />
      </form>

      <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse bg-white text-[12.5px]">
        <thead>
          <tr className="border-b border-ink/15 text-left font-mono text-[10px] uppercase tracking-[0.08em] text-ink/45">
            <th className="p-2">#</th>
            <th className="p-2">Question</th>
            <th className="p-2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-ink/10">
              <td className="p-2 text-ink/40">{row.sort_order}</td>
              <td className="p-2">{row.question}</td>
              <td className="p-2">
                <div className="flex items-center gap-3">
                  <Link href={`/admin/faqs?edit=${row.id}`} className="underline">
                    Edit
                  </Link>
                  <form action={deleteFaq}>
                    <input type="hidden" name="id" value={row.id} />
                    <ConfirmSubmit
                      message={`Delete “${row.question}”? This removes the FAQ from the site and cannot be undone.`}
                      className="text-[#b42318] underline"
                    >
                      Delete
                    </ConfirmSubmit>
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
