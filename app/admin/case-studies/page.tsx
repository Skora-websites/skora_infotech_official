import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { RowDataPacket } from 'mysql2';
import { requireAdmin } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';
import { Area, Field, SaveRow, Toggle } from '@/components/admin/fields';
import { ConfirmSubmit } from '@/components/admin/ConfirmSubmit';

type CaseRow = RowDataPacket & {
  id: number;
  slug: string;
  number: string;
  client: string;
  industry: string;
  type: string;
  title: string;
  metric_value: string;
  metric_label: string;
  cover_image: string;
  body: string;
  featured: number;
  sort_order: number;
};

function parseBody(value: unknown) {
  if (!value) return {} as Record<string, unknown>;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value) as Record<string, unknown>;
    } catch {
      return {} as Record<string, unknown>;
    }
  }
  return value as Record<string, unknown>;
}

async function saveCase(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id') || 0);
  const slug = String(formData.get('slug') || '').trim();
  const client = String(formData.get('client') || '').trim();
  const title = String(formData.get('title') || '').trim();
  if (!slug || !client || !title) redirect('/admin/case-studies');
  const body = JSON.stringify({
    excerpt: String(formData.get('excerpt') || ''),
    challenge: String(formData.get('challenge') || ''),
    built: String(formData.get('built') || ''),
    results: String(formData.get('results') || '')
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean),
    stack: String(formData.get('stack') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    timeline: String(formData.get('timeline') || ''),
    quote: String(formData.get('quote') || ''),
    quote_author: String(formData.get('quote_author') || ''),
  });

  const values = [
    slug,
    String(formData.get('number') || ''),
    String(formData.get('client') || ''),
    String(formData.get('industry') || ''),
    String(formData.get('type') || ''),
    String(formData.get('title') || ''),
    String(formData.get('metric_value') || ''),
    String(formData.get('metric_label') || ''),
    String(formData.get('cover_image') || ''),
    body,
    formData.get('featured') ? 1 : 0,
    Number(formData.get('sort_order') || 0),
  ];

  if (id) {
    await query(
      `UPDATE case_studies SET slug=?, number=?, client=?, industry=?, type=?, title=?, metric_value=?, metric_label=?, cover_image=?, body=?, featured=?, sort_order=? WHERE id=?`,
      [...values, id],
    );
  } else {
    await query(
      `INSERT INTO case_studies (slug, number, client, industry, type, title, metric_value, metric_label, cover_image, body, featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      values,
    );
  }

  revalidatePath('/');
  revalidatePath('/work');
  revalidatePath(`/work/${slug}`);
  revalidatePath('/admin/case-studies');
  redirect('/admin/case-studies');
}

async function deleteCase(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id'));
  if (Number.isInteger(id) && id > 0) {
    await query('DELETE FROM case_studies WHERE id = ?', [id]);
  }
  revalidatePath('/');
  revalidatePath('/work');
  revalidatePath('/admin/case-studies');
  redirect('/admin/case-studies');
}

export default async function AdminCaseStudies({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const params = await searchParams;
  const rows = await query<CaseRow>('SELECT * FROM case_studies ORDER BY sort_order');
  const editing = params.edit
    ? await queryOne<CaseRow>('SELECT * FROM case_studies WHERE id = ? LIMIT 1', [Number(params.edit)])
    : null;
  const body = parseBody(editing?.body);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-[22px] font-bold uppercase tracking-[-0.02em]">Case studies</h1>
        {editing ? (
          <Link href="/admin/case-studies" className="text-[12px] text-ink/50 underline">
            Cancel edit
          </Link>
        ) : null}
      </div>

      <form action={saveCase} className="mt-4 grid gap-3 border border-[var(--line-ink)] bg-white p-4 sm:grid-cols-2">
        <input type="hidden" name="id" value={editing?.id ?? ''} />
        <Field label="Slug" name="slug" defaultValue={editing?.slug} required />
        <Field label="Number" name="number" defaultValue={editing?.number} />
        <Field label="Client" name="client" defaultValue={editing?.client} required />
        <Field label="Industry" name="industry" defaultValue={editing?.industry} />
        <Field label="Type" name="type" defaultValue={editing?.type} />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
        <div className="sm:col-span-2">
          <Field label="Title" name="title" defaultValue={editing?.title} required />
        </div>
        <Field label="Metric value" name="metric_value" defaultValue={editing?.metric_value} />
        <Field label="Metric label" name="metric_label" defaultValue={editing?.metric_label} />
        <Field label="Cover image path" name="cover_image" defaultValue={editing?.cover_image} />
        <Toggle label="Featured" name="featured" defaultChecked={Boolean(editing?.featured)} />
        <div className="sm:col-span-2">
          <Area label="Excerpt" name="excerpt" defaultValue={String(body.excerpt ?? '')} rows={2} />
        </div>
        <Area label="The challenge" name="challenge" defaultValue={String(body.challenge ?? '')} rows={3} />
        <Area label="What we built" name="built" defaultValue={String(body.built ?? '')} rows={3} />
        <Field
          label="Results"
          name="results"
          defaultValue={Array.isArray(body.results) ? (body.results as string[]).join('; ') : ''}
          hint="Semicolon separated"
        />
        <Field
          label="Stack"
          name="stack"
          defaultValue={Array.isArray(body.stack) ? (body.stack as string[]).join(', ') : ''}
          hint="Comma separated"
        />
        <Field label="Timeline" name="timeline" defaultValue={String(body.timeline ?? '')} />
        <Field label="Quote" name="quote" defaultValue={String(body.quote ?? '')} />
        <Field label="Quote author" name="quote_author" defaultValue={String(body.quote_author ?? '')} />
        <div className="sm:col-span-2">
          <SaveRow label={editing ? 'Update case study' : 'Create case study'} />
        </div>
      </form>

      <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[680px] border-collapse bg-white text-[12.5px]">
        <thead>
          <tr className="border-b border-ink/15 text-left font-mono text-[10px] uppercase tracking-[0.08em] text-ink/45">
            <th className="p-2">#</th>
            <th className="p-2">Client</th>
            <th className="p-2">Title</th>
            <th className="p-2">Slug</th>
            <th className="p-2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-ink/10">
              <td className="p-2 text-ink/40">{row.sort_order}</td>
              <td className="p-2">{row.client}</td>
              <td className="p-2">{row.title}</td>
              <td className="p-2 font-mono text-[11px] text-ink/50">{row.slug}</td>
              <td className="p-2">
                <div className="flex items-center gap-3">
                  <Link href={`/admin/case-studies?edit=${row.id}`} className="underline">
                    Edit
                  </Link>
                  <form action={deleteCase}>
                    <input type="hidden" name="id" value={row.id} />
                    <ConfirmSubmit
                      message={`Delete the ${row.client} case study? This removes it from the site and cannot be undone.`}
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
