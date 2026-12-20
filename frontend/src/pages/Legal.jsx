export default function Legal({ type = "privacy" }) {
  const privacy = type === "privacy"

  return (
    <div className="legal-page mx-auto max-w-4xl space-y-8">
      <header className="border-b border-line/70 pb-6">
        <p className="eyebrow text-xs font-semibold tracking-[0.2em] text-cyan">
          BASIT AI HUB
        </p>

        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {privacy ? "Privacy Policy" : "Terms of Service"}
        </h1>

        <p className="muted mt-3 text-sm">Last updated: November 2026</p>
      </header>

      {privacy ? (
        <div className="space-y-7">
          <section className="card rounded-2xl border border-line/70 bg-panel/55 p-5 shadow-glass backdrop-blur-xl sm:p-7">
            <h2 className="font-display text-lg font-semibold text-white">
              Information we collect
            </h2>

            <p className="muted mt-3 text-sm leading-7">
              BASIT AI HUB stores account details, AI prompts and generated
              history, and usage records needed to operate the service.
            </p>
          </section>

          <section className="card rounded-2xl border border-line/70 bg-panel/55 p-5 shadow-glass backdrop-blur-xl sm:p-7">
            <h2 className="font-display text-lg font-semibold text-white">
              How information is used
            </h2>

            <p className="muted mt-3 text-sm leading-7">
              We use this information to provide accounts, generate requested
              content, enforce quotas, secure the service and improve
              reliability. AI prompts are sent to the configured Google Gemini
              service to generate responses.
            </p>
          </section>

          <section className="card rounded-2xl border border-line/70 bg-panel/55 p-5 shadow-glass backdrop-blur-xl sm:p-7">
            <h2 className="font-display text-lg font-semibold text-white">
              Your choices
            </h2>

            <p className="muted mt-3 text-sm leading-7">
              You can delete individual history items or request account
              deletion from the service. Avoid submitting passwords, financial
              details, or confidential information in prompts.
            </p>
          </section>
        </div>
      ) : (
        <div className="space-y-7">
          <section className="card rounded-2xl border border-line/70 bg-panel/55 p-5 shadow-glass backdrop-blur-xl sm:p-7">
            <h2 className="font-display text-lg font-semibold text-white">
              Use of the service
            </h2>

            <p className="muted mt-3 text-sm leading-7">
              You are responsible for the content you submit and how you use
              generated output. Do not use the service for unlawful activity or
              to infringe others' rights.
            </p>
          </section>

          <section className="card rounded-2xl border border-line/70 bg-panel/55 p-5 shadow-glass backdrop-blur-xl sm:p-7">
            <h2 className="font-display text-lg font-semibold text-white">
              AI output
            </h2>

            <p className="muted mt-3 text-sm leading-7">
              AI output may be inaccurate or incomplete. Review important
              content before relying on it. The service does not guarantee
              accuracy or availability.
            </p>
          </section>

          <section className="card rounded-2xl border border-line/70 bg-panel/55 p-5 shadow-glass backdrop-blur-xl sm:p-7">
            <h2 className="font-display text-lg font-semibold text-white">
              Accounts and plans
            </h2>

            <p className="muted mt-3 text-sm leading-7">
              Keep your account credentials secure. Usage limits may change.
              Paid plans are not available until a payment provider is
              integrated.
            </p>
          </section>
        </div>
      )}
    </div>
  )
}
