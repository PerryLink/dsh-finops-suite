<div align="center">

<picture>
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/dsh-finops-suite-tool-card-2026-12-13.png" width="100%" alt="dsh-finops-suite का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में सदस्य टूल dsh-travel-recon का travel_match खुला हुआ, उसके इनपुट आर्ग्युमेंट और आउटपुट के साथ">
</picture>

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): सूट की अपनी कोई टूल सतह नहीं है — Web UI में दिखने वाले टूल परिणाम सदस्य पैकेजों से आते हैं। यह सदस्य <code>dsh-travel-recon</code> के <code>travel_match</code> का वास्तविक रेंडर है, जो बंडल किए नमूने पर थ्री-वे मैच चलाने के बाद आया: इनपुट <code>{}</code>, आउटपुट <code>match=2 exceptions=2</code>। सत्र वास्तविक टूल आउटपुट से बना fixture है जिसे होस्ट ने पढ़कर रेंडर किया, कोई मॉकअप नहीं।</sub>

# dsh-finops-suite

**एक ही कमांड से वित्त-संचालन के चारों पैकेज इंस्टॉल करें और तुरंत जाँचें कि हर सदस्य का संस्करण रिज़ॉल्व होता है।**

DeepSeek Harness के लिए सिर्फ़ इंस्टॉल करने वाली सूट: ई-इनवॉइस (`dsh-einvoice`), बैंक रिकंसिलिएशन (`dsh-bankrec`), थ्री-वे मैच (`dsh-ap-three-way`) और ट्रैवल रिकंसिलिएशन (`dsh-travel-recon`) को एक ही सटीक संस्करण-सेट पर पिन करके साथ इंस्टॉल करती है। सूट की अपनी कोई टूल सतह नहीं है — यह कोई दस्तावेज़ नहीं पढ़ती, नेटवर्क कॉल नहीं करती, मॉडल नहीं बुलाती और इनपुट/आउटपुट लोकल रखती है।

अंतिम सत्यापन: DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-18).

[इंस्टॉल](#तीन-चरणों-में-शुरुआत) · [कॉन्फ़िगरेशन](#कॉन्फ़िगरेशन) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%3E%3D0.2.4--rc.3%20%3C0.4.0--0%20%7C%7C%20%3E%3D0.2.4--0%20%3C0.4.0--0-4B67B4?style=flat-square&labelColor=2B3245)](#संगतता)
[![npm](https://img.shields.io/npm/v/dsh-finops-suite?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-finops-suite)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-finops-suite/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-finops-suite/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0%20%3C25-339933?style=flat-square&labelColor=2B3245)](#संगतता)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-finops-suite?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-finops-suite/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-finops-suite?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-finops-suite)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-finops-suite?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-finops-suite?ref=badge)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)
[![Gitee](https://img.shields.io/badge/Gitee-aggregate-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugins)

```sh
dsh plugin --profile <profile> add dsh-finops-suite
```

</div>

<sub>सामुदायिक सूट, DeepSeek से असंबद्ध। कैनोनिकल रिपॉज़िटरी: <https://github.com/PerryLink/dsh-finops-suite> (Apache-2.0)।</sub>

## यह क्या है

`dsh-finops-suite` वित्त-संचालन के चारों पैकेज एक साथ इंस्टॉल करती है: ई-इनवॉइस (`dsh-einvoice`), बैंक रिकंसिलिएशन (`dsh-bankrec`), थ्री-वे मैच (`dsh-ap-three-way`) और ट्रैवल रिकंसिलिएशन (`dsh-travel-recon`)। `package.json#dependencies` चारों सदस्यों को सटीक संस्करणों पर पिन करता है, और `cordis.patch.yml` प्रोफ़ाइल में चार सदस्य पंक्तियाँ जोड़ता है। इंस्टॉल के बाद बंडल किया गया ऑफ़लाइन नमूना चलाएँ: टर्मिनल हर सदस्य, उसका पिन किया संस्करण और रिज़ॉल्व होने का स्रोत दिखाता है — 4/4 resolved का मतलब है कि सेट पूरा है। सूट एक **सिर्फ़-इंस्टॉल बंडल** है: कोई टूल सतह नहीं, कोई कॉन्फ़िगरेशन कुंजी नहीं, कोई दस्तावेज़ नहीं पढ़ा जाता, कोई मॉडल कॉल नहीं, कोई नेटवर्क नहीं और कोई फ़ाइल नहीं लिखी जाती। असली इनवॉइस, स्टेटमेंट, थ्री-वे पंक्तियाँ और यात्रा दावे चारों सदस्यों के अपने टूल संभालते हैं। वैकल्पिक fin-close पाँचवाँ सदस्य `dsh-fin-statement` (तीन-विवरण tie-out और वर्कपेपर) स्थिर GitHub commit से अलग से इंस्टॉल होता है, **npm निर्भरता नहीं**; नीचे fin-close अनुभाग देखें।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/dsh-finops-suite-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/dsh-finops-suite-flow-v5-light.svg" width="100%" alt="dsh-finops-suite संरचना (सीढ़ी): ऊपर बाएँ केवल एक प्रवेश — एक इंस्टॉल कमांड और वे तीन फ़ाइलें जो वह पढ़ती है (package.json, cordis.patch.yml, profile.json); तीन चरण नीचे बाएँ से ऊपर चढ़ते हैं: (1) मैनिफ़ेस्ट पढ़े जा सकते हैं (package.json से dsh.bundle.patch, चार id/name पंक्तियाँ), विफलता E_SUITE_MANIFEST_MISSING; (2) पंक्तियाँ पिन से मेल खाती हैं (patch चार ids == deps चार pins, id == name, कोई दोहराव नहीं), विफलता E_SUITE_PATCH_MISMATCH; (3) संस्करण ताला लगे रहते हैं (installed == pin या मैनिफ़ेस्ट पिन, profile पंक्ति वही संस्करण), विफलता E_SUITE_VERSION_MISMATCH; दाईं ओर निर्णय मंच 4/4 resolved, चारों सटीक संस्करण और network: false, writes: 0, tools: 0, config keys: 0 दिखाता है">
</picture>

## किसके लिए है / किसके लिए नहीं

- **इसके लिए है:** एक ही DSH प्रोफ़ाइल में ई-इनवॉइस, बैंक रिकंसिलिएशन, थ्री-वे मैच और ट्रैवल रिकंसिलिएशन इंस्टॉल करना; चारों सदस्यों को एक ही पिन किए संस्करण-सेट पर रखना; इंस्टॉल के तुरंत बाद पुष्टि करना कि कोई सदस्य पंक्ति छूटी नहीं।
- **इसके लिए नहीं है:** सिर्फ़ एक पैकेज इंस्टॉल करना (वह सदस्य सीधे इंस्टॉल करें); सूट से इनवॉइस या स्टेटमेंट प्रोसेस करने की उम्मीद करना (सूट की कोई टूल सतह नहीं — यह काम सदस्य करते हैं); OCR, लाइव बैंक फ़ीड या ERP इंटीग्रेशन।

## इनपुट और आउटपुट

**इनपुट**

- इंस्टॉल स्वयं कोई बिज़नेस दस्तावेज़ नहीं पढ़ता।
- बंडल किया गया नमूना सिर्फ़ `samples/quickstart/input/profile.json` (सिंथेटिक प्रोफ़ाइल डंप, < 1 KB), इस पैकेज का `package.json` और `cordis.patch.yml` पढ़ता है। कोई अन्य डायरेक्टरी या ग्राहक डेटा नहीं पढ़ता।
- हर सदस्य का अपना इनपुट (इनवॉइस, बैंक स्टेटमेंट, थ्री-वे पंक्तियाँ, यात्रा दावे) उस सदस्य के README में लिखा है; सूट उसे नहीं बदलती।

**आउटपुट**

- टर्मिनल सदस्य सूची, पिन किए संस्करण और हर संस्करण का रिज़ॉल्व स्रोत दिखाता है; एग्ज़िट कोड `0` का मतलब है 4/4 रिज़ॉल्व।
- `node samples/quickstart/run.mjs --json` गोल्डन JSON प्रिंट करता है जो `samples/quickstart/expected/result.json` में है; `--check` उससे फ़ील्ड-दर-फ़ील्ड तुलना करता है।
- कोई फ़ाइल नहीं लिखी जाती, कोई मॉडल नहीं बुलाया जाता, नेटवर्क इस्तेमाल नहीं होता, कुछ अपलोड नहीं होता और मूल फ़ाइलें छुई नहीं जातीं।

## तीन चरणों में शुरुआत

1. **इंस्टॉल करें** (कोई एक चैनल चुनें):

   ```sh
   # npm चैनल (अनुशंसित, प्रकाशित संस्करण)
   dsh plugin --profile <profile> add dsh-finops-suite
   # git चैनल (नवीनतम main)
   dsh plugin --profile <profile> add github:PerryLink/dsh-finops-suite
   # tarball चैनल: इस रिपॉज़िटरी में pnpm pack के बाद
   dsh plugin --profile <profile> add ./dsh-finops-suite-<version>.tgz
   # 1024 स्टोर चैनल
   npm i -g dsh1024 && dsh1024 plugin --profile <profile> add dsh-finops-suite
   ```

   कोई बिल्ड चरण नहीं — शुद्ध ESM; `src/` और `samples/` ही प्रकाशित सामग्री हैं।

2. **असेंबल** (डिफ़ॉल्ट रूप से पहले से हो जाता है): बंडल `cordis.patch.yml` लागू करता है और चारों सदस्य पंक्तियाँ प्रोफ़ाइल में जोड़ता है:

   ```yaml
   - insert:
       - id: dsh-einvoice
         name: dsh-einvoice
       - id: dsh-bankrec
         name: dsh-bankrec
       - id: dsh-ap-three-way
         name: dsh-ap-three-way
       - id: dsh-travel-recon
         name: dsh-travel-recon
   ```

   सूट में कोई कॉन्फ़िगरेशन कुंजी नहीं है; हर सदस्य का कॉन्फ़िगरेशन उसके अपने README में है।

3. **जाँचें कि लागू हुआ**:

   ```sh
   dsh --profile <profile> --dump-config | grep dsh-finops-suite
   node samples/quickstart/run.mjs
   ```

   वास्तविक आउटपुट (2026-12-13 को चलाया गया, सदस्य-रिज़ॉल्यूशन वाला हिस्सा):

   ```text
   dsh-finops-suite quickstart (offline)
   suite:    dsh-finops-suite 0.2.4
   profile:  finops-demo (synthetic, 4/4 rows enabled)
   members:  4/4 resolved
     dsh-einvoice         0.3.2   [manifest pin]    profile=enabled
     dsh-bankrec          0.2.4   [manifest pin]    profile=enabled
     dsh-ap-three-way     0.2.4   [manifest pin]    profile=enabled
     dsh-travel-recon     0.2.4   [manifest pin]    profile=enabled
   network:  false (no fetch, no registry call)
   ```

   गोल्डन फ़ाइल वर्तमान रिलीज़ से फिर से बनाई जाती है, इसलिए `--check` फ़ील्ड-दर-फ़ील्ड मेल खाता है; सदस्य-रिज़ॉल्यूशन 4/4 है।

**अनइंस्टॉल**: `dsh plugin --profile <profile> remove dsh-finops-suite` (या प्रोफ़ाइल patch से वह पंक्ति हटाएँ)। सूट हटाने से सिर्फ़ उसकी पंक्ति हटती है; सदस्य पैकेज इंस्टॉल रहते हैं। ज़रूरत न हो तो उन्हें अलग-अलग हटाएँ। देखें [SUITE.md](SUITE.md)।

## मुख्य क्षमताएँ

- **एक कमांड पूरा सेट इंस्टॉल करता है** — एक `dsh plugin add` चारों सदस्य इंस्टॉल कर देता है, चार पैकेज नाम और संस्करण अलग-अलग याद रखने की ज़रूरत नहीं।
- **संस्करण साथ में लॉक** — सदस्यों के संस्करण `package.json#dependencies` में पिन हैं; किसी और संस्करण पर इंस्टॉल सदस्य `E_SUITE_VERSION_MISMATCH` देता है, चुपचाप मिली-जुली इंस्टॉल नहीं करता। सूट अपग्रेड करें, अलग सदस्य नहीं।
- **सदस्य-पंक्ति मिलान** — `cordis.patch.yml` और `dependencies` दोनों दिशाओं में जाँचे जाते हैं: पंक्ति कम, पंक्ति ज़्यादा, डुप्लिकेट id या `id`/`name` में अंतर → `E_SUITE_PATCH_MISMATCH`; मैनिफ़ेस्ट गायब या अमान्य JSON → `E_SUITE_MANIFEST_MISSING`।
- **ऑफ़लाइन स्व-जाँच** — `samples/quickstart/run.mjs` तीन फ़ाइलें पढ़ता है और सदस्य, पिन किए संस्करण तथा रिज़ॉल्व स्रोत दिखाता है; `--json` मशीन-पठनीय आउटपुट देता है और `--check` गोल्डन से तुलना करता है। शून्य नेटवर्क, शून्य लेखन।
- **कोई टूल सतह नहीं** — कोई टूल, कमांड, slot, HTTP रूट या सर्विस कुंजी पंजीकृत नहीं; सिर्फ़ चार सदस्य पंक्तियाँ जोड़ी जाती हैं। सदस्य स्वतंत्र रहते हैं और अलग से इंस्टॉल या हटाए जा सकते हैं।
- **पुनरुत्पाद्य साक्ष्य** — `ACCEPTANCE.csv` सार्वजनिक स्वीकृति पंक्तियाँ दर्ज करता है (`counted` बताता है कि पंक्ति गिनी जाती है या नहीं), `screenshots.json` स्क्रीनशॉट का कमांड, समय और SHA-256 दर्ज करता है, और `node scripts/acceptance.mjs` पंक्तियाँ फिर बनाता है।

## सदस्य और संस्करण

सूट सिर्फ़ इन सदस्यों को इंस्टॉल करती है और उसकी अपनी कोई टूल सतह नहीं है। संस्करण `dependencies` में पिन हैं।

| सदस्य | पिन किया संस्करण |
|---|---:|
| `dsh-einvoice` | `0.3.2` |
| `dsh-bankrec` | `0.2.4` |
| `dsh-ap-three-way` | `0.2.4` |
| `dsh-travel-recon` | `0.2.4` |

सूट का वर्तमान संस्करण: `0.2.4` (`package.json` से मेल खाता है)।

## fin-close पाँचवाँ सदस्य (वैकल्पिक: 5 पीस = 4 npm + 1 GitHub)

यह npm सूट अभी भी केवल ऊपर के चार सदस्य इंस्टॉल करती है। पाँचवाँ सदस्य `dsh-fin-statement` (तीन-विवरण tie-out और वर्कपेपर, `0.2.4` पर पिन) **न** `package.json#dependencies` में है और न ही सूट स्वयं उसे इंस्टॉल करती है। एक बंडल स्क्रिप्ट उसे उसी प्रोफ़ाइल में स्थिर GitHub commit से इंस्टॉल करती है:

```sh
./install-fin-close.sh --profile <profile>
./install-fin-close.ps1 -Profile <profile>   # Windows PowerShell
```

स्क्रिप्ट पहले `dsh plugin --profile <profile> add dsh-finops-suite@0.2.4` चलाती है, फिर `dsh plugin --profile <profile> add github:PerryLink/dsh-fin-statement#5c66312beef9dedf93814a0402f6e2c1a450effa`. पाँचवें सदस्य की एकमात्र pin तालिका `fin-close.json` है (संस्करण `0.2.4` और ऊपर दिया commit)। इसे `dependencies` में **न** जोड़ें: pnpm 12 का डिफ़ॉल्ट `blockExoticSubdeps` npm पैकेज की सबडिपेंडेंसी में git निर्भरता अस्वीकार करता है (`ERR_PNPM_EXOTIC_SUBDEP`), जिससे सूट इंस्टॉल नहीं हो पाएगी। इंस्टॉल से पहले सुनिश्चित करें कि commit GitHub पर दिखाई देता है। **यह 5-सदस्यीय npm सूट नहीं है।** विवरण: [FIN-CLOSE.md](FIN-CLOSE.md).

## मासिक क्लोज़ / ऑडिट वर्कपेपर के लिए सशुल्क डायग्नोस्टिक (टेम्पलेट)

यह रिपॉज़िटरी [`DIAGNOSTIC.md`](DIAGNOSTIC.md) शामिल करती है: 50–500 कर्मचारियों वाली विनिर्माण/व्यापार वित्तीय शेयर्ड-सर्विस टीमों, अकाउंटिंग एजेंसियों और आंतरिक ऑडिट के लिए 90-दिन का सशुल्क डायग्नोस्टिक पायलट टेम्पलेट (3 साक्षात्कार → 2 अनामीकृत XLSX जाँच → 1 सशुल्क डायग्नोस्टिक)। दायरा: तीन-विवरण tie-out वर्कपेपर, वैकल्पिक fin-statement साक्ष्य मैनिफ़ेस्ट, और बैंक/तीन-तरफ़ा/इनवॉइस मिलान सारांश; **बहीखाता, फ़ाइलिंग, ऑडिट राय/आश्वासन या कर निष्कर्ष नहीं**। **केवल टेम्पलेट: कोई ग्राहक, कोई साक्षात्कार, कोई भुगतान और कोई ग्राहक डेटा नहीं।**

## उदाहरण

यह वाक्य DSH में पेस्ट करें:

> वित्त-संचालन के चारों पैकेज (ई-इनवॉइस, बैंक रिकंसिलिएशन, थ्री-वे मैच और ट्रैवल रिकंसिलिएशन) इंस्टॉल करें, पुष्टि करें कि चारों सदस्य पैकेज रिज़ॉल्व होते हैं, और हर संस्करण सूचीबद्ध करें।

फिर पैकेज डायरेक्टरी से बंडल किया नमूना चलाएँ (ऑफ़लाइन, डिपेंडेंसी इंस्टॉल किए बिना):

```sh
node samples/quickstart/run.mjs
```

वास्तविक आउटपुट «तीन चरणों में शुरुआत» के चरण 3 में है। स्क्रीनशॉट उसी कमांड का 2026-11-02 को लिया गया ऐतिहासिक टर्मिनल आउटपुट है (तब सूट संस्करण `0.1.0-alpha.9` था और सदस्य संस्करण पुराने थे); वर्तमान आउटपुट के लिए `node samples/quickstart/run.mjs` चलाएँ:

![dsh-finops-suite quickstart का असली टर्मिनल आउटपुट](https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/quickstart.png)

![dsh-finops-suite quickstart का असली टर्मिनल आउटपुट](https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/dsh-finops-suite-demo.gif)

*इलस्ट्रेटिव मॉकअप: इस रिपॉज़िटरी में असली कमांड आउटपुट से रेंडर किए गए एनिमेटेड फ़्रेम (स्क्रीनशॉट नहीं)।*

स्क्रीनशॉट मेटाडेटा (कमांड, समय, आउटपुट SHA-256) `screenshots.json` में है।

## कॉन्फ़िगरेशन

सूट एक सिर्फ़-इंस्टॉल बंडल है: **कोई Config स्कीमा नहीं और कोई रनटाइम कुंजी नहीं**। सिर्फ़ असेंबली सतह और इंस्टॉल लक्ष्य समायोज्य हैं:

| समायोज्य | कहाँ | वर्तमान मान | टिप्पणी |
|---|---|---|---|
| सदस्य सेट | `cordis.patch.yml` | `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way`, `dsh-travel-recon` | हर सदस्य के लिए एक `id` + `name` पंक्ति; `dependencies` से बिल्कुल मेल खाना चाहिए |
| सदस्य संस्करण | `package.json#dependencies` | `0.3.2`, `0.2.4`, `0.2.4`, `0.2.4` | सटीक पिन; एक सदस्य अपग्रेड करने पर `E_SUITE_VERSION_MISMATCH` |
| इंस्टॉल लक्ष्य | `dsh plugin --profile <profile>` | आपकी पसंद | सूट सिर्फ़ बताई गई प्रोफ़ाइल में इंस्टॉल होती है |
| डेमो मेटाडेटा | `package.json#dsh.demo` | `sample` / `prompt` / `expect` / `screenshot` | ऑफ़लाइन नमूना, प्रॉम्प्ट और साक्ष्य पथ घोषित करता है |

हर सदस्य का कॉन्फ़िगरेशन (इनवॉइस, स्टेटमेंट, थ्री-वे पंक्तियाँ, यात्रा दावे) उस सदस्य के README में है; सूट उसे न पढ़ती है, न बदलती है, और सदस्यों की कॉन्फ़िगरेशन पंक्तियाँ ओवरराइट नहीं करती।

<details>
<summary>पूरी असेंबली फ़ाइल (cordis.patch.yml)</summary>

```yaml
- insert:
    - id: dsh-einvoice
      name: dsh-einvoice
    - id: dsh-bankrec
      name: dsh-bankrec
    - id: dsh-ap-three-way
      name: dsh-ap-three-way
    - id: dsh-travel-recon
      name: dsh-travel-recon
```

</details>

<details>
<summary>इंस्टॉल चैनलों की तुलना</summary>

| चैनल | कमांड | कब उपयोग करें |
|---|---|---|
| npm (अनुशंसित) | `dsh plugin --profile <profile> add dsh-finops-suite` | प्रकाशित संस्करण से सामान्य इंस्टॉल |
| git | `dsh plugin --profile <profile> add github:PerryLink/dsh-finops-suite` | नवीनतम main को ट्रैक करना |
| tarball | `pnpm pack` के बाद `dsh plugin --profile <profile> add ./dsh-finops-suite-<version>.tgz` | ऑफ़लाइन या पिन किया आर्टिफ़ैक्ट |
| 1024 स्टोर | `npm i -g dsh1024` के बाद `dsh1024 plugin --profile <profile> add dsh-finops-suite` | 1024 चैनल से इंस्टॉल |

</details>

## FAQ

<details>
<summary>इंस्टॉल विफल होता है या बाद में एक सदस्य गायब है। अब क्या करें?</summary>

पहले `node samples/quickstart/run.mjs` चलाएँ। अगर दोनों सदस्य सूचियाँ अलग हैं तो `E_SUITE_PATCH_MISMATCH` आता है; [TROUBLESHOOTING.md](TROUBLESHOOTING.md) के अनुसार `cordis.patch.yml` को `dependencies` से मिलाएँ और फिर इंस्टॉल करें। मैनिफ़ेस्ट गायब या tarball अधूरा होने पर `E_SUITE_MANIFEST_MISSING` आता है; पैकेज रूट से दोबारा चलाएँ या फिर इंस्टॉल करें।

</details>

<details>
<summary>संस्करण सूट की घोषणा से मेल नहीं खाता। क्यों?</summary>

सूट सटीक सदस्य संस्करण पिन करती है और एक तय सेट का वादा करती है। एक सदस्य अलग से अपग्रेड करने पर, या `node_modules` में पुराना संस्करण छूटने पर `E_SUITE_VERSION_MISMATCH` आता है। उस प्रोफ़ाइल में `node_modules` हटाकर सूट फिर इंस्टॉल करें; अगर सचमुच नया सदस्य संस्करण चाहिए तो उसे पिन करने वाली नई सूट का इंतज़ार करें — सिर्फ़ सदस्य अपग्रेड न करें।

</details>

<details>
<summary>क्या सूट मेरे इनवॉइस या स्टेटमेंट प्रोसेस कर सकती है?</summary>

नहीं। सूट सिर्फ़ सदस्य इंस्टॉल करती है और उसकी अपनी कोई टूल सतह नहीं है; ई-इनवॉइस, बैंक रिकंसिलिएशन, थ्री-वे मैच और ट्रैवल रिकंसिलिएशन सदस्य पैकेजों के टूल से होते हैं। बंडल किया नमूना सिंथेटिक प्रोफ़ाइल इस्तेमाल करता है, असली दस्तावेज़ नहीं पढ़ता और कोई बिज़नेस नतीजा नहीं देता।

</details>

<details>
<summary>क्या सूट अनइंस्टॉल करने से सदस्य भी हट जाते हैं?</summary>

नहीं। सूट हटाने से सिर्फ़ उसकी पंक्ति हटती है; सदस्य पैकेज तब तक इंस्टॉल रहते हैं जब तक आप उन्हें अलग-अलग न हटाएँ। सदस्य स्वतंत्र Cordis पंक्तियाँ हैं और सूट के बिना भी इंस्टॉल किए जा सकते हैं।

</details>

<details>
<summary>डेटा कहाँ रहता है? क्या यह नेटवर्क पर जाता है या कुछ अपलोड करता है?</summary>

इंस्टॉल कोई बिज़नेस दस्तावेज़ नहीं पढ़ता; बंडल किया नमूना सिर्फ़ तीन फ़ाइलें पढ़ता है: `samples/quickstart/input/profile.json`, `cordis.patch.yml` और `package.json`। यह कोई फ़ाइल नहीं लिखता, नेटवर्क इस्तेमाल नहीं करता, कुछ अपलोड नहीं करता और मॉडल नहीं बुलाता। नेटवर्क वाला एकमात्र हिस्सा डेवलपर-पक्ष का `scripts/check.mjs` है (यह रजिस्ट्री से पुष्टि करता है कि सदस्य संस्करण मौजूद हैं); वह इंस्टॉल या रनटाइम पर नहीं चलता।

</details>

## अनुमतियाँ और डेटा

- पढ़ना: `samples/quickstart/input/profile.json`, `cordis.patch.yml`, `package.json`; कोई अन्य डायरेक्टरी नहीं
- लिखना: कुछ नहीं (R0 — सिर्फ़ टर्मिनल आउटपुट; `$DSH_HOME` में कोई लेखन नहीं, मूल फ़ाइलें अछूती)
- नेटवर्क: नहीं
- बाहरी सिस्टम: कोई नहीं
- रिपॉज़िटरी में सिर्फ़ सार्वजनिक/सिंथेटिक fixtures (`samples/quickstart/`) हैं; `ACCEPTANCE.csv` सार्वजनिक जाँचें दर्ज करता है और `counted` कॉलम बताता है कि कौन-सी पंक्ति गिनी जाती है (अभी सिर्फ़ quickstart गोल्डन पंक्ति `true` है)।
- सिर्फ़ सार्वजनिक/सिंथेटिक fixtures; कोई ग्राहक डेटा नहीं और कोई ग्राहक साक्ष्य नहीं।
- Alpha/partial; not counted, GA या उत्पादन-तैयारी का कोई दावा नहीं।

## सुरक्षा सीमाएँ

- **सिर्फ़ इंस्टॉल; किसी सामग्री को प्रोसेस नहीं करती।** सूट की कोई टूल सतह या कमांड नहीं है, और यह कोई slot या HTTP रूट पंजीकृत नहीं करती; इनवॉइस, स्टेटमेंट, थ्री-वे पंक्तियाँ और यात्रा दावे सदस्य पैकेजों और आपके लोकल परिवेश में ही रहते हैं।
- **सार्वजनिक/सिंथेटिक नमूने।** रिपॉज़िटरी में सिर्फ़ सार्वजनिक या सिंथेटिक fixtures हैं; कोई ग्राहक डेटा, ग्राहक दस्तावेज़ या ग्राहक साक्ष्य नहीं, और उत्पादन-तैयारी का कोई दावा नहीं।
- **फ़ेल-क्लोज़्ड।** मैनिफ़ेस्ट गायब, patch और dependencies में अंतर, या सदस्य संस्करण का विचलन लोड/स्व-जाँच के समय स्पष्ट `E_` कोड के साथ विफल होता है — कभी चुपचाप डाउनग्रेड या मिली-जुली इंस्टॉल नहीं।
- **सदस्य कॉन्फ़िगरेशन कभी नहीं बदलती।** बंडल patch सिर्फ़ अपनी चार पंक्तियाँ `insert` करता है; अंदरूनी या सदस्य पंक्तियों का `config` ओवरराइट नहीं करता।
- **न्यूनतम विशेषाधिकार।** इंस्टॉल `$DSH_HOME` नहीं लिखता और स्रोत फ़ाइलें नहीं छूता; हर सदस्य टूल की अनुमति और डेटा सीमाएँ उसके रिपॉज़िटरी और `ACCEPTANCE` में दर्ज हैं।

## ज्ञात सीमाएँ

- **सिर्फ़ इंस्टॉल।** सूट की अपनी कोई टूल सतह नहीं; यह इनवॉइस, स्टेटमेंट, थ्री-वे पंक्तियाँ या यात्रा दावे प्रोसेस नहीं कर सकती, और OCR, सीधा बैंक कनेक्शन या ERP इंटीग्रेशन नहीं देती। ये क्षमताएँ (जहाँ मौजूद हैं) सदस्यों की हैं।
- **Alpha / partial / not counted।** GA या उत्पादन-तैयारी का कोई दावा नहीं; `counted=false` वाली सार्वजनिक स्वीकृति पंक्तियाँ औपचारिक स्वीकृति में नहीं गिनी जातीं।
- **संस्करण सूट रिलीज़ तय करती है।** सदस्य पिन होने पर अकेले सदस्य को अपग्रेड करना विफल होता है; सदस्य संस्करण बदलने के लिए नई सूट रिलीज़ चाहिए।
- **नमूने का गोल्डन वर्तमान रिलीज़ से मेल खाता है।** `samples/quickstart/expected/result.json` वर्तमान `package.json` और `run.mjs --json` से फिर से बनाया गया है; `node samples/quickstart/run.mjs --check` और उस पर निर्भर टेस्ट पास होते हैं।
- **कोई कॉन्फ़िगरेशन कुंजी नहीं।** हर सदस्य के समायोजन उसके README में हैं; सूट कोई अतिरिक्त स्विच नहीं देती।

## अन्य DSH प्लगइनों के साथ इंटरऑपरेबिलिटी

- **कोई साझा सर्विस, पोर्ट या स्टोरेज डोमेन नहीं।** सूट और उसके सदस्य कोई साझा service, port या storage domain नहीं लेते; सदस्य स्वतंत्र Cordis पंक्तियाँ हैं।
- **कोई टूल/कमांड/slot/रूट पंजीकरण नहीं।** सूट कोई टूल, कमांड, क्लाइंट slot या `webServer` प्रीफ़िक्स पंजीकृत नहीं करती, इसलिए नाम-टकराव या slot की होड़ नहीं।
- **सिर्फ़ जोड़ना, कभी ओवरराइट नहीं।** बंडल patch सिर्फ़ सदस्य पंक्तियाँ `insert` करता है; अंदरूनी या सदस्य पंक्तियों का `config` ओवरराइट नहीं करता।
- **अलग से इंस्टॉल हो सकते हैं।** सदस्य सूट के बिना इंस्टॉल और अनइंस्टॉल किए जा सकते हैं; सूट हटाने से वे नहीं हटते।
- **चैनल-स्वतंत्र।** npm, git, tarball और 1024 स्टोर — सब एक ही सदस्य सेट और संस्करण देते हैं।

## संगतता

| सतह | स्थिति |
|---|---|
| Harness | `dsh >=0.2.4-rc.3 <0.4.0-0 \|\| >=0.2.4-0 <0.4.0-0` |
| Node | `>=24.9.0 <25` |
| प्लेटफ़ॉर्म | DSH के सभी समर्थित प्लेटफ़ॉर्म; सिर्फ़ लोकल फ़ाइलें |
| डेटा | कोई नेटवर्क नहीं, कोई मॉडल कॉल नहीं, कोई अपलोड नहीं |

## इकोसिस्टम और गुणवत्ता

- [डोमेन इंडेक्स](https://perrylink.github.io/dsh-plugins/) (पैकेज कैटलॉग और इंस्टॉल एंट्री)
- [Checker परिवार](https://perrylink.github.io/zh/checkers/) (चेकर प्लगइन का अवलोकन)
- [मुख्य परिवार](https://github.com/PerryLink/dsh-kit) (इंस्टॉल spec और परिवार सूची)
- [परिदृश्य लेख](https://perrylink.github.io/dsh-plugins/articles/finops-suite.html) (वित्त-संचालन सूट की गाइड)
- [Gitee एग्रीगेट मिरर](https://gitee.com/perrylink/dsh-plugins) (GitHub ही कैनोनिकल है)
- [dshfind प्लगइन पेज](https://dshfind.com/plugins/PerryLink/dsh-finops-suite) (इंस्टॉल और रैंकिंग)
- [DSH Market](https://dsh.market/) (सूचीबद्ध)
- **1024 स्टोर चैनल**: पहले `npm i -g dsh1024`, फिर `dsh1024 plugin --profile <profile> add dsh-finops-suite` ([deepseek1024.com](https://deepseek1024.com) की इंस्टॉल रैंकिंग में गिना जाता है)
- **साक्ष्य फ़ाइलें**: [`ACCEPTANCE.csv`](ACCEPTANCE.csv) · [`screenshots.json`](screenshots.json) · [`samples/quickstart/expected/result.json`](samples/quickstart/expected/result.json)

## डेवलपमेंट

```sh
pnpm quickstart        # node samples/quickstart/run.mjs
pnpm test              # node --test test/suite.test.mjs
pnpm gate              # node scripts/gate.mjs (ऑफ़लाइन रिलीज़ गेट)
pnpm check             # node scripts/check.mjs (रजिस्ट्री जाँच, सिर्फ़ CI)
```

कोई बिल्ड चरण नहीं: प्रकाशित सामग्री `src/` + `samples/` + `cordis.patch.yml` है।

| पथ | उद्देश्य |
|---|---|
| `src/members.mjs` | एकमात्र रनटाइम कोड: `package.json` + `cordis.patch.yml` पढ़ता है, सदस्य जाँचता है और संस्करण रिज़ॉल्व करता है |
| `samples/quickstart/` | ऑफ़लाइन नमूना: `input/profile.json`, `expected/result.json`, `run.mjs` |
| `test/suite.test.mjs` | `node --test`: मैनिफ़ेस्ट, नमूना, गोल्डन, त्रुटि शाखाएँ |
| `scripts/gate.mjs` | रिलीज़ गेट: मैनिफ़ेस्ट, नमूना, डॉक ब्लॉक, साक्ष्य, गोल्डन, टेस्ट |
| `scripts/check.mjs` | रजिस्ट्री के विरुद्ध इंस्टॉल स्मोक (सिर्फ़ CI; एकमात्र नेटवर्क वाला स्क्रिप्ट) |
| `scripts/acceptance.mjs` | असली लोकल जाँचों से `ACCEPTANCE.csv` फिर बनाता है |
| `scripts/gen-readme-assets.py` | README चित्र बनाता है (Python + Pillow) |
| `docs/assets/` | चित्र (हीरो और संरचना चित्र) और quickstart स्क्रीनशॉट |
| `cordis.patch.yml` | सदस्य असेंबली सतह (चार `insert` पंक्तियाँ) |

चित्र [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) से बनते हैं: `python scripts/gen-readme-assets.py` `docs/assets/dsh-finops-suite-hero-{zh,en}-{light,dark}.webp` (चार 1440×576 बैनर) और `docs/assets/dsh-finops-suite-flow-v5-{light,dark}.svg` (1100×660 वेक्टर संरचना चित्र, पाँचों भाषाओं में साझा) लिखता है, और पुराने `dsh-finops-suite-flow.svg` को अछूता छोड़ता है। स्क्रिप्ट दोबारा चलाई जा सकती है।

पाँच भाषाओं के README: `README.md` चीनी स्रोत है; `README-en.md`, `README-es.md`, `README-pt.md` और `README-hi.md` उसका अनुसरण करते हैं।

वर्तमान संस्करण: `0.2.4` (`package.json` से मेल खाता है)। 2026-12-18 को लोकल सत्यापन: `node --test test/suite.test.mjs` में 14 टेस्ट पास हुए, `node scripts/gate.mjs` की 12 जाँचें पास हुईं, और `node samples/quickstart/run.mjs --check` वर्तमान गोल्डन से मेल खाता है; fin-close pin और स्क्रिप्ट [FIN-CLOSE.md](FIN-CLOSE.md) में हैं। ऐतिहासिक लोकल सत्यापन (2026-11-02): उस समय 8 टेस्ट पास हुए; 2026-12-13 को वर्तमान pins के साथ गोल्डन फिर बनाया गया और जाँच फिर पास होती है।

Topics: `dsh`, `dsh-plugin`, `deepseek-harness`, `deepseek`, `cordis`, `dsh-bundle`, `perrylink`, `suite`, `finance`

## परिवार और आभार

यह प्रोजेक्ट [PerryLink](https://github.com/PerryLink) के DeepSeek Harness प्लगइन परिवार का सदस्य है (सभी Apache-2.0)। अगर यह सूट आपके काम आए तो **एक स्टार दें** — इससे कोई सुविधा खुलती नहीं, लेकिन अगला व्यक्ति इसे आसानी से ढूँढ पाता है।

- [dsh-einvoice](https://github.com/PerryLink/dsh-einvoice) — ई-इनवॉइस सदस्य।
- [dsh-bankrec](https://github.com/PerryLink/dsh-bankrec) — बैंक रिकंसिलिएशन सदस्य।
- [dsh-ap-three-way](https://github.com/PerryLink/dsh-ap-three-way) — थ्री-वे मैच सदस्य।
- [dsh-travel-recon](https://github.com/PerryLink/dsh-travel-recon) — ट्रैवल रिकंसिलिएशन सदस्य।
- [@PerryLink](https://github.com/PerryLink) — निर्माता और अनुरक्षक: सूट कॉन्ट्रैक्ट, संस्करण पिनिंग, ऑफ़लाइन quickstart, स्वीकृति पंक्तियाँ और पाँच-भाषा दस्तावेज़।

<details>
<summary>DSH डोमेन प्लगइन परिवार (15 पैकेज + 2 सुइट)</summary>

| Package | npm |
|---|---|
| **[dsh-einvoice](https://github.com/PerryLink/dsh-einvoice)** | [npm](https://www.npmjs.com/package/dsh-einvoice) |
| **[dsh-docx-redline](https://github.com/PerryLink/dsh-docx-redline)** | [npm](https://www.npmjs.com/package/dsh-docx-redline) |
| **[dsh-policy-ledger](https://github.com/PerryLink/dsh-policy-ledger)** | [npm](https://www.npmjs.com/package/dsh-policy-ledger) |
| **[dsh-ghg](https://github.com/PerryLink/dsh-ghg)** | [npm](https://www.npmjs.com/package/dsh-ghg) |
| **[dsh-bankrec](https://github.com/PerryLink/dsh-bankrec)** | [npm](https://www.npmjs.com/package/dsh-bankrec) |
| **[dsh-ap-three-way](https://github.com/PerryLink/dsh-ap-three-way)** | [npm](https://www.npmjs.com/package/dsh-ap-three-way) |
| **[dsh-ifc-qto](https://github.com/PerryLink/dsh-ifc-qto)** | [npm](https://www.npmjs.com/package/dsh-ifc-qto) |
| **[dsh-qms-capa](https://github.com/PerryLink/dsh-qms-capa)** | [npm](https://www.npmjs.com/package/dsh-qms-capa) |
| **[dsh-legal-intake](https://github.com/PerryLink/dsh-legal-intake)** | [npm](https://www.npmjs.com/package/dsh-legal-intake) |
| **[dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)** | [npm](https://www.npmjs.com/package/dsh-legal-clause) |
| **[dsh-freight-audit](https://github.com/PerryLink/dsh-freight-audit)** | [npm](https://www.npmjs.com/package/dsh-freight-audit) |
| **[dsh-hs-candidate](https://github.com/PerryLink/dsh-hs-candidate)** | [npm](https://www.npmjs.com/package/dsh-hs-candidate) |
| **[dsh-travel-recon](https://github.com/PerryLink/dsh-travel-recon)** | [npm](https://www.npmjs.com/package/dsh-travel-recon) |
| **[dsh-pim-lint](https://github.com/PerryLink/dsh-pim-lint)** | [npm](https://www.npmjs.com/package/dsh-pim-lint) |
| **[dsh-eval-pack](https://github.com/PerryLink/dsh-eval-pack)** | [npm](https://www.npmjs.com/package/dsh-eval-pack) |
| **[dsh-finops-suite](https://github.com/PerryLink/dsh-finops-suite)** | [npm](https://www.npmjs.com/package/dsh-finops-suite) |
| **[dsh-contract-suite](https://github.com/PerryLink/dsh-contract-suite)** | [npm](https://www.npmjs.com/package/dsh-contract-suite) |

</details>

<details>
<summary>मुख्य परिवार — 87 वर्तमान इंस्टॉल spec</summary>

| Package | npm |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** | [npm](https://www.npmjs.com/package/dsh-aqua-input-check) |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** | [npm](https://www.npmjs.com/package/dsh-archive-check) |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** | [npm](https://www.npmjs.com/package/dsh-bid-ca-precheck) |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** | [npm](https://www.npmjs.com/package/dsh-bid-qual-check) |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** | [npm](https://www.npmjs.com/package/dsh-contract-stance) |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** | [npm](https://www.npmjs.com/package/dsh-customs-doc-check) |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** | [npm](https://www.npmjs.com/package/dsh-demurrage-ledger) |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** | [npm](https://www.npmjs.com/package/dsh-drill-script-check) |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** | [npm](https://www.npmjs.com/package/dsh-eia-guide-check) |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** | [npm](https://www.npmjs.com/package/dsh-emergency-plan) |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** | [npm](https://www.npmjs.com/package/dsh-essay-rubric-check) |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** | [npm](https://www.npmjs.com/package/dsh-evidence-check) |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** | [npm](https://www.npmjs.com/package/dsh-export-ctl-check) |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** | [npm](https://www.npmjs.com/package/dsh-fmea-table-check) |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** | [npm](https://www.npmjs.com/package/dsh-forecast-penalty) |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** | [npm](https://www.npmjs.com/package/dsh-gongwen-flow-check) |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** | [npm](https://www.npmjs.com/package/dsh-gongwen-word-check) |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** | [npm](https://www.npmjs.com/package/dsh-guard-plan-qc) |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** | [npm](https://www.npmjs.com/package/dsh-hazchem-check) |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** | [npm](https://www.npmjs.com/package/dsh-hazplan-check) |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** | [npm](https://www.npmjs.com/package/dsh-hidden-risk-map) |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** | [npm](https://www.npmjs.com/package/dsh-hs-classify) |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** | [npm](https://www.npmjs.com/package/dsh-icd-rule-check) |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** | [npm](https://www.npmjs.com/package/dsh-lawcite-adapter) |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** | [npm](https://www.npmjs.com/package/dsh-lc-doc-check) |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** | [npm](https://www.npmjs.com/package/dsh-learning-gap-check) |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** | [npm](https://www.npmjs.com/package/dsh-medrec-qc) |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** | [npm](https://www.npmjs.com/package/dsh-nsfc-form-check) |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** | [npm](https://www.npmjs.com/package/dsh-nurse-record-check) |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** | [npm](https://www.npmjs.com/package/dsh-origin-rvc-check) |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** | [npm](https://www.npmjs.com/package/dsh-ota-review-check) |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** | [npm](https://www.npmjs.com/package/dsh-paper-doc-adapter) |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** | [npm](https://www.npmjs.com/package/dsh-permit-report-check) |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** | [npm](https://www.npmjs.com/package/dsh-pipeline-check) |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** | [npm](https://www.npmjs.com/package/dsh-pleading-draft) |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** | [npm](https://www.npmjs.com/package/dsh-policy-brief-draft) |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** | [npm](https://www.npmjs.com/package/dsh-power-loss-split) |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** | [npm](https://www.npmjs.com/package/dsh-power-ticket-check) |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** | [npm](https://www.npmjs.com/package/dsh-ppap-check) |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** | [npm](https://www.npmjs.com/package/dsh-protest-deadline) |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** | [npm](https://www.npmjs.com/package/dsh-railway-window) |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** | [npm](https://www.npmjs.com/package/dsh-repair-order-qc) |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** | [npm](https://www.npmjs.com/package/dsh-review-reply-check) |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** | [npm](https://www.npmjs.com/package/dsh-rulefile-check) |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** | [npm](https://www.npmjs.com/package/dsh-safety-brief-check) |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** | [npm](https://www.npmjs.com/package/dsh-site-log-check) |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** | [npm](https://www.npmjs.com/package/dsh-soe-decision-check) |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** | [npm](https://www.npmjs.com/package/dsh-soilwater-check) |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** | [npm](https://www.npmjs.com/package/dsh-sop-sync-check) |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** | [npm](https://www.npmjs.com/package/dsh-spc-gbt-adapter) |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** | [npm](https://www.npmjs.com/package/dsh-tender-extract) |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** | [npm](https://www.npmjs.com/package/dsh-tender-matrix) |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** | [npm](https://www.npmjs.com/package/dsh-warranty-calc) |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** | [npm](https://www.npmjs.com/package/dsh-auto-review) |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | [npm](https://www.npmjs.com/package/dsh-autotier) |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | [npm](https://www.npmjs.com/package/dsh-budget) |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | [npm](https://www.npmjs.com/package/dsh-cert-mcp) |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** | [npm](https://www.npmjs.com/package/dsh-checkpoint-rewind) |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | [npm](https://www.npmjs.com/package/dsh-claude-move) |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** | [npm](https://www.npmjs.com/package/dsh-click) |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** | [npm](https://www.npmjs.com/package/dsh-composer-history) |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | [npm](https://www.npmjs.com/package/dsh-data-quality) |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | [npm](https://www.npmjs.com/package/dsh-defend) |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** | [npm](https://www.npmjs.com/package/dsh-doublecheck) |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | [npm](https://www.npmjs.com/package/dsh-draw) |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** | [npm](https://www.npmjs.com/package/dsh-fast) |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** | [npm](https://www.npmjs.com/package/dsh-fund-research) |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** | [npm](https://www.npmjs.com/package/dsh-industry-research) |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** | [npm](https://www.npmjs.com/package/dsh-laya) |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** | [npm](https://www.npmjs.com/package/dsh-library) |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** | [npm](https://www.npmjs.com/package/dsh-local-ai) |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** | [npm](https://www.npmjs.com/package/dsh-lsp-actions) |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** | [npm](https://www.npmjs.com/package/dsh-mask) |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** | [npm](https://www.npmjs.com/package/dsh-mcp-panel) |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | [npm](https://www.npmjs.com/package/dsh-memento) |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** | [npm](https://www.npmjs.com/package/dsh-observe) |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** | [npm](https://www.npmjs.com/package/dsh-output-styles) |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** | [npm](https://www.npmjs.com/package/dsh-permission-rules) |
| **[dsh-plugin-guide](https://github.com/PerryLink/dsh-plugin-guide)** | [npm](https://www.npmjs.com/package/dsh-plugin-guide) |
| **[dsh-plugin-upgrade](https://github.com/PerryLink/dsh-plugin-upgrade)** | [npm](https://www.npmjs.com/package/dsh-plugin-upgrade) |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | [npm](https://www.npmjs.com/package/dsh-reach) |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** | [npm](https://www.npmjs.com/package/dsh-research-report) |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | [npm](https://www.npmjs.com/package/dsh-score) |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** | [npm](https://www.npmjs.com/package/dsh-session-sync) |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** | [npm](https://www.npmjs.com/package/dsh-talk) |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** | [npm](https://www.npmjs.com/package/dsh-test-drive) |
| **[dsh-translate](https://github.com/PerryLink/dsh-translate)** | [npm](https://www.npmjs.com/package/dsh-translate) |

</details>

## License

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-finops-suite contributors

<p align="center"><sub>Apache-2.0 · सामुदायिक सूट, DeepSeek से असंबद्ध।</sub></p>
