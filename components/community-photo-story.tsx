import Image from '@/components/localized-image';
import { Text } from '@/components/language';
import styles from './community-photo-story.module.css';

const journey = [
  { image: 'journey-started', caption: 'The journey started', alt: 'Three children at a doorway with new sandals' },
  { image: 'back-to-school', caption: 'They went back to school', alt: 'Four children in school uniforms with backpacks, standing in a garden' },
] as const;
const portraits = [
  { image: 'portrait-learning', caption: 'Learning materials', alt: 'A young person in a striped top holding learning materials' },
  { image: 'portrait-books', caption: 'Books for the journey', alt: 'A child holding a book against an earthen wall' },
  { image: 'portrait-supplies', caption: 'School supplies', alt: 'A smiling child holding notebooks and pens' },
  { image: 'portrait-hope', caption: 'Growing with hope', alt: 'A child standing beside a doorway in a yellow dress' },
  { image: 'portrait-smile', caption: 'A brighter smile', alt: 'A smiling child giving a thumbs-up beside greenery' },
] as const;

export function CommunityPhotoStory() {
  return <section className={`section ${styles.story}`} id="our-community-journey" aria-labelledby="community-journey-title">
    <div className={styles.intro}>
      <span className="eyebrow"><Text>OUR COMMUNITY JOURNEY</Text></span>
      <h2 id="community-journey-title"><Text>A journey of</Text><br /><em><Text>hope and possibility.</Text></em></h2>
      <p><Text>From the first steps to returning to school, these photographs share moments from the journey.</Text></p>
    </div>
    <ol className={styles.journey}>
      {journey.map((photo, index) => <li key={photo.image}>
        <figure>
          <div className={styles.journeyImage}><Image src={`/images/impact-${photo.image}.webp`} alt={photo.alt} fill sizes="(max-width: 700px) 86vw, 40vw" /></div>
          <figcaption><span className={styles.step} aria-hidden="true">0{index + 1}</span><h3><Text>{photo.caption}</Text></h3></figcaption>
        </figure>
      </li>)}
    </ol>
    <figure className={styles.mentorship}>
      <div className={styles.mentorshipImage}><Image src="/images/impact-mentorship.webp" alt="An adult sitting with two children outside a home" fill sizes="(max-width: 700px) 86vw, 35vw" /></div>
      <figcaption><span className="eyebrow"><Text>WALKING TOGETHER</Text></span><h3><Text>Mentorship, guidance and a word of hope.</Text></h3><p><Text>Possibilities for life transformation.</Text></p></figcaption>
    </figure>
    <figure className={styles.supplies}>
      <div className={styles.suppliesImage}><Image src="/images/impact-school-and-bedding.webp" alt="Children and adults gathered outdoors with backpacks and upright mattresses" fill sizes="(max-width: 700px) 86vw, 86vw" /></div>
      <figcaption><h3><Text>School materials and bedding supplies</Text></h3><p><Text>Practical support along the way.</Text></p></figcaption>
    </figure>
    <div className={styles.portraitStory}>
      <div className={styles.portraitIntro}><span className="eyebrow"><Text>FACES OF THE JOURNEY</Text></span><h2><Text>One brick</Text><br /><em><Text>at a time.</Text></em></h2><p><Text>The journey is a little bit long, but worthy to walk together, one brick at a time, leading to transformation.</Text></p></div>
      <div className={styles.portraits}>{portraits.map(photo => <figure key={photo.image}>
        <div className={styles.portraitImage}><Image src={`/images/impact-${photo.image}.webp`} alt={photo.alt} fill sizes="(max-width: 700px) 38vw, 180px" /></div>
        <figcaption><Text>{photo.caption}</Text></figcaption>
      </figure>)}</div>
    </div>
    <div className={styles.social}><div><span className="eyebrow"><Text>HILLSOME TRAILS BRICK</Text></span><p><Text>Follow our Community Impact journey.</Text></p></div><a className="button outline" href="https://www.instagram.com/hillsometrailsbrick/" target="_blank" rel="noopener noreferrer"><Text>View on Instagram</Text></a></div>
  </section>;
}
