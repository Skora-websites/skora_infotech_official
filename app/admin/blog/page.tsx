import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { RowDataPacket } from 'mysql2';
import { requireAdmin } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';
import { Area, Field, SaveRow } from '@/components/admin/fields';
import { ConfirmSubmit } from '@/components/admin/ConfirmSubmit';

type PostRow = RowDataPacket & {
  id: number;
  slug: string;
  category: string;
  read_minutes: number;
  published_at: string;
  title: string;
  excerpt: string;
  body: string;
  cover_image: string;
  author: string;
  sort_order: number;
};

async function savePost(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id') || 0);
  const slug = String(formData.get('slug') || '').trim();
  const title = String(formData.get('title') || '').trim();
  if (!slug || !title) redirect('/admin/blog');
  const values = [
    slug,
    String(formData.get('category') || ''),
    Number(formData.get('read_minutes') || 5),
    String(formData.get('published_at') || ''),
    title,
    String(formData.get('excerpt') || ''),
    String(formData.get('body') || ''),
    String(formData.get('cover_image') || ''),
    String(formData.get('author') || ''),
    Number(formData.get('sort_order') || 0),
  ];

  if (id) {
    await query(
      `UPDATE blog_posts SET slug=?, category=?, read_minutes=?, published_at=?, title=?, excerpt=?, body=?, cover_image=?, author=?, sort_order=? WHERE id=?`,
      [...values, id],
    );
  } else {
    await query(
      `INSERT INTO blog_posts (slug, category, read_minutes, published_at, title, excerpt, body, cover_image, author, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      values,
    );
  }

  revalidatePath('/');
  revalidatePath('/insights');
  revalidatePath(`/blog/${slug}`);
  revalidatePath('/admin/blog');
  redirect('/admin/blog');
}

async function deletePost(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id'));
  if (Number.isInteger(id) && id > 0) {
    await query('DELETE FROM blog_posts WHERE id = ?', [id]);
  }
  revalidatePath('/insights');
  revalidatePath('/');
  revalidatePath('/admin/blog');
  redirect('/admin/blog');
}

export default async function AdminBlog({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const params = await searchParams;
  const rows = await query<PostRow>('SELECT * FROM blog_posts ORDER BY published_at DESC');
  const editing = params.edit
    ? await queryOne<PostRow>('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [Number(params.edit)])
    : null;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-[22px] font-bold uppercase tracking-[-0.02em]">Blog posts</h1>
        {editing ? (
          <Link href="/admin/blog" className="text-[12px] text-ink/50 underline">
            Cancel edit
          </Link>
        ) : null}
      </div>

      <form action={savePost} className="mt-4 grid gap-3 border border-[var(--line-ink)] bg-white p-4 sm:grid-cols-2">
        <input type="hidden" name="id" value={editing?.id ?? ''} />
        <Field label="Slug" name="slug" defaultValue={editing?.slug} required />
        <Field label="Category" name="category" defaultValue={editing?.category} />
        <Field label="Read minutes" name="read_minutes" type="number" defaultValue={editing?.read_minutes ?? 5} />
        <Field label="Published at" name="published_at" type="date" defaultValue={editing?.published_at} />
        <Field label="Cover image path" name="cover_image" defaultValue={editing?.cover_image} />
        <Field label="Author" name="author" defaultValue={editing?.author} />
        <div className="sm:col-span-2">
          <Field label="Title" name="title" defaultValue={editing?.title} required />
        </div>
        <div className="sm:col-span-2">
          <Area label="Excerpt" name="excerpt" defaultValue={editing?.excerpt} rows={2} />
        </div>
        <div className="sm:col-span-2">
          <Area
            label="Body (markdown)"
            name="body"
            defaultValue={editing?.body}
            rows={10}
            hint="Use ## for section headings."
          />
        </div>
        <Field label="Sort order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
        <div className="sm:col-span-2">
          <SaveRow label={editing ? 'Update post' : 'Create post'} />
        </div>
      </form>

      <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse bg-white text-[12.5px]">
        <thead>
          <tr className="border-b border-ink/15 text-left font-mono text-[10px] uppercase tracking-[0.08em] text-ink/45">
            <th className="p-2">Date</th>
            <th className="p-2">Title</th>
            <th className="p-2">Category</th>
            <th className="p-2">Slug</th>
            <th className="p-2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-ink/10">
              <td className="p-2 font-mono text-[11px] text-ink/50">{row.published_at}</td>
              <td className="p-2">{row.title}</td>
              <td className="p-2">{row.category}</td>
              <td className="p-2 font-mono text-[11px] text-ink/50">{row.slug}</td>
              <td className="p-2">
                <div className="flex items-center gap-3">
                  <Link href={`/admin/blog?edit=${row.id}`} className="underline">
                    Edit
                  </Link>
                  <form action={deletePost}>
                    <input type="hidden" name="id" value={row.id} />
                    <ConfirmSubmit
                      message={`Delete “${row.title}”? This removes the post from the site and cannot be undone.`}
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
