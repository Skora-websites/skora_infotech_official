import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { RowDataPacket } from 'mysql2';
import { requireAdmin } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';
import { Area, Field, SaveRow } from '@/components/admin/fields';
import { ConfirmSubmit } from '@/components/admin/ConfirmSubmit';

type TeamRow = RowDataPacket & {
  id: number;
  slug: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  sort_order: number;
};

async function saveMember(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id') || 0);
  const slug = String(formData.get('slug') || '').trim();
  const name = String(formData.get('name') || '').trim();
  if (!slug || !name) redirect('/admin/team');
  const values = [
    slug,
    name,
    String(formData.get('role') || ''),
    String(formData.get('bio') || ''),
    String(formData.get('photo') || ''),
    Number(formData.get('sort_order') || 0),
  ];

  if (id) {
    await query('UPDATE team_members SET slug=?, name=?, role=?, bio=?, photo=?, sort_order=? WHERE id=?', [
      ...values,
      id,
    ]);
  } else {
    await query(
      'INSERT INTO team_members (slug, name, role, bio, photo, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
      values,
    );
  }

  revalidatePath('/');
  revalidatePath('/about');
  revalidatePath('/admin/team');
  redirect('/admin/team');
}

async function deleteMember(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id'));
  if (Number.isInteger(id) && id > 0) {
    await query('DELETE FROM team_members WHERE id = ?', [id]);
  }
  revalidatePath('/');
  revalidatePath('/about');
  revalidatePath('/admin/team');
  redirect('/admin/team');
}

export default async function AdminTeam({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const params = await searchParams;
  const rows = await query<TeamRow>('SELECT * FROM team_members ORDER BY sort_order');
  const editing = params.edit
    ? await queryOne<TeamRow>('SELECT * FROM team_members WHERE id = ? LIMIT 1', [Number(params.edit)])
    : null;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-[22px] font-bold uppercase tracking-[-0.02em]">Team</h1>
        {editing ? (
          <Link href="/admin/team" className="text-[12px] text-ink/50 underline">
            Cancel edit
          </Link>
        ) : null}
      </div>

      <form action={saveMember} className="mt-4 grid gap-3 border border-[var(--line-ink)] bg-white p-4 sm:grid-cols-2">
        <input type="hidden" name="id" value={editing?.id ?? ''} />
        <Field label="Slug" name="slug" defaultValue={editing?.slug} required />
        <Field label="Name" name="name" defaultValue={editing?.name} required />
        <Field label="Role" name="role" defaultValue={editing?.role} />
        <Field label="Photo path" name="photo" defaultValue={editing?.photo} />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
        <div className="sm:col-span-2">
          <Area label="Bio" name="bio" defaultValue={editing?.bio} rows={3} />
        </div>
        <div className="sm:col-span-2">
          <SaveRow label={editing ? 'Update member' : 'Add member'} />
        </div>
      </form>

      <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[600px] border-collapse bg-white text-[12.5px]">
        <thead>
          <tr className="border-b border-ink/15 text-left font-mono text-[10px] uppercase tracking-[0.08em] text-ink/45">
            <th className="p-2">#</th>
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Slug</th>
            <th className="p-2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-ink/10">
              <td className="p-2 text-ink/40">{row.sort_order}</td>
              <td className="p-2">{row.name}</td>
              <td className="p-2">{row.role}</td>
              <td className="p-2 font-mono text-[11px] text-ink/50">{row.slug}</td>
              <td className="p-2">
                <div className="flex items-center gap-3">
                  <Link href={`/admin/team?edit=${row.id}`} className="underline">
                    Edit
                  </Link>
                  <form action={deleteMember}>
                    <input type="hidden" name="id" value={row.id} />
                    <ConfirmSubmit
                      message={`Remove ${row.name} from the team? This also removes their profile from the site.`}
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
