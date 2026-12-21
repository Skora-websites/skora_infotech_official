import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { RowDataPacket } from 'mysql2';
import { requireAdmin } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';
import { Area, Field, SaveRow } from '@/components/admin/fields';
import { ConfirmSubmit } from '@/components/admin/ConfirmSubmit';

type ReviewRow = RowDataPacket & {
  id: number;
  client: string;
  author: string;
  author_role: string;
  initials: string;
  avatar: string;
  quote: string;
  pr_number: number;
  pr_title: string;
  filename: string;
  sort_order: number;
};

async function saveReview(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id') || 0);
  const client = String(formData.get('client') || '').trim();
  const author = String(formData.get('author') || '').trim();
  if (!client || !author) redirect('/admin/reviews');
  const values = [
    client,
    author,
    String(formData.get('author_role') || ''),
    String(formData.get('initials') || ''),
    String(formData.get('avatar') || ''),
    String(formData.get('quote') || ''),
    Number(formData.get('pr_number') || 0),
    String(formData.get('pr_title') || ''),
    String(formData.get('filename') || ''),
    Number(formData.get('sort_order') || 0),
  ];

  if (id) {
    await query(
      `UPDATE reviews SET client=?, author=?, author_role=?, initials=?, avatar=?, quote=?, pr_number=?, pr_title=?, filename=?, sort_order=? WHERE id=?`,
      [...values, id],
    );
  } else {
    await query(
      `INSERT INTO reviews (client, author, author_role, initials, avatar, quote, pr_number, pr_title, filename, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      values,
    );
  }

  revalidatePath('/');
  revalidatePath('/work');
  revalidatePath('/about');
  revalidatePath('/admin/reviews');
  redirect('/admin/reviews');
}

async function deleteReview(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id'));
  if (Number.isInteger(id) && id > 0) {
    await query('DELETE FROM reviews WHERE id = ?', [id]);
  }
  revalidatePath('/');
  revalidatePath('/work');
  revalidatePath('/admin/reviews');
  redirect('/admin/reviews');
}

export default async function AdminReviews({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const params = await searchParams;
  const rows = await query<ReviewRow>('SELECT * FROM reviews ORDER BY sort_order');
  const editing = params.edit
    ? await queryOne<ReviewRow>('SELECT * FROM reviews WHERE id = ? LIMIT 1', [Number(params.edit)])
    : null;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-[22px] font-bold uppercase tracking-[-0.02em]">Reviews</h1>
        {editing ? (
          <Link href="/admin/reviews" className="text-[12px] text-ink/50 underline">
            Cancel edit
          </Link>
        ) : null}
      </div>

      <form action={saveReview} className="mt-4 grid gap-3 border border-[var(--line-ink)] bg-white p-4 sm:grid-cols-2">
        <input type="hidden" name="id" value={editing?.id ?? ''} />
        <Field label="Client" name="client" defaultValue={editing?.client} required />
        <Field label="Author" name="author" defaultValue={editing?.author} required />
        <Field label="Author role" name="author_role" defaultValue={editing?.author_role} />
        <Field label="Initials" name="initials" defaultValue={editing?.initials} />
        <Field label="Avatar path" name="avatar" defaultValue={editing?.avatar} />
        <Field label="PR number" name="pr_number" type="number" defaultValue={editing?.pr_number ?? 0} />
        <Field label="PR title" name="pr_title" defaultValue={editing?.pr_title} />
        <Field label="Filename" name="filename" defaultValue={editing?.filename} />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
        <div className="sm:col-span-2">
          <Area label="Quote" name="quote" defaultValue={editing?.quote} rows={3} />
        </div>
        <div className="sm:col-span-2">
          <SaveRow label={editing ? 'Update review' : 'Create review'} />
        </div>
      </form>

      <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[600px] border-collapse bg-white text-[12.5px]">
        <thead>
          <tr className="border-b border-ink/15 text-left font-mono text-[10px] uppercase tracking-[0.08em] text-ink/45">
            <th className="p-2">#</th>
            <th className="p-2">Client</th>
            <th className="p-2">Author</th>
            <th className="p-2">PR</th>
            <th className="p-2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-ink/10">
              <td className="p-2 text-ink/40">{row.sort_order}</td>
              <td className="p-2">{row.client}</td>
              <td className="p-2">{row.author}</td>
              <td className="p-2 font-mono text-[11px] text-ink/50">#{row.pr_number}</td>
              <td className="p-2">
                <div className="flex items-center gap-3">
                  <Link href={`/admin/reviews?edit=${row.id}`} className="underline">
                    Edit
                  </Link>
                  <form action={deleteReview}>
                    <input type="hidden" name="id" value={row.id} />
                    <ConfirmSubmit
                      message={`Delete the ${row.client} review? This removes it from the site and cannot be undone.`}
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
