# Sunset Score · The sunset you’d have missed

You might check the sunset forecast before a Saturday hike. But on an ordinary Wednesday six weeks later, you probably won’t think to ask.

That’s the day we built **Sunset Score** for.

Pick your city and turn on notifications. You don’t have to check the app again. We’ll tell you when we expect a **Great** or **Stunning** sunrise or sunset.

| Sky | 1 | 2 | 3 |
| --- | --- | --- | --- |
| **Absent** · No notification | ![Fog hides the sunrise above a forest in Austria.](photos/absent-1.jpg) | ![Mist hides the sky and the far shore of a lake.](photos/absent-2.jpg) | ![A wall of low mist covers the hills at sunrise.](photos/absent-3.jpg) |
| **Good** · No notification | ![The sun just above the horizon under a clear blue sky.](photos/good-1.jpg) | ![A clear evening sky behind the buildings in central Sydney.](photos/good-2.jpg) | ![The sun touches the horizon beyond an open country road.](photos/good-3.jpg) |
| **Great** · Notification | ![Pink light over pine trees and a frozen lake.](photos/great-1.jpg?v=491e954c8301) | ![Gold and orange reflected on wet sand.](photos/great-2.jpg?v=adff7afdef1d) | ![Pink streaks of light above the Los Angeles skyline.](photos/great-3.jpg?v=0923f384f04a) |
| **Stunning** · Notification | ![Rivers of red and gold light above a dark ridge.](photos/stunning-1.jpg?v=2d65d0d19d87) | ![Bands of pink and red across the evening sky over the sea.](photos/stunning-2.jpg?v=5344f10e9795) | ![A burst of orange light fills the sky between buildings.](photos/stunning-3.jpg?v=33ca3e8f8ad5) |

We found that about **4.5%** of sunrises and sunsets are Great or better, and only about **0.3%** are Stunning. (These numbers vary by place and season.)

## How often would your phone buzz?

Choose a city to see when we would have notified you from September through November 2026.

Each mark is one day. The dates show when you’d hear from us. For sunrise, that’s the night before. For sunset, it’s that afternoon.

### London · 10 notifications for 10 of 91 days · 81 quiet days

| 2026 | For sunrise | For sunset | Notifications |
| --- | --- | --- | ---: |
| September | 5, 9, 23 | 24, 26, 28 | 6 |
| October | 11, 23 | 4, 7 | 4 |
| November | None | None | 0 |

### New York · 18 notifications for 16 of 91 days · 75 quiet days

| 2026 | For sunrise | For sunset | Notifications |
| --- | --- | --- | ---: |
| September | 8, 15, 22 | 3, 8, 25 | 6 |
| October | 1, 3, 9, 23, 31 | 9 | 6 |
| November | 4, 8, 9, 11, 20 | 29 | 6 |

### Los Angeles · 26 notifications for 22 of 91 days · 69 quiet days

| 2026 | For sunrise | For sunset | Notifications |
| --- | --- | --- | ---: |
| September | 6, 7, 8, 9, 25, 26 | 7, 8, 26, 27 | 10 |
| October | 9, 16, 20, 30 | 17 | 5 |
| November | 2, 7, 8, 23, 24, 27, 28 | 21, 22, 26, 28 | 11 |

### Berlin · 5 notifications for 5 of 91 days · 86 quiet days

| 2026 | For sunrise | For sunset | Notifications |
| --- | --- | --- | ---: |
| September | 7, 29 | 11 | 3 |
| October | 1 | None | 1 |
| November | 28 | None | 1 |

### Bucharest · 2 notifications for 2 of 91 days · 89 quiet days

| 2026 | For sunrise | For sunset | Notifications |
| --- | --- | --- | ---: |
| September | 24 | 21 | 2 |
| October | None | None | 0 |
| November | None | None | 0 |

### Sydney · 9 notifications for 9 of 91 days · 82 quiet days

| 2026 | For sunrise | For sunset | Notifications |
| --- | --- | --- | ---: |
| September | 4 | None | 1 |
| October | 1, 30 | 12 | 3 |
| November | 10, 18, 19, 22, 26 | None | 5 |

We’re happy to go a whole month without sending a notification. In London, we’d have stayed quiet all November.

When we do send one, we want you to trust it enough to change your plans.

## Why precision comes first

If a sunrise notification makes you set your alarm for 5 a.m., we’d better be right. Cry wolf too often and you’ll stop trusting us.

We built our latest forecasting model using thousands of real sunrises and sunsets. We set aside 3,000 more to test it. We gave the model the weather forecasts and compared its predictions with photos of those skies.

How often was the sky worth the notification? That’s **precision**.

On the same set of forecasts, precision rose from **17.4%** in V1 to **87.7%** in V1572.

| Version | Month | Notifications per 3,000 skies | Worth sending | Precision | False | Unclear |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| V1 | October 2023 | 688 | 120 | 17.4% | 547 | 21 |
| V29 | February 2026 | 403 | 71 | 17.6% | 318 | 14 |
| V39 | February 2026 | 430 | 75 | 17.4% | 341 | 14 |
| V72 | March 2026 | 410 | 59 | 14.4% | 338 | 13 |
| V96 | March 2026 | 413 | 62 | 15.0% | 338 | 13 |
| V127 | March 2026 | 961 | 92 | 9.6% | 847 | 22 |
| V203 | April 2026 | 920 | 96 | 10.4% | 803 | 21 |
| V237 | April 2026 | 474 | 60 | 12.7% | 403 | 11 |
| V249 | April 2026 | 154 | 49 | 31.8% | 99 | 6 |
| V277 | April 2026 | 559 | 101 | 18.1% | 445 | 13 |
| V299 | April 2026 | 589 | 99 | 16.8% | 477 | 13 |
| V307 | April 2026 | 249 | 50 | 20.1% | 193 | 6 |
| V326 | April 2026 | 244 | 51 | 20.9% | 187 | 6 |
| V340 | May 2026 | 250 | 51 | 20.4% | 193 | 6 |
| V361 | May 2026 | 423 | 100 | 23.6% | 310 | 13 |
| V436 | May 2026 | 470 | 106 | 22.6% | 350 | 14 |
| V892 | November 2026 | 346 | 114 | 32.9% | 220 | 12 |
| V901 | November 2026 | 438 | 131 | 29.9% | 288 | 19 |
| V916 | December 2026 | 84 | 49 | 58.3% | 31 | 4 |
| V959 | December 2026 | 61 | 41 | 67.2% | 16 | 4 |
| V1206 | December 2026 | 63 | 48 | 76.2% | 13 | 2 |
| V1572 | December 2026 | 57 | 50 | 87.7% | 6 | 1 |

**Project milestones** · Oct 2023 · Oct 2024 · Jan 2025 · Feb 2025 · Jan 2026 · May 2026 · Dec 2026

## What we’ve studied

We’ve been building our own forecasting model since **2023**. We’ve studied many thousands of real sunrises and sunsets on every inhabited continent.

**Weather services**

We tested the same model with different weather services. Which one led to the fewest false notifications?

**Timing**

We compared forecasts made hours apart. We also tracked how the weather moved. Would a change arrive before sunset or just after?

**Seasons**

We looked for links between weather and sky color. Did the patterns we found in summer hold up in winter?

**Further reading**

Papers on [predicting sunset colors in Shenzhen](https://doi.org/10.1175/JAMC-D-25-0206.1), [how haze affects twilight](https://www.jstage.jst.go.jp/article/sola/9/0/9_2013-004/_article) and [twilight in Antarctica](https://pubmed.ncbi.nlm.nih.gov/22016241/). Blog posts on [a spectacular sunset in Seattle](https://cliffmass.blogspot.com/2014/07/was-best-sunset-in-years-result-of.html) and [how photographers plan for sunset](https://www.photopills.com/articles/sunset-photography-guide).

**Satellites**

We studied satellite images in visible light and infrared. What could we tell about a sunrise while it was still dark?

**Air quality**

We tested whether dust and tiny particles from air pollution help predict the colors you’ll see.

**Machine learning**

We tested how well different models could tell Good from Great in places they’d never seen.

## What’s a sunset worth?

Friends who use Sunset Score have told me about sunsets they’d have missed. By the time the colors appeared, they were already outside.

Suppose you see three of those in a year. At [$7.99 a year in the US](https://sunset-score.com/apps/sunset-score/#pricing), that’s **$2.66 for a truly stunning sunset** you’d have missed.

An AI assistant can check your city for free through our [API](https://sunset-score.com/api/#quickstart) or [MCP server](https://sunset-score.com/api/#mcp). For notifications, you need [the app](https://sunset-score.com/apps/sunset-score/) and a subscription.

[Sunset Score](https://sunset-score.com/apps/sunset-score/) · December 2026
