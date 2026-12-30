import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";

// Text adopted by Devin 2026-12-30. Change it in Notion first, then here, with a new date.
export const metadata: Metadata = {
  title: "Terms of Use — Landbridge",
  description: "The terms for using the Landbridge website, deal rooms and deal submission pages.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-bg-primary min-h-screen pt-32 pb-20">
        <Container>
          <div className="mx-auto max-w-3xl">
          <h1 className="font-heading text-4xl font-bold text-white">Terms of Use</h1>
          <p className="mt-4 text-sm text-white/50 font-body">Effective December 30, 2026</p>

          <div className="mt-10 space-y-8 text-white/70 font-body text-base leading-relaxed">
            <section className="space-y-3">
              <p>These Terms of Use (“Terms”) are an agreement between you and Landbridge Holdings LLC, a Wyoming limited liability company (“Landbridge,” “we,” “us”). They cover our website, our online deal rooms, our deal submission pages, and the Dealbox software that runs them (together, the “Services”). “You” means the person using the Services and any company that person acts for.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">1. Accepting these Terms</h2>
              <p>You accept these Terms when you click a button or tick a box that says you do. If you don&rsquo;t agree, please don&rsquo;t use the Services. If you act for a company, you confirm that you have authority to accept for it. You must be at least 18. If you are under 18, a parent, guardian or business partner who is at least 18 must accept these Terms and sign any agreement with us in their own name or for your company.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">2. If you have signed an agreement with us</h2>
              <p>If you have signed an agreement with Landbridge, such as an Investor Sourcing Services Agreement or a Wholesale Disposition Services Agreement (a “Signed Agreement”), it controls wherever it differs from these Terms. These Terms do not create, change or increase any fee.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">3. What Landbridge does</h2>
              <p><strong className="font-semibold text-white">3.1 Our role.</strong> Landbridge is a deal-sourcing firm. We identify investment properties and present them to investors, and we present wholesalers&rsquo; contracts to buyers. We are not a real estate brokerage, lender, appraiser, law firm, or tax or investment adviser, and using the Services does not make us your agent or fiduciary.</p>
              <p><strong className="font-semibold text-white">3.2 Offers and contracts.</strong> We do not negotiate or sign offers or purchase contracts for you. You decide whether to pursue a deal, and on what terms.</p>
              <p><strong className="font-semibold text-white">3.3 Who pays us.</strong> If we present a deal to an investor under an Investor Sourcing Services Agreement, the investor pays us as that agreement states. If we present a wholesaler&rsquo;s contract, the wholesaler pays us from the assignment fee, and the buyer pays Landbridge no fee. We never charge a homeowner a fee.</p>
              <p><strong className="font-semibold text-white">3.4 Wholesale deals.</strong> A wholesaler holds a contract to buy the property and does not own it. What is offered is the wholesaler&rsquo;s interest in that contract.</p>
              <p><strong className="font-semibold text-white">3.5 No promises.</strong> We do not promise that you will receive an offer, a buyer, a price or a closing.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">4. Deal information</h2>
              <p><strong className="font-semibold text-white">4.1 Where it comes from.</strong> Deal information comes from sellers, brokers, wholesalers, public records, data providers and automated tools, including artificial intelligence. We do not verify all of it. It may be incomplete, out of date or wrong.</p>
              <p><strong className="font-semibold text-white">4.2 Estimates.</strong> Values, repair costs, rents, returns, projections, match results and similar figures are estimates. They are not an appraisal, broker price opinion, valuation or recommendation.</p>
              <p><strong className="font-semibold text-white">4.3 Your own review.</strong> You are responsible for your own inspections, title review, financing, and legal and tax advice. You agree not to rely on deal information as a substitute for them.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">5. Confidential deals</h2>
              <p><strong className="font-semibold text-white">5.1</strong> Property addresses, contract terms, financial records and other deal information that isn&rsquo;t public are confidential. Use them only to evaluate or complete that deal. Share them only with partners, lenders and advisers who need them and will keep them confidential.</p>
              <p><strong className="font-semibold text-white">5.2</strong> Don&rsquo;t use deal information to go around Landbridge or, on a wholesale deal, the wholesaler who holds the contract. Don&rsquo;t contact the seller, occupants or property staff unless we or the wholesaler have agreed in writing.</p>
              <p><strong className="font-semibold text-white">5.3</strong> This Section doesn&rsquo;t cover information that is public, that you already had, or that you lawfully got elsewhere. It lasts two years after you last received the information, unless a Signed Agreement sets a different period.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">6. Information you give us</h2>
              <p><strong className="font-semibold text-white">6.1</strong> You confirm that what you submit is accurate, and that you have the right to share it, including contracts, photos and other people&rsquo;s contact details.</p>
              <p><strong className="font-semibold text-white">6.2</strong> You keep ownership of what you submit. You allow us to use, copy, organize and share it as needed to provide the Services, as described in our <a href="/privacy" className="text-accent-primary underline">Privacy Policy</a> and any Signed Agreement.</p>
              <p><strong className="font-semibold text-white">6.3</strong> Submitting a property does not require you to sell it. It does not require us to accept it.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">7. Your account</h2>
              <p>Keep your sign-in private, and tell us promptly if someone else has used it. We may treat actions taken through your account or your personal link as yours. We keep records of those actions, including what was shown and when.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">8. Calls and messages</h2>
              <p>If you agree to calls or texts, we may contact you about your deals and requests, including with automated texts. Message frequency varies, and message and data rates may apply. Reply STOP to end texts, or HELP for help. Agreeing to texts is not a condition of doing business with us.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">9. Things you may not do</h2>
              <p>You may not:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>use the Services unlawfully, or submit something false or misleading;</li>
                <li>copy or collect deal information in bulk, or use automated tools to do it;</li>
                <li>get around a security or access control, or interfere with the Services; or</li>
                <li>share your account or personal link with someone who isn&rsquo;t authorized to see it.</li>
              </ul>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">10. Forms and other companies&rsquo; services</h2>
              <p><strong className="font-semibold text-white">10.1 Forms.</strong> We may offer contract forms, such as an assignment contract, for you to use with someone else. Using one is your choice. We are not a party to that contract, and we are not giving legal advice by offering the form. We do not promise that a form is complete, enforceable, or right for your deal or state. You are responsible for the terms you fill in or approve, and you may use your own contract or have a lawyer review ours. To the extent the law permits, Landbridge is not responsible for losses arising from the wording or use of a form, or from the other party&rsquo;s failure to perform.</p>
              <p><strong className="font-semibold text-white">10.2 Other companies.</strong> The Services use or link to tools run by others, such as maps and electronic signatures. Their own terms may apply to them, and we are not responsible for them.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">11. No warranties</h2>
              <p>To the extent the law permits, the Services and deal information are provided “as is” and “as available,” without warranties of any kind, including accuracy, merchantability, fitness for a particular purpose and non-infringement.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">12. Limits on liability</h2>
              <p><strong className="font-semibold text-white">12.1</strong> To the extent the law permits, Landbridge is not liable for indirect, incidental, special, consequential or punitive damages, or for lost profits, arising from the Services.</p>
              <p><strong className="font-semibold text-white">12.2</strong> If you have a Signed Agreement, its liability limit applies to claims about a deal it covers. Otherwise, Landbridge&rsquo;s total liability arising from the Services is limited to $100.</p>
              <p><strong className="font-semibold text-white">12.3</strong> These limits do not apply to fraud, willful misconduct, or anything the law does not allow us to limit.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">13. Claims by others</h2>
              <p>If you use the Services for business, you will cover third-party claims against Landbridge, including reasonable legal costs, to the extent they result from your breach of these Terms or from information you submitted. This does not cover loss caused by our own fault.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">14. Law and disputes</h2>
              <p><strong className="font-semibold text-white">14.1</strong> Maryland law governs, without regard to its conflict-of-law rules, except where another law applies that cannot be waived.</p>
              <p><strong className="font-semibold text-white">14.2</strong> We will each first try to settle a dispute in good faith for 15 days after written notice.</p>
              <p><strong className="font-semibold text-white">14.3</strong> A dispute that isn&rsquo;t settled will be decided by confidential, binding arbitration under the Commercial Rules of the American Arbitration Association, before one arbitrator seated in Baltimore, Maryland. Hearings may be virtual. The arbitrator may award reasonable attorneys&rsquo; fees and costs to the winning party where the law permits.</p>
              <p><strong className="font-semibold text-white">14.4</strong> If you are an individual using the Services for personal or household purposes, such as selling your home, the Association&rsquo;s Consumer Rules apply instead, the hearing may be virtual or near your home, and either of us may use small claims court. You will not have to pay our legal fees unless the law requires it.</p>
              <p><strong className="font-semibold text-white">14.5</strong> Claims may be brought only individually, not as part of a class action. Either of us may ask a court for an urgent order to protect confidential information.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">15. Changes and ending access</h2>
              <p>We may update these Terms. The current version and its date will be on this page. If a change is important, we will tell you by email or in the Services and ask you to accept it again. A change does not apply to a dispute that arose before it. We may suspend or end access if you break these Terms or if we need to protect the Services. Sections 2 through 6 and 11 through 16 continue afterward.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">16. General</h2>
              <p>These Terms, our <a href="/privacy" className="text-accent-primary underline">Privacy Policy</a> and any Signed Agreement are the whole agreement about the Services. If part of these Terms can&rsquo;t be enforced, the rest still applies. You may not transfer your rights under them without our written consent.</p>
              <p><strong className="font-semibold text-white">Questions or notices:</strong> <a href="mailto:legal@uselandbridge.com" className="text-accent-primary underline">legal@uselandbridge.com</a></p>
            </section>
          </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
