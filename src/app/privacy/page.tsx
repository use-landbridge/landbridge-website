import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";

// Text adopted by Devin 2026-12-30. Change it in Notion first, then here, with a new date.
export const metadata: Metadata = {
  title: "Privacy Policy — Landbridge",
  description: "What Landbridge collects, how we use it, who sees it and the choices you have.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-bg-primary min-h-screen pt-32 pb-20">
        <Container>
          <div className="mx-auto max-w-3xl">
          <h1 className="font-heading text-4xl font-bold text-white">Privacy Policy</h1>
          <p className="mt-4 text-sm text-white/50 font-body">Effective December 30, 2026</p>

          <div className="mt-10 space-y-8 text-white/70 font-body text-base leading-relaxed">
            <section className="space-y-3">
              <p>This policy explains what Landbridge Holdings LLC (“Landbridge,” “we,” “us”) collects, why, and who sees it. It covers our website, online deal rooms, deal submission pages, emails and messages, and the Dealbox software that runs them.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">1. What we collect</h2>
              <p><strong className="font-semibold text-white">What you give us</strong></p>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong className="font-semibold text-white">Contact details:</strong> your name, email, phone number, company, title, mailing address, and preferred way to be contacted.</li>
                <li><strong className="font-semibold text-white">Property and deal details:</strong> addresses, photos, prices, deadlines, repair and financing information.</li>
                <li><strong className="font-semibold text-white">Documents:</strong> purchase contracts, rent rolls, financial statements and similar files. These may include information about other people, such as a seller or tenant.</li>
                <li><strong className="font-semibold text-white">Investor details:</strong> your buying criteria, your interest in deals, your offers, and proof of funds if you provide it.</li>
                <li><strong className="font-semibold text-white">Agreements:</strong> your signature, initials, signing dates and the signed document.</li>
                <li><strong className="font-semibold text-white">Messages:</strong> emails, texts, calls and other conversations with us, including questions you ask on our pages.</li>
              </ul>
              <p><strong className="font-semibold text-white">What we collect when you use our services</strong></p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Your internet address, browser and device type, and the times you visit.</li>
                <li>What you do in a deal room or on a signing page, such as opening a deal, pressing a button or signing. We keep this as a record of what was shown and agreed.</li>
                <li>Error reports, if you send one or something goes wrong.</li>
              </ul>
              <p><strong className="font-semibold text-white">What we get from others</strong></p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Public posts and profiles on social media platforms, chat services, listing directories, community forums and similar places, where someone is offering a property or says what they want to buy.</li>
                <li>Property listings, brokers and their document sites, public records, and property and market data providers.</li>
                <li>People who refer you or name you in a deal, such as a wholesaler listing a buyer.</li>
              </ul>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">2. How we use it</h2>
              <p>We use this information to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>match properties with buyers, and present and close deals;</li>
                <li>review documents and estimate values, repairs and rents;</li>
                <li>prepare, sign and keep agreements;</li>
                <li>contact you about your deals, your requests, and opportunities that may fit you;</li>
                <li>confirm who you are and prevent fraud or misuse; and</li>
                <li>run, fix and improve our services, and meet legal duties.</li>
              </ul>
              <p><strong className="font-semibold text-white">Artificial intelligence.</strong> We use AI tools to read documents and messages, pull out details, research markets, analyze and underwrite deals, estimate values, repairs and rents, find matches, prepare deal rooms and draft responses. AI can make mistakes. Ask us if you want a person to look at something.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">3. Who sees it</h2>
              <p>We do not sell your personal information. We do not share it for other companies&rsquo; advertising. We share it only as follows:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong className="font-semibold text-white">People in a deal.</strong> Buyers see the property and the deal information needed to evaluate it. Sellers, brokers, wholesalers, lenders and closing agents see what they need to respond to or complete it.</li>
                <li><strong className="font-semibold text-white">Third-party service providers.</strong> These provide hosting, storage, sign-in, email and messaging, maps, electronic signatures, AI and similar services. They may use your information only to provide those services.</li>
                <li><strong className="font-semibold text-white">Legal reasons.</strong> We may share information when the law requires it, or to protect someone&rsquo;s rights or safety.</li>
                <li><strong className="font-semibold text-white">A business change.</strong> If Landbridge is sold or reorganized, information may pass to the new owner under this policy.</li>
                <li><strong className="font-semibold text-white">With your permission.</strong></li>
              </ul>
              <p>A signed agreement with us may limit this further. If so, the agreement controls.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">4. Texts and calls</h2>
              <p>We text you only if you agree. Reply STOP at any time to end texts, or HELP for help. Message and data rates may apply. <strong className="font-semibold text-white">We do not share your mobile number or your consent to receive texts with anyone for their own marketing.</strong></p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">5. Cookies</h2>
              <p>We use a cookie to keep you signed in, and we may save your progress on a form in your browser. We do not use advertising cookies. Services we embed, such as maps and electronic signatures, may use their own.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">6. How long we keep it</h2>
              <p>We keep information as long as we need it for the purposes above. Signed agreements and deal records are kept longer, because we may need them for taxes, payments or disputes.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">7. How we protect it</h2>
              <p>We use safeguards such as encrypted connections, private document storage and limited access. No system is completely secure. If a breach affects your information, we will notify you as the law requires.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">8. Your choices</h2>
              <p>Wherever you live, you may ask us to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>tell you what we have about you, and give you a copy;</li>
                <li>correct it;</li>
                <li>delete it; or</li>
                <li>stop contacting you.</li>
              </ul>
              <p>Email <a href="mailto:support@uselandbridge.com" className="text-accent-primary underline">support@uselandbridge.com</a>. We may need to confirm who you are. We will answer within 45 days. We may keep what we need for a signed agreement, an open deal or a legal duty, and we will tell you if that applies. If you disagree with our answer, reply and ask us to review it. We will not treat you differently for asking.</p>
              <p>You can stop marketing emails at any time by using the unsubscribe link, if there is one, or by replying to ask us to stop.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">9. Children</h2>
              <p>Our services are for adults. If you are under 18, a parent, guardian or business partner who is at least 18 must work with us instead. We do not knowingly collect information from anyone under 18, except where a name appears in a document or message someone sends us.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">10. Other countries</h2>
              <p>We are based in the United States, and information is stored and used here and wherever our service providers operate.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">11. Changes</h2>
              <p>We will post changes here with a new date. If a change is important, we will tell you by email or in our services.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-white">12. Contact</h2>
              <p>Landbridge Holdings LLC · <a href="mailto:support@uselandbridge.com" className="text-accent-primary underline">support@uselandbridge.com</a></p>
            </section>
          </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
