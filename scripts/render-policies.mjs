// Rebuild the policy HTML after editing its Markdown source. The public site
// serves the generated HTML directly and does not need Node or JavaScript.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { Marked } = await import(process.env.MARKED_MODULE || 'marked');
// Keep links in installed apps, published API docs and earlier policies working.
// Each old fragment points at the current section on the same topic.
const sunsetAliases = {
  'privacy-notice': 'privacy-policy summary-of-key-points table-of-contents',
  'app-privacy': 'infoCollect personal-information-you-disclose-to-us information-automatically-collected processInfo legalBases minorsInfo no-account-required',
  'diagnostics-and-retention': 'infoRetention infoSafety user-data',
  'providers-and-international-transfers': 'shareInfo transferInfo third-party-websites-and-content',
  'your-rights': 'privacyRights doNotTrack usRights regionRights contact reviewUpdateDelete',
  'terms-and-conditions': 'agreement-to-our-legal-terms table-of-contents-2',
  'forecasts-and-responsible-use': 'description-of-sunset-score-and-its-services our-services intellectual-property-rights our-intellectual-property your-use-of-our-services your-submissions you-are-responsible-for-what-you-post-or-upload user-representations prohibited-activities user-generated-contributions contribution-license guidelines-for-reviews services-management term-and-termination modifications-and-interruptions corrections disclaimer',
  'subscriptions': 'purchases-and-payment billing-and-renewal cancellation-and-refunds fee-changes',
  'refunds-and-consumer-rights': 'limitations-of-liability indemnification',
  'support-and-disputes': 'noticeUpdates governing-law dispute-resolution informal-negotiations binding-arbitration restrictions exceptions-to-informal-negotiations-and-arbitration electronic-communications-transactions-and-signatures california-users-and-residents miscellaneous contact-us',
};
const doubleAliases = {
  'privacy-policy': 'introduction table-of-contents',
  'recordings-and-permissions': 'information-we-collect information-we-do-not-collect camera-and-storage-access on-device-processing',
  'optional-crash-reports': 'crash-reports-and-diagnostics-via-sentry sentry-error-monitoring data-storage-and-security crash-data-storage-sentry security-measures data-retention',
  'purchases-and-support': 'contacting-us how-we-use-your-information third-party-services app-store-google-play international-data-transfers',
  'your-privacy-rights': 'european-economic-area-eea-united-kingdom-uk-and-switzerland united-states-state-privacy-laws contact-us-2',
  'terms-of-use': 'agreement-to-terms',
  'your-licence-and-content': 'license-to-use-the-app intellectual-property-rights our-intellectual-property your-content user-representations prohibited-activities childrens-privacy',
  'purchases-and-refunds': 'purchases-and-payments disclaimer-of-warranties limitation-of-liability indemnification',
  'help-and-disputes': 'governing-law-and-dispute-resolution governing-law dispute-resolution changes-to-terms termination severability entire-agreement contact-us changes-to-this-privacy-policy',
};

for (const [source, output, sunset] of [
  ['sunset-score/privacy-policy.md', 'sunset-score/index.html', true],
  ['terms-and-privacy.md', 'double-you/index.html', false],
]) {
  const aliases = sunset ? sunsetAliases : doubleAliases;
  const used = new Set();
  const marked = new Marked({ gfm: true, renderer: {
    heading(token) {
      const text = token.text.replace(/^\d+\.\s*/, '');
      const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
      const legacy = aliases[id]?.split(' ') || [];
      for (const fragment of [id, ...legacy]) {
        if (used.has(fragment)) throw new Error('Duplicate policy section ' + fragment);
        used.add(fragment);
      }
      const anchors = legacy.map(name => `<span aria-hidden="true" id="${name}"></span>`).join('');
      const depth = Math.min(6, token.depth + (sunset ? 1 : 0));
      return anchors + `<h${depth} id="${id}">${this.parser.parseInline(token.tokens)}</h${depth}>\n`;
    },
  }});
  const markdown = await readFile(resolve(root, source), 'utf8');
  const content = marked.parse(markdown);
  for (const id of Object.keys(aliases)) {
    if (!used.has(id)) throw new Error('Missing policy section ' + id);
  }
  const destination = resolve(root, output);
  const page = await readFile(destination, 'utf8');
  const pattern = /<!-- policy-content:start -->[\s\S]*?<!-- policy-content:end -->/;
  if (!pattern.test(page)) throw new Error(`Missing policy markers in ${output}`);
  await writeFile(destination, page.replace(pattern, `<!-- policy-content:start -->\n${content}<!-- policy-content:end -->`));
  console.log(`Rendered ${source} → ${output}`);
}
