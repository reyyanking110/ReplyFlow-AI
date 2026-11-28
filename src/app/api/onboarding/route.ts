import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { slugify } from '@/lib/utils';

const OnboardingSchema = z.object({
  businessName: z.string().min(2).max(100),
  category: z.string().min(2).max(60),
  description: z.string().max(500).optional().default(''),
  preferredLanguage: z.enum(['English', 'Urdu', 'Roman Urdu']).default('English'),
  faqTitle: z.string().max(150).optional().default(''),
  faqContent: z.string().max(2000).optional().default(''),
  seedDemo: z.boolean().optional().default(true),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = OnboardingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const { businessName, category, description, preferredLanguage, faqTitle, faqContent, seedDemo } =
      parsed.data;

    const slug = `${slugify(businessName)}-${Math.random().toString(36).slice(2, 6)}`;

    // 1. Create Organization
    const { data: org, error: orgError } = await supabase
      .from('organizations')
      .insert({
        name: businessName,
        slug,
        category,
        description,
        preferred_language: preferredLanguage,
        onboarding_completed: true,
      })
      .select()
      .single();

    if (orgError || !org) {
      return NextResponse.json({ error: orgError?.message || 'Failed to create organization' }, { status: 500 });
    }

    // 2. Add user as owner
    await supabase.from('organization_members').insert({
      organization_id: org.id,
      user_id: user.id,
      role: 'owner',
    });

    // 3. Update profile default_organization_id
    await supabase
      .from('profiles')
      .update({ default_organization_id: org.id })
      .eq('id', user.id);

    // 4. Optional initial FAQ
    if (faqTitle.trim() && faqContent.trim()) {
      await supabase.from('knowledge_documents').insert({
        organization_id: org.id,
        title: faqTitle.trim(),
        doc_type: 'faq',
        content: faqContent.trim(),
        status: 'ready',
        created_by: user.id,
      });
    }

    // 5. Optional safe demo seed data
    if (seedDemo) {
      const { data: contacts } = await supabase
        .from('contacts')
        .insert([
          {
            organization_id: org.id,
            full_name: 'Sarah Jenkins',
            email: 'sarah.jenkins@example.com',
            company: 'Northstar Retail',
            job_title: 'Operations Lead',
            tags: ['VIP', 'Retail'],
            is_demo: true,
          },
          {
            organization_id: org.id,
            full_name: 'Tariq Mahmood',
            email: 'tariq.m@example.com',
            company: 'Crescent Logistics',
            job_title: 'Founder',
            tags: ['Enterprise'],
            is_demo: true,
          },
        ])
        .select();

      await supabase.from('leads').insert([
        {
          organization_id: org.id,
          full_name: 'Sarah Jenkins',
          email: 'sarah.jenkins@example.com',
          company: 'Northstar Retail',
          status: 'qualified',
          priority: 'high',
          source: 'Website',
          owner_id: user.id,
          estimated_value: 4500,
          is_demo: true,
        },
        {
          organization_id: org.id,
          full_name: 'Tariq Mahmood',
          email: 'tariq.m@example.com',
          company: 'Crescent Logistics',
          status: 'new',
          priority: 'urgent',
          source: 'Inbound Chat',
          owner_id: user.id,
          estimated_value: 12000,
          is_demo: true,
        },
        {
          organization_id: org.id,
          full_name: 'Elena Rostova',
          email: 'elena.r@example.com',
          company: 'Studio Velo',
          status: 'proposal',
          priority: 'medium',
          source: 'Referral',
          owner_id: user.id,
          estimated_value: 3200,
          is_demo: true,
        },
      ]);

      if (contacts && contacts.length > 0) {
        const { data: conv } = await supabase
          .from('conversations')
          .insert({
            organization_id: org.id,
            contact_id: contacts[0].id,
            subject: 'Enterprise pricing & onboarding timeline',
            status: 'open',
            is_read: false,
            assigned_to: user.id,
            labels: ['Pricing', 'Demo'],
            is_demo: true,
          })
          .select()
          .single();

        if (conv) {
          await supabase.from('messages').insert([
            {
              organization_id: org.id,
              conversation_id: conv.id,
              sender_type: 'customer',
              content: 'Hi! We are evaluating ReplyFlow AI for our 12-person support team. What does your Growth plan include?',
            },
          ]);
        }
      }

      await supabase.from('automations').insert({
        organization_id: org.id,
        name: 'Notify team on new lead',
        description: 'Creates a workspace notification whenever a new lead enters the pipeline.',
        trigger_type: 'new_lead',
        action_type: 'create_notification',
        action_config: { message: 'A new lead has been added to your CRM pipeline.' },
        is_active: true,
        created_by: user.id,
      });
    }

    return NextResponse.json({ organization: org }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
