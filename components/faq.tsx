
import { Text } from '@/components/language';
import { Plus } from 'lucide-react';

export function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="faq-list">{<Text>{items.map(item => <details key={item.question}><summary>{<Text>{item.question}</Text>}<Plus size={20} aria-hidden="true" /></summary><p>{<Text>{item.answer}</Text>}</p></details>)}</Text>}</div>;
}
