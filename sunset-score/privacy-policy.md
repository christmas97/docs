# Privacy notice

Updated 28 December 2026. We’ve clarified location records, notifications, diagnostics and the choices you have on our websites. We’ve also simplified the terms and explained how to cancel or request a refund.

**[CHRISTMAS SERVICES SRL](https://globe.sunset-score.com/company.html)**, Romania, operates Sunset Score and is the controller of the personal data described here. [info@sunset-score.com](mailto:info@sunset-score.com)

[Mobile app](#app-privacy) · [Website](#website-privacy) · [Globe](https://globe.sunset-score.com/about.html#privacy) · [API and MCP](#developer-api-and-mcp-privacy) · [Your rights](#your-rights) · [Delete data](/sunset-score/delete-data/) · [Terms](#terms-and-conditions)

## App privacy

**You can search for a city without sharing your device location.** The app needs a forecast location and an internet connection to get a new score. You don’t need a Sunset Score account. The mobile app is for adults aged 18 and over.

**Places and forecasts.** We process the place you enter or select, its coordinates, time zone and forecast dates. If you grant location permission, the app can use your device location, which may be precise. Saved places and cached forecasts can remain on your device.

We process forecast requests to perform our contract. We use device location with your permission, which you can withdraw in device settings at any time. A search or location lookup can send text, coordinates and place identifiers to Google Maps services. [Google’s privacy policy](https://policies.google.com/privacy) applies to its handling of this information. Weather providers, including [Open-Meteo](https://open-meteo.com/en/terms) and [Apple WeatherKit](https://www.apple.com/legal/privacy/), can receive coordinates for the forecast and nearby sampling points, dates and weather parameters. With server-side requests, providers see our server’s IP address. Older versions that connect directly may expose your device’s IP address. Open-Meteo says its API logs can include coordinates and are deleted after 90 days.

**Notifications.** If you set an alert, we use the locations you follow, alert preferences, time zone, device and installation identifiers and a push token to calculate and deliver it. Google Firebase Cloud Messaging and Apple Push Notification service handle delivery and may receive the alert content. You can remove alerts in the app and turn off delivery in device settings. Turning off delivery alone can leave settings on the server.

**Purchases.** Apple or Google handles payment. We process installation and authentication identifiers, purchase references or tokens, plan and subscription status to verify access, restore purchases and prevent fraud. We don’t receive your payment card details from the store. We rely on our contract for your subscription and requested alerts, our legitimate interest in preventing abuse and our legal obligations for accounting records.

## Diagnostics and retention

- **Forecast history.** To investigate errors and check performance, we keep a rolling 30-day request history. It can include a pseudonymous installation identifier, request time, dates, time zone, place name or ID, a sharing label if supplied, coordinates rounded to 0.1°, results and errors. The location may still identify a place. This history excludes raw IP addresses.
- **Alert history.** A daily cleanup normally removes old alert checks and delivery records, including any copies of push tokens in them, once the event and the related checks or delivery attempts are more than 90 days old.
- **Devices and alerts.** We keep your saved alerts and device settings so alerts can keep working even if you rarely open the app. We clear a disabled device’s push token after seven days if Firebase confirmed it was unregistered and we can verify that the same token failed and isn’t shared with another registration. We keep uncertain records to avoid interrupting delivery. We also clear unused installation IDs after 90 days of inactivity once no related service records remain.
- **Purchases.** We keep purchase records as needed to maintain access, restore purchases, prevent fraud, resolve disputes and meet legal obligations. Uninstalling the app doesn’t tell us which records to remove. You can [request deletion](/sunset-score/delete-data/) without an account.
- **Errors.** We use [Sentry](https://sentry.io/privacy/) for crash and error reports in supported releases. Reports may contain technical context such as device type, app version, a stack trace and recent app actions. We filter common sensitive values, but error details can still include location or request information. Connecting to a service exposes an IP address to it. Our Sentry projects use EU storage and are set to strip IP addresses from new reports. On our current plan, Sentry keeps [individual error events for 30 days](https://www.sentry.help/en/articles/13964940-how-long-are-my-organization-s-audit-logs-stored).
- **Server logs.** Errors can include coordinates, weather request URLs and notification or device details. The system journal rotates based on space, with no fixed time limit. Forwarded logs rotate weekly with four archives and the current file. These records may outlast request history.

We use request history, diagnostics and server logs for our legitimate interests in keeping the service reliable, diagnosing faults and protecting access. We restrict access to operational records. For help requests, we use your email and what you send to answer you, perform our contract or address a complaint. We keep correspondence as needed to resolve the matter and any related legal claims. Please leave out passwords and payment details.

## Website privacy

The pages on **sunset-score.com**, including our research, support and Double You pages, use [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). GitHub receives the IP address, requested file and browser headers and logs IP addresses for security under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). We rely on our legitimate interest in serving and securing the website. We don’t run visitor analytics on these pages.

**YouTube is optional.** The homepage preview is hosted here. Choosing to play the video allows Google to load its player, receive your IP address, browser details and the site origin, and potentially use cookies or local storage. [Google’s privacy policy](https://policies.google.com/privacy) explains its uses, retention and controls. You can skip the video. We rely on your consent to load this player. Choose **Close video** to unload the player and withdraw permission for this embed. Reopening it takes another choice. Closing it cannot undo earlier processing. You can clear stored data in your browser.

**Sunset Score Globe** has [separate privacy settings and a cookie notice](https://globe.sunset-score.com/about.html#privacy). Map usage statistics and store campaign reporting are separate opt-ins. Use **Privacy settings** on the map to change either choice. [Double You’s app policy](../double-you/) covers the camera app.

## Developer API and MCP privacy

These details cover `api.sunset-score.com/v1/api/forecast`, `/mcp` and `/mcp/chatgpt`. No account or payment details are required.

**Location.** We use submitted coordinates and days to determine the time zone and calculate forecasts. In ChatGPT you can supply coordinates or name a public destination for the assistant to resolve. For a nearby forecast the client decides whether to share approximate location. We read latitude and longitude and ignore other location metadata. Without usable client location you can still choose a destination. Neither ChatGPT tool echoes coordinates. We don’t request a home address or precise device GPS. Your AI provider handles prompts and tool results under its own policy.

**Usage limits and history.** We use the connection IP address to limit requests and prevent misuse. Counters and history use a salted network identifier that changes each UTC day. These records are pseudonymous. History includes request time, REST or MCP, coordinates rounded to 0.1°, days, time zone, status, duration and score or error summaries. It excludes raw IP addresses, credentials, headers and full request bodies. Access is restricted to the operator.

History covers today and yesterday in UTC. Cleanup runs on writes and at UTC midnight, catching up after downtime. Older counter entries are removed on the next admitted request and may last longer during inactivity. Routine proxy access logging is off. The separate [server log rules](#diagnostics-and-retention) and weather providers above apply. We don’t send the caller’s IP address or network identifier to weather providers.

We rely on our legitimate interests in fulfilling requests, troubleshooting and preventing abuse. We don’t use request records for advertising or profiling. The plugin is for users aged 13 and over, subject to the host’s minimum age and any required parent or guardian permission. The [rights below](#your-rights) apply to plugin users too.

## Providers and international transfers

Hetzner hosts our application servers in Germany. Providers such as Apple, Google, GitHub, Sentry and email services may process data outside the EEA, including in the US. Transfer safeguards depend on the recipient and destination. They can include [EU adequacy decisions](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en), including for Switzerland where Open-Meteo is based, or European Commission standard contractual clauses. Contact us for details or a copy of applicable safeguards. [Firebase privacy information](https://firebase.google.com/support/privacy) covers push delivery.

## Your rights

[Request deletion of Sunset Score data](/sunset-score/delete-data/). You can do this by email without an account or access to the app.

**You can object to processing based on legitimate interests for reasons relating to your situation.** You can withdraw consent at any time without affecting earlier lawful processing.

Depending on applicable law, you may ask for access, correction, deletion, restriction or a portable copy of your data. Email [info@sunset-score.com](mailto:info@sunset-score.com) with the service and approximate date involved. We may need limited information to verify your request or find the record. We generally respond within one month under the GDPR and will explain any extension or refusal. We process rights requests to meet our legal obligations. Where available, you or an authorised agent may submit a request or appeal a decision by email. Exercising rights won’t lead to discrimination.

We don’t sell personal data, share it for cross-context behavioural advertising or use it for automated decisions with legal or similarly significant effects. You may complain to [Romania’s data protection authority](https://www.dataprotection.ro/) or your local supervisory authority.

# Terms and conditions

These terms cover the mobile app, this website and the developer services. The [Globe terms](https://globe.sunset-score.com/about.html#terms) apply to the map.

## Forecasts and responsible use

Scores estimate how impressive a sunrise or sunset might be. Predictions may be wrong, coverage may change, and notifications can arrive late or fail. **Use official weather warnings and local safety guidance** when planning travel or outdoor activities.

You may use the app for personal, non-commercial purposes under the applicable store licence, including [Apple’s standard licence](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) or the [Google Play terms](https://play.google.com/about/play-terms/) where applicable. When using Google Maps features such as place search, you agree to the [Google terms](https://policies.google.com/terms) and [additional Maps terms](https://www.google.com/help/terms_maps/).

For API and MCP integrations follow the [published access rules and limits](../api/). Don’t bypass safeguards, misuse someone’s credentials, disrupt service or redistribute protected content without permission. We may restrict abusive traffic to protect users. We and our licensors retain rights in the software and site materials. You keep your rights in material you send us.

## Subscriptions

The store shows your price, billing interval, trial terms if offered and renewal conditions before purchase. Recurring plans renew until cancelled. To stop renewal, cancel before the deadline shown by [Apple](https://support.apple.com/en-us/118428) or [Google Play](https://support.google.com/googleplay/answer/7018481). Deleting the app won’t cancel a subscription. Check the store for the date access ends and any price changes.

## Refunds and consumer rights

Request a refund through [Apple](https://reportaproblem.apple.com/) or [Google Play](https://support.google.com/googleplay/answer/2479637?hl=en) or contact us for help. Cancellation stops future renewal. Refunds depend on the purchase, store and applicable law.

EU consumers generally have 14 days from contracting to withdraw from distance purchases of services or digital content. You can notify the seller with a clear statement identifying the order. For digital content, the right may end when supply begins with your prior express consent, acknowledgment of the loss of that right and the required confirmation. For services started at your express request, a proportionate charge may apply. The right may end after full performance if the legal conditions are met.

If the product fails to meet legal requirements, you may be entitled to a fix, price reduction or termination and refund. See [EU consumer guidance](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm). These terms preserve mandatory consumer protections and any liability the law does not allow us to exclude.

## Support and disputes

Contact [info@sunset-score.com](mailto:info@sunset-score.com) or use the [registered office](https://globe.sunset-score.com/company.html). Romanian law applies subject to mandatory protections where you live. You may use the courts available to you by law. [Romania’s ANPC dispute resolution platform](https://reclamatiisal.anpc.ro/) and [California consumer assistance](https://www.dca.ca.gov/consumers/complaints/consumer.shtml) are available where applicable.

We’ll date revisions here and give any notice or choice the law requires for material changes. Updates don’t retroactively take away rights from earlier purchases.
