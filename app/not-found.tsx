
import { Text } from '@/components/language';
import Link from 'next/link';export default function NotFound(){return <section className="page-intro"><span className="eyebrow"><Text>{"A DIFFERENT PATH"}</Text></span><h1><Text>{"This trail"}</Text><br/><Text>{"ends "}</Text><em><Text>{"here."}</Text></em></h1><p><Text>{"We couldn’t find that page. Your next journey is still waiting."}</Text></p><Link className="button" href="/tours"><Text>{"Explore our journeys"}</Text></Link></section>}
