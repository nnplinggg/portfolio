# Portfolio preview

Run `node scripts/preview.cjs` and open [the homepage](http://127.0.0.1:4173/portfolio/). The server binds to loopback. No production build is required.

The browser checks use installed Chrome. If needed, install the test dependency with `npm install --prefix .preview playwright-core`. In another terminal, run `NODE_PATH=.preview/node_modules node scripts/verify.cjs`. Screenshots go to `.preview/screenshots/` and remain local.

## Verified locally

Chrome passed at 390, 768 and 1280 pixels. Checks covered horizontal overflow, local links and anchors, home navigation, keyboard focus, opening both cases together, closing each, fresh hash loads, reduced motion, native disclosure without JavaScript, image loading and dimensions, text contrast and console errors. The four retained case and personal URLs returned HTTP 200. The home and archive use a local Nunito variable font under the license in fonts/.

The first screen names Linh and her data and product focus. The first experience summary describes her activity matching design. The Datathon notebook is directly linked on the homepage.

## Evidence and editorial decisions

- The original homepage supplied both roles, the Pika templates and the admissions results. The dinosaur invitation is illustrative. The robot icon is an illustration.
- Linh’s local résumé supports cash flow, expected loss and SHAP for Xplorators, plus her Datathon margin analysis. The report’s Figure 4 puts negative Streetwear margins above 20%. The forecasting models are credited to the team.
- The supplied [team repository](https://github.com/nganhuongg/business-data-analysis-and-prediction) supersedes the earlier experimental notebook. The chart sums each column of the [final daily submission](https://github.com/nganhuongg/business-data-analysis-and-prediction/blob/9713084690d55a021d62c12fe1b482c27e2374c1/result/submission.csv) by calendar month in millions of VND. It includes January 2023 through June 2024. July 2024 contains only July 1. All points are forecasts.
- The [Mochi repository](https://github.com/nnplinggg/borderless-mochi) supplies the packaging screen and fictional Dhaka to Beppu demo. The full-size screen opens from the image.
- The [previous Bossense board](https://www.figma.com/board/iS84hZDQvaoNVGrqDJ49J1/BPM-12--TEAM-3---NEW-PRODUCT?node-id=0-1) returned HTTP 403. The archive links to the existing local feature map.

## Remaining inputs

- Confirm the current résumé for shared navigation. The provisional [Resume Phuong Linh Nguyen (august).pdf](https://drive.google.com/file/d/1wdowQpkSkjEyhA5aJ0UiqxoJsRbc7VKS/view?usp=sharing) replaces [Linh Nguyen_Resume (March 26').pdf](https://drive.google.com/file/d/17WH657P9wHj_Cy8bElt9a9oK9d4sfFd_/view?usp=sharing).
- Minerva needs an approved one-sentence definition of an assessment reset for the opening of the expanded case.
- Pika needs a cleared robot photograph for the expanded case. Science& needs a cleared dashboard crop comparing event attendance and feedback without participant records or private links.
- Datathon needs confirmation of any model or notebook personally owned by Linh before assigning individual model credit.
