import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';
import { splitTextIntoChunks } from '@/lib/ai/rag';

const KnowledgeSchema = z.object({
  title: z.string().min(2).max(200),
  docType: z.enum(['pdf', 'txt', 'faq', 'policy']),
  content: z.string().min(5).max(50000),
  fileSize: z.number().int().nonnegative().optional(),
});

export async function POST(request: Request) {
  try {
    const ctx = await getWorkspaceContext();
    if (!ctx || !ctx.organization) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = KnowledgeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const supabase = await createClient();
    const { title, docType, content, fileSize } = parsed.data;

    const { data: doc, error: docError } = await supabase
      .from('knowledge_documents')
      .insert({
        organization_id: ctx.organization.id,
        title,
        doc_type: docType,
        content,
        file_size: fileSize ?? content.length,
        status: 'ready',
        created_by: ctx.userId,
      })
      .select()
      .single();

    if (docError || !doc) {
      return NextResponse.json({ error: docError?.message || 'Failed to save document' }, { status: 500 });
    }

    const chunks = splitTextIntoChunks(content);
    if (chunks.length > 0) {
      await supabase.from('knowledge_chunks').insert(
        chunks.map((chunk, idx) => ({
          organization_id: ctx.organization!.id,
          document_id: doc.id,
          content: chunk,
          chunk_index: idx,
        }))
      );
    }

    return NextResponse.json({ document: doc, chunksCount: chunks.length }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
