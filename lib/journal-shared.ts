export type JournalCategory = 'Destinations' | 'Travel stories' | 'Community & conservation' | 'Hillsome news' | 'Travel advice';
export type JournalPost = {
  id?: string; slug: string; title: string; excerpt: string; body: string;
  category: JournalCategory; cover_image: string; image_alt: string; author: string;
  status: 'draft' | 'published'; featured: boolean; published_at: string | null;
  seo_title: string; seo_description: string; created_at?: string; updated_at?: string;
};
export const journalCategories: JournalCategory[] = ['Destinations', 'Travel stories', 'Community & conservation', 'Hillsome news', 'Travel advice'];
export function journalDate(value: string | null) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-GB', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value));
}

/** Turn plain-text editorial copy into paragraphs and level-two headings. */
export function journalBlocks(body:string):{kind:'heading'|'paragraph';text:string}[] {
  const blocks:{kind:'heading'|'paragraph';text:string}[]=[];
  let lines:string[]=[];
  const flush=()=>{if(lines.length){blocks.push({kind:'paragraph',text:lines.join(' ')});lines=[];}};
  for(const line of body.replace(/\r/g,'').split('\n')){
    const trimmed=line.trim();
    if(trimmed.startsWith('## ')){flush();blocks.push({kind:'heading',text:trimmed.slice(3).trim()});}
    else if(!trimmed)flush();
    else lines.push(trimmed);
  }
  flush();return blocks;
}
