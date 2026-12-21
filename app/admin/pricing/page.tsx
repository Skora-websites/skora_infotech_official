import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { requireAdmin } from '@/lib/auth';
import { pool, query, queryOne } from '@/lib/db';
import { Area, Field, SaveRow, Toggle } from '@/components/admin/fields';
import { ConfirmSubmit } from '@/components/admin/ConfirmSubmit';

type PlanRow = RowDataPacket & {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  billing_label: string;
  is_popular: number;
  cta_label: string;
  base_price: number;
  engineer_price: number;
  engineers_default: number;
  designer_addon: number;
  sort_order: number;
};

async function savePlan(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id') || 0);
  const slug = String(formData.get('slug') || '').trim();
  const name = String(formData.get('name') || '').trim();
  if (!slug || !name) redirect('/admin/pricing');
  const values = [
    slug,
    name,
    String(formData.get('tagline') || ''),
    Number(formData.get('price') || 0),
    String(formData.get('billing_label') || ''),
    formData.get('is_popular') ? 1 : 0,
    String(formData.get('cta_label') || ''),
    Number(formData.get('base_price') || 0),
    Number(formData.get('engineer_price') || 0),
    Number(formData.get('engineers_default') || 0),
    Number(formData.get('designer_addon') || 0),
    Number(formData.get('sort_order') || 0),
  ];

  let planId = id;
  if (id) {
    await query(
      `UPDATE pricing_plans SET slug=?, name=?, tagline=?, price=?, billing_label=?, is_popular=?, cta_label=?, base_price=?, engineer_price=?, engineers_default=?, designer_addon=?, sort_order=? WHERE id=?`,
      [...values, id],
    );
  } else {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO pricing_plans (slug, name, tagline, price, billing_label, is_popular, cta_label, base_price, engineer_price, engineers_default, designer_addon, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      values,
    );
    planId = result.insertId;
  }

  const features = String(formData.get('features') || '')
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);

  await query('DELETE FROM plan_features WHERE plan_id = ?', [planId]);
  for (const [index, text] of features.entries()) {
    await query('INSERT INTO plan_features (plan_id, text, sort_order) VALUES (?, ?, ?)', [planId, text, index + 1]);
  }

  revalidatePath('/');
  revalidatePath('/pricing');
  revalidatePath('/admin/pricing');
  redirect('/admin/pricing');
}

async function deletePlan(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = Number(formData.get('id'));
  if (Number.isInteger(id) && id > 0) {
    await query('DELETE FROM pricing_plans WHERE id = ?', [id]);
  }
  revalidatePath('/');
  revalidatePath('/pricing');
  revalidatePath('/admin/pricing');
  redirect('/admin/pricing');
}

export default async function AdminPricing({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const params = await searchParams;
  const rows = await query<PlanRow>('SELECT * FROM pricing_plans ORDER BY sort_order');
  const editing = params.edit
    ? await queryOne<PlanRow>('SELECT * FROM pricing_plans WHERE id = ? LIMIT 1', [Number(params.edit)])
    : null;
  const editingFeatures = editing
    ? await query<{ text: string }>('SELECT text FROM plan_features WHERE plan_id = ? ORDER BY sort_order', [
        editing.id,
      ])
    : [];

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-[22px] font-bold uppercase tracking-[-0.02em]">Pricing</h1>
        {editing ? (
          <Link href="/admin/pricing" className="text-[12px] text-ink/50 underline">
            Cancel edit
          </Link>
        ) : null}
      </div>

      <form action={savePlan} className="mt-4 grid gap-3 border border-[var(--line-ink)] bg-white p-4 sm:grid-cols-2">
        <input type="hidden" name="id" value={editing?.id ?? ''} />
        <Field label="Slug" name="slug" defaultValue={editing?.slug} required />
        <Field label="Name" name="name" defaultValue={editing?.name} required />
        <Field label="Tagline" name="tagline" defaultValue={editing?.tagline} />
        <Field label="Price" name="price" type="number" defaultValue={editing?.price ?? 0} />
        <Field label="Billing label" name="billing_label" defaultValue={editing?.billing_label} />
        <Field label="CTA label" name="cta_label" defaultValue={editing?.cta_label} />
        <Field label="Base price" name="base_price" type="number" defaultValue={editing?.base_price ?? 0} />
        <Field label="Engineer price" name="engineer_price" type="number" defaultValue={editing?.engineer_price ?? 0} />
        <Field
          label="Engineers default"
          name="engineers_default"
          type="number"
          defaultValue={editing?.engineers_default ?? 0}
        />
        <Field label="Designer add-on" name="designer_addon" type="number" defaultValue={editing?.designer_addon ?? 0} />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
        <Toggle label="Most chosen" name="is_popular" defaultChecked={Boolean(editing?.is_popular)} />
        <div className="sm:col-span-2">
          <Area
            label="Features"
            name="features"
            defaultValue={editingFeatures.map((f) => f.text).join('; ')}
            rows={4}
            hint="Semicolon separated"
          />
        </div>
        <div className="sm:col-span-2">
          <SaveRow label={editing ? 'Update plan' : 'Create plan'} />
        </div>
      </form>

      <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse bg-white text-[12.5px]">
        <thead>
          <tr className="border-b border-ink/15 text-left font-mono text-[10px] uppercase tracking-[0.08em] text-ink/45">
            <th className="p-2">#</th>
            <th className="p-2">Name</th>
            <th className="p-2">Price</th>
            <th className="p-2">Popular</th>
            <th className="p-2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-ink/10">
              <td className="p-2 text-ink/40">{row.sort_order}</td>
              <td className="p-2">{row.name}</td>
              <td className="p-2">₹{row.price.toLocaleString('en-IN')}</td>
              <td className="p-2">{row.is_popular ? 'Yes' : '—'}</td>
              <td className="p-2">
                <div className="flex items-center gap-3">
                  <Link href={`/admin/pricing?edit=${row.id}`} className="underline">
                    Edit
                  </Link>
                  <form action={deletePlan}>
                    <input type="hidden" name="id" value={row.id} />
                    <ConfirmSubmit
                      message={`Delete the ${row.name} plan? This removes it from the site and cannot be undone.`}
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
