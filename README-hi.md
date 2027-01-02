# dsh-finops-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness (DSH) के लिए केवल-इंस्टॉल वित्त संचालन बंडल। एक कमांड में `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` और `dsh-travel-recon` को इंस्टॉल और संस्करण-पिन करता है, तथा पिन किए गए GitHub कमिट से `dsh-fin-statement` जोड़ने के लिए वैकल्पिक स्क्रिप्ट प्रदान करता है।

![dsh-finops-suite tool card](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## अवलोकन

`dsh-finops-suite` `package.json#dependencies` में चार मुख्य वित्त प्लगइन पिन करता है और `cordis.patch.yml` के माध्यम से सभी चार पंक्तियाँ आपके DSH प्रोफ़ाइल में सम्मिलित करता है। केवल-इंस्टॉल बंडल के रूप में, यह सूट स्वयं कोई टूल, कमांड, UI स्लॉट या कॉन्फ़िगरेशन कुंजी नहीं खोलता — न कोई दस्तावेज़ पढ़ता है, न नेटवर्क कॉल और न ही मॉडल कॉल करता है; सभी परिचालन कार्य सदस्य प्लगइन के भीतर चलते हैं।

## त्वरित शुरुआत

1. अपने DSH प्रोफ़ाइल में 4-प्लगइन बंडल इंस्टॉल करें:

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. प्रोफ़ाइल पंजीकरण सत्यापित करें और ऑफ़लाइन 4/4 सदस्य रिज़ॉल्यूशन जांच चलाएँ:

```bash
dsh --profile <profile> --dump-config | grep dsh-finops-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-finops-suite
node samples/quickstart/run.mjs --check
```

3. वैकल्पिक रूप से 5वाँ घटक (`dsh-fin-statement`, `fin-close.json` में पिन किया गया) इंस्टॉल करें:

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![dsh-finops-suite quickstart output](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **एक-कमांड बंडल इंस्टॉल**: `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` और `dsh-travel-recon` को एक साथ इंस्टॉल करता है।
- **सटीक संस्करण पिनिंग**: `package.json#dependencies` में सभी चार सदस्यों को लॉक करता है और संस्करण विचलन पर स्पष्ट रूप से `E_SUITE_VERSION_MISMATCH` देता है।
- **मैनिफ़ेस्ट और पैच क्रॉस-चेक**: `cordis.patch.yml` पंक्तियों और `dependencies` के बीच 1-से-1 संरेखण सत्यापित करता है (विसंगति या डुप्लिकेट पर `E_SUITE_PATCH_MISMATCH`)।
- **ऑफ़लाइन क्विकस्टार्ट स्व-जांच**: `node samples/quickstart/run.mjs` केवल सिंथेटिक `profile.json`, `package.json` और `cordis.patch.yml` पढ़कर `--json` और `--check` गोल्डन तुलना के साथ 4/4 रिज़ॉल्यूशन सत्यापित करता है।
- **स्वतंत्र सदस्य जीवनचक्र**: सूट अनइंस्टॉल करने से केवल बंडल प्रविष्टि हटती है और इंस्टॉल किए गए सदस्य प्लगइन सुरक्षित रहते हैं।

## यह कैसे काम करता है

![dsh-finops-suite workflow diagram](docs/assets/dsh-finops-suite-flow-v5-light.svg)

इंस्टॉलेशन के दौरान DSH चारों पिन की गई निर्भरताओं को हल करता है और `cordis.patch.yml` लागू करता है। ऑफ़लाइन स्व-जांच मैनिफ़ेस्ट पठनीयता (`E_SUITE_MANIFEST_MISSING`), पैच-से-निर्भरता समानता (`E_SUITE_PATCH_MISMATCH`) और सटीक संस्करण पिन (`E_SUITE_VERSION_MISMATCH`) को मान्य करती है, और शून्य नेटवर्क, शून्य डिस्क लेखन और शून्य सूट-स्तरीय टूल के साथ 4/4 हल किए गए सदस्यों की पुष्टि करती है।

## कमांड, टूल और UI

सूट स्वयं **कोई** टूल, कमांड या Web UI पंजीकृत नहीं करता (ऊपर कार्ड स्क्रीनशॉट सदस्य `dsh-travel-recon` का लाइव आउटपुट दिखाता है)। पिन किए गए बंडल सदस्य:

| सदस्य प्लगइन | पिन किया गया संस्करण | भूमिका |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | ऑफ़लाइन `.ofd` / `.xml` ई-चालान इनजेस्ट, पार्सिंग और आर्काइविंग |
| `dsh-bankrec` | `0.2.2` | बैंक स्टेटमेंट बनाम सामान्य बहीखाता मिलान |
| `dsh-ap-three-way` | `0.2.3` | परचेज़ ऑर्डर, गुड्स रिसीप्ट और चालान का त्रि-पक्षीय मिलान |
| `dsh-travel-recon` | `0.2.2` | यात्रा अनुरोध, यात्रा कार्यक्रम और प्रतिपूर्ति मिलान |

पूर्ण `cordis.patch.yml`, वैकल्पिक 5वें घटक स्क्रिप्ट और त्रुटि कोड के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

यह बंडल कोई Schemastery `Config` कुंजी या रनटाइम पर्यावरण चर परिभाषित नहीं करता। व्यक्तिगत सदस्य प्लगइन को उनके अपने README के अनुसार कॉन्फ़िगर करें; बंडल असेंबली विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **शून्य टूल सतह और ऑफ़लाइन स्व-जांच**: कोई ग्राहक दस्तावेज़ नहीं पढ़ता, शून्य फ़ाइलें लिखता है और शून्य नेटवर्क या मॉडल कॉल करता है।
- **लॉक सेट के रूप में अपग्रेड**: किसी एक सदस्य को स्वतंत्र रूप से अपग्रेड करने से `E_SUITE_VERSION_MISMATCH` ट्रिगर होता है; सदस्यों को एक साथ अपग्रेड करने के लिए नई पिन की गई सूट रिलीज़ की प्रतीक्षा करें।
- **वैकल्पिक 5वाँ घटक**: `dsh-fin-statement` npm `dependencies` के बजाय पिन किए गए GitHub कमिट से अलग स्क्रिप्ट के माध्यम से इंस्टॉल होता है (pnpm 12 `ERR_PNPM_EXOTIC_SUBDEP` रोकने के लिए); `DIAGNOSTIC.md` केवल पायलट टेम्पलेट है जिसमें कोई ग्राहक डेटा नहीं है।

## संगतता

<!-- automd:compat -->
Node >=24.9.0 <25 | DSH >=0.4.0-rc.1 <0.5.0-0 | License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **5,534** (2026-10-31 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-finops-suite); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

बिना बिल्ड चरण के शुद्ध ESM; ऊपर सूचीबद्ध चार सटीक-पिन किए गए सदस्य पैकेजों पर निर्भर करता है।

## विस्तार और उन्नत उपयोग

- **5-प्लगइन मंथ-एंड क्लोज़ स्टैक**: `dsh-fin-statement` जोड़ने के लिए `install-fin-close.sh` / `install-fin-close.ps1` चलाएँ, फिर `dsh-finclose-workbench` और `dsh-fin-sources` के साथ जोड़ें।
- **एकाधिक इंस्टॉल चैनल**: npm, GitHub (`github:PerryLink/dsh-finops-suite`), स्थानीय टारबॉल (`pnpm pack`) और `dsh1024` का समर्थन करता है।

## सामान्य प्रश्न

**क्या `dsh-finops-suite` अनइंस्टॉल करने से चारों सदस्य प्लगइन हट जाते हैं?**
नहीं। सूट हटाने से केवल सूट प्रविष्टि हटती है; यदि अब आवश्यकता न हो तो व्यक्तिगत सदस्य पैकेजों को अलग से अनइंस्टॉल करें।

**`dsh-fin-statement` को `dependencies` में क्यों शामिल नहीं किया गया है?**
pnpm 12 डिफ़ॉल्ट रूप से `blockExoticSubdeps` सक्षम करता है, जो npm पैकेजों के अंदर git उप-निर्भरताओं को ब्लॉक करता है (`ERR_PNPM_EXOTIC_SUBDEP`)। अलग इंस्टॉल स्क्रिप्ट प्रदान करने से npm बंडल साफ़-सुथरे तरीके से इंस्टॉल योग्य बना रहता है।

**क्या सूट सीधे मेरे चालान या बैंक स्टेटमेंट प्रोसेस कर सकता है?**
नहीं। सूट केवल सदस्य पैकेज इंस्टॉल और पिन करता है; वास्तविक मिलान के लिए प्रत्येक सदस्य प्लगइन द्वारा प्रदान किए गए टूल का उपयोग करें।

## पारिस्थितिकी तंत्र और अंतर-संचालनीयता

`dsh-finops-suite` PerryLink के DSH वित्त संचालन सूट के लिए एक-कमांड वितरण बंडल है, जो `dsh-fin-statement`, `dsh-finclose-workbench`, `dsh-fin-sources` और `dsh-deliverables` के साथ काम करता है। पूर्ण कैटलॉग के लिए [docs/family.md](docs/family.md) देखें।

## विकास और लाइसेंस

```bash
npm test
npm run check
```

[Apache-2.0](LICENSE) लाइसेंस के तहत जारी। सामुदायिक बंडल, DeepSeek से संबद्ध नहीं।

<!-- automd:footer -->
