import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { BookingSteps } from '@/components/travel-support';
import { Text } from '@/components/language';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';
import styles from './terms.module.css';

export async function generateMetadata() {
  const { language } = await getLanguagePreference();
  return localizeMetadata({
    title: 'Payment, Rescheduling & Cancellation | Hillsome Trails',
    description: 'Hillsome Trails partner booking conditions: payment schedules, flexible rescheduling, cancellation charges and park-permit rules.',
    robots: { index: false, follow: true },
  }, language, '/booking-terms');
}

export default function TermsPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.kicker}><Text>HILLSOME TRAILS · BOOKING CONDITIONS</Text></span>
          <h1><Text>Travel with clarity.</Text><br /><em><Text>Change plans with care.</Text></em></h1>
          <p><Text>We do everything we reasonably can to help protect your journey when plans change. Rescheduling comes first; cancellation is considered when a new date is not possible.</Text></p>
          <nav className={styles.jumpLinks} aria-label="Policy sections">
            <a href="#payments"><Text>Payments</Text><ArrowDownRight size={15} aria-hidden="true" /></a>
            <a href="#rescheduling"><Text>Rescheduling</Text><ArrowDownRight size={15} aria-hidden="true" /></a>
            <a href="#cancellations"><Text>Cancellations</Text><ArrowDownRight size={15} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <div className={styles.container}>
        <aside className={styles.reviewNote} role="note">
          <strong><Text>Policy under review — partner terms</Text></strong>
          <p><Text>The supplied partner document specifies a 30% initial payment for standard tours, but calls the non-refundable deposit 20% in the cancellation schedule. Hillsome Trails must confirm the correct cancellation deposit before these terms are approved. Until then, please request written, booking-specific conditions from our team.</Text></p>
        </aside>

        <section className={styles.lead} aria-labelledby="policy-priority">
          <div><span className={styles.number}>01 / OUR APPROACH</span><h2 id="policy-priority"><Text>Flexibility,</Text><br /><em><Text>wherever possible.</Text></em></h2></div>
          <div><p><Text>Our priority is to safeguard travellers’ investments and help them move their trip to a preferred future date if travel is disrupted.</Text></p><p><Text>We work with accommodation and transport partners to carry bookings forward wherever suppliers permit. Fees and availability may still apply, especially for park permits.</Text></p><p className={styles.qualifier}><Text>This page reproduces the supplied Partner Terms & Booking Conditions as a review draft. Individual traveller terms and any confirmed booking-specific conditions must be provided in writing by the team.</Text></p></div>
        </section>

        <section id="payments" className={styles.policySection} aria-labelledby="payment-title">
          <div className={styles.sectionHeading}><span className={styles.number}>02 / PAYMENT TERMS</span><h2 id="payment-title"><Text>When payments</Text> <em><Text>are due.</Text></em></h2><p><Text>The source policy distinguishes park permits, standard tours and last-minute bookings.</Text></p></div>
          <div className={styles.tableScroll}><table className={styles.policyTable}><thead><tr><th scope="col"><Text>Booking component</Text></th><th scope="col"><Text>Payment schedule</Text></th></tr></thead><tbody>
            <tr><th scope="row"><Text>Park permits</Text><small><Text>Gorilla, golden monkey, chimpanzee and other permits</Text></small></th><td><strong>100%</strong><p><Text>Payment within 7 days of invoice issuance.</Text></p></td></tr>
            <tr><th scope="row"><Text>Standard tour packages</Text></th><td><strong>30% + 70%</strong><p><Text>30% deposit within 7 days of invoice issuance; remaining 70% due 60 days before client arrival.</Text></p></td></tr>
            <tr><th scope="row"><Text>Last-minute bookings</Text><small><Text>Confirmed within 30 days of arrival</Text></small></th><td><strong>100%</strong><p><Text>Payment immediately upon confirmation.</Text></p></td></tr>
          </tbody></table></div>
        </section>

        <section id="rescheduling" className={styles.policySection} aria-labelledby="reschedule-title">
          <div className={styles.sectionHeading}><span className={styles.number}>03 / RESCHEDULING</span><h2 id="reschedule-title"><Text>New dates.</Text> <em><Text>Same anticipation.</Text></em></h2><p><Text>We first explore whether a planned journey can move rather than end.</Text></p></div>
          <div className={styles.detailGrid}>
            <article className={styles.detailCard}><span className={styles.cardNumber}>01</span><h3><Text>Tours & accommodation</Text></h3><p><Text>We work with accommodation and transport suppliers to carry deposits and reservations forward to a new travel date, without unnecessary penalties wherever suppliers permit.</Text></p></article>
            <article className={styles.detailCard}><span className={styles.cardNumber}>02</span><h3><Text>Park permits</Text></h3><p><Text>Gorilla, golden monkey, chimpanzee and other activity permits are governed by Rwanda Development Board regulations. The supplied policy states that moving a gorilla permit to a new date incurs a 20% RDB rescheduling fee calculated on the permit cost.</Text></p><small><Text>Permit dates and applicable fees remain subject to RDB rules and availability.</Text></small></article>
          </div>
        </section>

        <section id="cancellations" className={styles.policySection} aria-labelledby="cancellation-title">
          <div className={styles.sectionHeading}><span className={styles.number}>04 / CANCELLATION TERMS</span><h2 id="cancellation-title"><Text>If a journey</Text> <em><Text>cannot go ahead.</Text></em></h2><p><Text>As written in the supplied partner document, these charges apply if rescheduling is not possible and the booking is cancelled outright. The deposit discrepancy noted above must be resolved before approval.</Text></p></div>
          <div className={styles.tableScroll}><table className={styles.policyTable}><thead><tr><th scope="col"><Text>Cancellation timing</Text></th><th scope="col"><Text>Applicable fees & refunds in supplied document</Text></th></tr></thead><tbody>
            <tr><th scope="row"><Text>More than 30 days before arrival</Text></th><td><p><Text>The document states that the 20% down-payment deposit is non-refundable and remaining balances paid are refundable.</Text></p><small><Text>Requires confirmation: the payment schedule states 30% deposit.</Text></small></td></tr>
            <tr><th scope="row"><Text>30 days or fewer before arrival</Text></th><td><p><Text>100% of the total confirmed booking cost is charged.</Text></p></td></tr>
            <tr><th scope="row"><Text>Last-minute booking</Text><small><Text>Confirmed within 30 days of arrival</Text></small></th><td><p><Text>100% cancellation charge upon confirmation, regardless of reason, according to the source document.</Text></p></td></tr>
            <tr><th scope="row"><Text>Park permits</Text></th><td><p><Text>Non-refundable once issued. The source document describes rescheduling to new dates subject to a 20% RDB fee.</Text></p></td></tr>
          </tbody></table></div>
        </section>

        <aside className={styles.nextStep}>
          <div><span className={styles.number}>YOUR OWN BOOKING</span><h2><Text>Every detail,</Text><br /><em><Text>in writing.</Text></em></h2></div>
          <div><p><Text>Submitting an enquiry is not a confirmed reservation and does not take payment. Before paying, please confirm your itinerary, permit and accommodation availability, total cost, payment dates and the cancellation terms applicable to your written quotation.</Text></p><div className={styles.actions}><Link className="button" href="/plan"><Text>Discuss your journey</Text><ArrowUpRight size={18} /></Link><Link className="text-link" href="/contact"><Text>Ask about your terms</Text><ArrowUpRight size={17} /></Link></div></div>
        </aside>
        <div className={styles.bookingSteps}><BookingSteps /></div>
        <div className={styles.bottomLinks}><Link href="/booking-guide"><Text>How booking works</Text></Link><Link href="/privacy"><Text>Your details & privacy</Text></Link><Link href="/pricing"><Text>Budgets & park fees</Text></Link></div>
      </div>
    </>
  );
}
