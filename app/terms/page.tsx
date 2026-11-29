import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The agreement between you and CleanBreak, in plain language.",
};

export default function Terms() {
  return (
    <div className="container prose">
      <h1>Terms of Use</h1>
      <p className="updated">Effective 29 November 2026</p>

      <p>
        These terms are the agreement between you and CleanBreak, operated by
        Festus Obi, an individual developer based in Poland. By creating an
        account or using the app you accept them. They’re written in plain
        language on purpose — there is no second, scarier version.
      </p>

      <h2>What CleanBreak is — and isn&apos;t</h2>
      <p>
        CleanBreak is a companion for quitting smoking or vaping: a streak
        timer, health-recovery milestones, craving tools, a coach, and a
        community. It is <strong>not a medical device and not medical
        advice</strong>. The recovery timeline is informational, drawn from
        published research about what typically happens after quitting. For
        medical questions — nicotine replacement, medication, symptoms that
        worry you — talk to a doctor or pharmacist.
      </p>

      <h2>The coach is an AI</h2>
      <p>
        The in-app coach generates its replies with an AI model. It is built
        to be supportive and practical, but it can be wrong, and it is not a
        clinician or a crisis service. If you are in crisis, contact local
        emergency services or a crisis line — in Poland, 116 123; in the UK,
        Samaritans at 116 123; in the US, 988.
      </p>

      <h2>Your account</h2>
      <p>
        You need an account to use the app, you must be at least 13, and the
        account is yours alone. You’re responsible for what happens under it.
        You can delete it any time (<em>Profile → Settings → Delete
        Account</em>), which erases your server-side data as described in the{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>Premium</h2>
      <p>
        Some features — the coach without a daily limit, the full recovery
        timeline, running two quits at once — require{" "}
        <strong>CleanBreak Premium</strong>, sold through Apple as an
        auto-renewing subscription (monthly or annual, the annual plan with a
        free trial), a one-time lifetime purchase, or a 7-day pass. Prices are
        shown in the app before you buy.
      </p>
      <p>
        Billing is handled entirely by Apple. Subscriptions renew
        automatically unless cancelled at least 24 hours before the current
        period ends; you can cancel any time in your Apple Account settings
        (Settings → your name → Subscriptions). Refunds are requested from
        Apple at{" "}
        <a href="https://reportaproblem.apple.com" rel="noopener noreferrer">
          reportaproblem.apple.com
        </a>
        , per Apple’s policies. The free app keeps working if you never buy
        anything.
      </p>

      <h2>The community</h2>
      <p>
        The Quit Crew exists so people quitting can hold each other up. Post
        under your pseudonym, be kind, and don’t post anything illegal,
        harassing, hateful, or that promotes smoking or vaping. Don’t share
        other people’s personal information. We can remove content and
        suspend accounts that break these rules — moderation reports are
        reviewed by a human. What other members post is theirs, not ours, and
        peer support is lived experience, not professional guidance.
      </p>

      <h2>Fair use</h2>
      <p>
        Don’t try to break, probe, or overload the service, scrape other
        users’ content, resell access, or use the coach for anything other
        than personal support. The free coach allowance is per person, not
        per account created.
      </p>

      <h2>Ownership</h2>
      <p>
        The app, its artwork, and its content are ours or licensed to us.
        Your quit data and your posts remain yours; you give us the limited
        license needed to store them, sync them, and show your posts to other
        members, which ends when you delete them or your account.
      </p>

      <h2>The honest legal part</h2>
      <p>
        CleanBreak is provided “as is”. We work to keep it accurate and
        available, but we can’t promise it will be uninterrupted, error-free,
        or that any outcome — including quitting — will follow from using it.
        To the extent the law allows, our liability to you is limited to what
        you paid for the service in the twelve months before a claim. Nothing
        in these terms limits liability that cannot legally be limited, or
        your statutory rights as a consumer — including EU withdrawal rights,
        which for App Store purchases are exercised through Apple.
      </p>

      <h2>Ending things</h2>
      <p>
        You can stop using CleanBreak or delete your account whenever you
        like. We can suspend or close accounts that break these terms,
        and — with reasonable notice where practicable — discontinue the
        service; active paid periods are handled per Apple’s refund policies.
      </p>

      <h2>Changes, law &amp; contact</h2>
      <p>
        If these terms change materially, the effective date above changes
        with it and the app will say so. Polish law governs, without
        affecting mandatory consumer protections where you live. Questions:
        see <a href="/support">Support</a>.
      </p>
    </div>
  );
}
