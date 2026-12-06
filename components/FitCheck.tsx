import React, { useId, useMemo, useState } from 'react';
import { ArrowUpRight, Check, HelpCircle, ScanSearch, X } from 'lucide-react';
import { PROFILE_DATA } from '../constants';

type Evidence = {
  label: string;
  terms: RegExp;
  proof: string;
  href: string;
};

// Every proof line comes from public/assets/Duc-Resume.md. Do not add skills that the resume does not show.
const EVIDENCE: Evidence[] = [
  { label: 'Kotlin', terms: /\bkotlin\b/i, proof: 'Builds Walmart marketplace features in Kotlin every day.', href: '#experience' },
  { label: 'Java', terms: /\bjava\b(?!script)/i, proof: 'Uses Java at Walmart and wrote Spring MVC and Quarkus services at BMW.', href: '#experience' },
  { label: 'Android', terms: /\bandroid\b|\bmobile\b/i, proof: 'Android developer at Walmart Global Tech since December 2023.', href: '#experience' },
  { label: 'GraphQL', terms: /\bgraph\s?ql\b|\bapollo\b/i, proof: 'Ships marketplace features on GraphQL and Apollo.', href: '#experience' },
  { label: 'MVVM and architecture', terms: /\bmvvm\b|\bclean architecture\b|\barchitecture\b|\bdesign patterns?\b/i, proof: 'Builds modular features with MVVM and clean architecture.', href: '#experience' },
  { label: 'Modular Gradle builds', terms: /\bgradle\b|\bmodulari[sz]ation\b|\bmulti-?module\b/i, proof: 'Works in a multi-module Gradle codebase built for reusable features.', href: '#experience' },
  { label: 'Coroutines', terms: /\bcoroutines?\b|\bkotlin flow\b|\bconcurrency\b|\basync/i, proof: 'Lists Kotlin Coroutines in daily Android work.', href: '#skills' },
  { label: 'Server-driven UI', terms: /\bserver[- ]driven\b|\bsdui\b|\bplugin\b|\bdesign system\b|\breusable (ui )?components?\b/i, proof: 'Builds reusable components for a plugin-based, registry-driven server-driven UI.', href: '#experience' },
  { label: 'Performance and stability', terms: /\bperformance\b|\bmemory\b|\bcrash(es)?\b|\bstability\b|\bprofil(er|ing)\b|\bleakcanary\b|\breliab/i, proof: 'Fixes memory leaks and lifecycle issues with Android Profiler and LeakCanary. Chunk-loads large bottom sheets to stop crashes.', href: '#experience' },
  { label: 'Automated testing', terms: /\btest(s|ing)?\b|\bjunit\b|\bautomation\b|\bsauce ?labs\b|\bqa\b|\btdd\b/i, proof: 'Built the team\'s YAML UI test foundation: about 50 tests run each day with Slack and email reports.', href: '#experience' },
  { label: 'CI/CD', terms: /\bci\b|\bcd\b|\bci\/cd\b|\bjenkins\b|\bcontinuous (integration|delivery)\b|\bpipelines?\b/i, proof: 'Cut about 45 minutes from each UI automation CI job by sharding and trimming tests.', href: '#experience' },
  { label: 'Release ownership', terms: /\breleases?\b|\bship(ping)?\b|\bproduction\b|\bon-?call\b/i, proof: 'Signed off on weekly Android releases as acting tech lead.', href: '#experience' },
  { label: 'Code review', terms: /\bcode reviews?\b|\breview(ing)? (code|pull requests)\b|\bpull requests?\b|\bprs?\b/i, proof: 'Main reviewer for the Android team: about 5–6 pull requests each week.', href: '#experience' },
  { label: 'Technical leadership', terms: /\blead(er|ership|ing)?\b|\bmentor(ing|ship)?\b|\bsenior\b|\bstaff\b|\bownership\b/i, proof: 'Acting Android tech lead from July to November 2026. Mentored about three engineers.', href: '#experience' },
  { label: 'Planning and estimation', terms: /\bagile\b|\bscrum\b|\bstory points?\b|\bestimat(e|ion)\b|\bsprints?\b|\bplanning\b/i, proof: 'Distributed work across two Android developers and estimated story points.', href: '#experience' },
  { label: 'Product and UX partnership', terms: /\bux\b|\bui\/ux\b|\bdesigners?\b|\bproduct (managers?|partners?)\b|\bcross-?functional\b|\bcollaborat/i, proof: 'Partners with product and UX designers to redesign app screens around user needs.', href: '#experience' },
  { label: 'E-commerce and marketplace', terms: /\be-?commerce\b|\bmarketplace\b|\bretail\b|\bcheckout\b|\bcart\b|\bconsumer\b/i, proof: 'Built LocalFinds seller discovery, fulfillment selection, and cart savings at Walmart.', href: '#experience' },
  { label: 'XML layouts', terms: /\bxml\b|\bandroid views\b/i, proof: 'Builds Android screens with XML layouts.', href: '#skills' },
  { label: 'AWS', terms: /\baws\b|\blambda\b|\bs3\b|\bcloud\b|\bserverless\b/i, proof: 'Migrated AWS Lambda services from Spring MVC to Quarkus and cut cold starts by 50%.', href: '#experience' },
  { label: 'Backend services', terms: /\bbackend\b|\bback-end\b|\bspring\b|\bquarkus\b|\bapis?\b|\brest(ful)?\b|\bmicroservices?\b|\bnode(\.js)?\b/i, proof: 'Built backend services and an API-polling monitor with Spring MVC at BMW.', href: '#experience' },
  { label: 'SQL and data', terms: /\bsql\b|\boracle\b|\bdatabases?\b|\bmysql\b|\bmongo(db)?\b|\bfirebase\b|\bdb2\b|\bsalesforce\b/i, proof: 'Migrated a mainframe DB2 database to Oracle SQL and Salesforce, saving $50,000 a year in API costs.', href: '#experience' },
  { label: 'Automation and RPA', terms: /\brpa\b|\buipath\b|\bworkflow automation\b/i, proof: 'Optimized a UiPath bot that saves $500,000 a year in labor costs.', href: '#experience' },
  { label: 'Python', terms: /\bpython\b|\bflask\b/i, proof: 'Built EasyChef and a movie recommender with Python and Flask.', href: '#projects' },
  { label: 'Machine learning', terms: /\bmachine learning\b|\bml\b|\bai\b|\btensorflow\b|\bhugging ?face\b|\bllms?\b|\bgemini\b/i, proof: 'Built an AI recipe generator with TensorFlow and Hugging Face and a statement converter with Gemini.', href: '#projects' },
  { label: 'Big data', terms: /\bspark\b|\bpyspark\b|\bhadoop\b|\bbig data\b/i, proof: 'Processed large media metadata sets with PySpark and Hadoop.', href: '#projects' },
  { label: 'Web front end', terms: /\breact\b|\bangular\b|\btypescript\b|\bjavascript\b|\bfront-?end\b|\bhtml\b|\bcss\b/i, proof: 'Built an Angular monitor at BMW and a React and TypeScript tool for bank statements.', href: '#tools' },
  { label: 'Git and Linux', terms: /\bgit(hub|lab)?\b|\blinux\b|\bversion control\b/i, proof: 'Uses Git, GitHub, and Linux daily.', href: '#skills' },
];

// Common job-post terms that the resume does not show. Shown as open questions, not as matches.
const UNLISTED: { label: string; terms: RegExp }[] = [
  { label: 'Jetpack Compose', terms: /\bcompose\b/i },
  { label: 'iOS / Swift', terms: /\bios\b|\bswift(ui)?\b|\bobjective-?c\b/i },
  { label: 'Flutter / React Native', terms: /\bflutter\b|\bdart\b|\breact native\b/i },
  { label: 'Kotlin Multiplatform', terms: /\bkmp\b|\bmultiplatform\b/i },
  { label: 'Dagger / Hilt', terms: /\bdagger\b|\bhilt\b|\bkoin\b|\bdependency injection\b/i },
  { label: 'RxJava', terms: /\brx ?java\b|\brxkotlin\b/i },
  { label: 'Room / Retrofit', terms: /\broom\b|\bretrofit\b|\bokhttp\b/i },
  { label: 'Docker / Kubernetes', terms: /\bdocker\b|\bkubernetes\b|\bk8s\b/i },
  { label: 'GCP / Azure', terms: /\bgcp\b|\bgoogle cloud\b|\bazure\b/i },
  { label: 'Go / Rust', terms: /\bgolang\b|\brust\b/i },
  { label: 'Kafka', terms: /\bkafka\b/i },
  { label: 'Terraform', terms: /\bterraform\b|\binfrastructure as code\b/i },
];

const PRESETS = [
  {
    name: 'Android engineer',
    text: 'Senior Android Engineer. Kotlin, Java, MVVM, Coroutines, Jetpack Compose. Experience with GraphQL APIs, modular Gradle builds, performance and memory profiling, automated testing, and CI/CD. Partner with product and UX designers on an e-commerce app.',
  },
  {
    name: 'Mobile tech lead',
    text: 'Android Tech Lead. Own releases, lead code reviews, mentor engineers, estimate and plan sprints in an Agile team. Strong Kotlin and Android architecture, test automation, CI pipelines, and app stability. Dagger/Hilt a plus.',
  },
  {
    name: 'Backend Java',
    text: 'Software Engineer, Backend. Java, Spring, REST APIs, microservices on AWS Lambda and S3, SQL databases, CI/CD with Jenkins, Docker and Kubernetes. Python is a plus.',
  },
];

const FitCheck: React.FC = () => {
  const [text, setText] = useState('');
  const inputId = useId();
  const resultsId = useId();
  const email = PROFILE_DATA.contact.email;

  const { matched, unlisted } = useMemo(() => {
    const value = text.trim();
    if (value.length < 3) return { matched: [] as Evidence[], unlisted: [] as string[] };
    return {
      matched: EVIDENCE.filter((item) => item.terms.test(value)),
      unlisted: UNLISTED.filter((item) => item.terms.test(value)).map((item) => item.label),
    };
  }, [text]);

  const total = matched.length + unlisted.length;
  const hasResult = total > 0;
  const share = hasResult ? Math.round((matched.length / total) * 100) : 0;

  const mailto = useMemo(() => {
    const subject = 'Role fit: Android / software engineering opportunity';
    const lines = [
      'Hi Duc,',
      '',
      `I ran the fit check on your portfolio. ${matched.length} of ${total} requirements in our role match your work:`,
      ...matched.map((item) => `- ${item.label}`),
      ...(unlisted.length ? ['', `We also want to talk about: ${unlisted.join(', ')}.`] : []),
      '',
      'Are you open to a short call this week?',
    ];
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  }, [email, matched, total, unlisted]);

  return (
    <section id="fit" aria-labelledby="fit-title" className="scroll-mt-20 border-y border-white/10 bg-secondary">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:py-20 lg:grid-cols-[.95fr_1.05fr] lg:gap-14 lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
            <ScanSearch size={16} aria-hidden="true" />
            Role fit check
          </p>
          <h2 id="fit-title" className="mt-4 max-w-md text-balance font-display text-4xl font-semibold leading-[1.02] tracking-[-.035em] text-white md:text-5xl">
            Hiring? Paste the job post. See the proof.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            The check runs in your browser and sends nothing. Each match links to the work that backs it. Items not on my resume show as open questions.
          </p>

          <label htmlFor={inputId} className="mt-8 block text-sm font-semibold text-white">
            Job description or required skills
          </label>
          <textarea
            id={inputId}
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={7}
            placeholder="Example: Android engineer with Kotlin, GraphQL, MVVM, and CI/CD experience…"
            aria-describedby={resultsId}
            className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-primary px-4 py-3 text-base leading-relaxed text-white placeholder:text-muted/60 focus:border-accent focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted">Try a sample:</span>
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => setText(preset.text)}
                className="min-h-9 rounded-full border border-white/15 px-3.5 text-sm font-medium text-white transition-colors hover:border-accent hover:text-accent"
              >
                {preset.name}
              </button>
            ))}
            {text && (
              <button type="button" onClick={() => setText('')} className="inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-sm text-muted transition-colors hover:text-white">
                <X size={14} aria-hidden="true" /> Clear
              </button>
            )}
          </div>
        </div>

        <div id={resultsId} aria-live="polite" className="flex min-h-[26rem] flex-col rounded-2xl border border-white/10 bg-primary p-5 sm:p-7">
          {!hasResult ? (
            <div className="flex flex-1 flex-col justify-center">
              <p className="font-display text-2xl font-semibold tracking-[-.02em] text-white">Results show here as you type.</p>
              <p className="mt-3 max-w-sm text-muted">The check looks for {EVIDENCE.length} skill areas from my Walmart and BMW work, plus common tools that I have not listed.</p>
              <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted/80 sm:grid-cols-3" aria-label="Sample skill areas">
                {EVIDENCE.slice(0, 9).map((item) => (
                  <li key={item.label} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-accent/60" aria-hidden="true" />{item.label}</li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-display text-5xl font-semibold leading-none tracking-[-.05em] text-accent">
                    {matched.length}<span className="text-2xl text-muted"> / {total}</span>
                  </p>
                  <p className="mt-2 text-sm text-muted">requirements backed by shipped work</p>
                </div>
                <div className="h-2 w-32 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`${share}% of detected requirements matched`}>
                  <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${share}%` }} />
                </div>
              </div>

              <ul className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1 lg:max-h-[22rem]">
                {matched.map((item) => (
                  <li key={item.label} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>
                    <p className="text-sm leading-snug">
                      <a href={item.href} className="font-semibold text-white underline decoration-white/25 underline-offset-4 hover:text-accent hover:decoration-accent">{item.label}</a>
                      <span className="text-muted"> — {item.proof}</span>
                    </p>
                  </li>
                ))}
                {unlisted.map((label) => (
                  <li key={label} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/25 text-muted"><HelpCircle size={13} aria-hidden="true" /></span>
                    <p className="text-sm leading-snug"><span className="font-semibold text-white">{label}</span><span className="text-muted"> — not on my resume. Ask me about it.</span></p>
                  </li>
                ))}
              </ul>

              <a
                href={mailto}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-primary transition-colors hover:bg-white"
              >
                Send this match to Duc
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <p className="mt-2 text-center text-xs text-muted">Opens your email app with the matched skills filled in.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default FitCheck;
