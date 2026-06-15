const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const papers = [
  // === Spectrum Sensing (7) ===
  { key: 'lees2019spectrogramsensing', doi: '10.1109/TCCN.2019.2899871', arnumber: '8642956', cat: 'spectrum_sensing', fname: 'Lees2019_Deep_Learning_Classification_3.5GHz_Spectrograms.pdf' },
  { key: 'liu2019deepcmcnn', doi: '10.1109/JSAC.2019.2933892', arnumber: '8792213', cat: 'spectrum_sensing', fname: 'Liu2019_Deep_CM-CNN_Spectrum_Sensing_Cognitive_Radio.pdf' },
  { key: 'uvaydov2021deepsense', doi: '10.1109/INFOCOM42981.2021.9488764', arnumber: '9488764', cat: 'spectrum_sensing', fname: 'Uvaydov2021_DeepSense_Fast_Wideband_Spectrum_Sensing.pdf' },
  { key: 'zhang2024spectrumtransformer', doi: '10.1109/TWC.2024.3391515', arnumber: '10509639', cat: 'spectrum_sensing', fname: 'Zhang2024_Spectrum_Transformer_Attention_Wideband_Detector.pdf' },
  { key: 'uvaydov2024stitching', doi: '10.1109/INFOCOM52122.2024.10621332', arnumber: '10621332', cat: 'spectrum_sensing', fname: 'Uvaydov2024_Stitching_Spectrum_Semantic_Segmentation.pdf' },
  { key: 'behura2020wistid', doi: '10.1109/TCCN.2020.2985375', arnumber: '9056789', cat: 'spectrum_sensing', fname: 'Behura2020_WiST_ID_Wireless_Standard_Technology_Identification.pdf' },
  { key: 'ke2022realtime', doi: '10.1109/TWC.2021.3095855', arnumber: '9487492', cat: 'spectrum_sensing', fname: 'Ke2022_Real-Time_Radio_Technology_Modulation_Classification_LSTM.pdf' },

  // === Signal Classification (3) ===
  { key: 'rajendran2018lowcost', doi: '10.1109/TCCN.2018.2835460', arnumber: '8357902', cat: 'signal_classification', fname: 'Rajendran2018_Deep_Learning_Wireless_Signal_Classification_Distributed_Sensors.pdf' },
  { key: 'qiu2024deepsig', doi: '10.1109/TWC.2023.3281896', arnumber: '10146312', cat: 'signal_classification', fname: 'Qiu2024_DeepSIG_Hybrid_Heterogeneous_Deep_Learning_Radio_Signal_Classification.pdf' },
  { key: 'restuccia2021deepfir', doi: '10.1109/TWC.2021.3089878', arnumber: '9470953', cat: 'signal_classification', fname: 'Restuccia2021_DeepFIR_Channel-Robust_Physical-Layer_Deep_Learning.pdf' },

  // === RFFI Identification (5) ===
  { key: 'shen2021lorajsac', doi: '10.1109/JSAC.2021.3087250', arnumber: '9448147', cat: 'rffi_identification', fname: 'Shen2021_RFFI_LoRa_Deep_Learning_JSAC.pdf' },
  { key: 'shen2021lorainfocom', doi: '10.1109/INFOCOM42981.2021.9488793', arnumber: '9488793', cat: 'rffi_identification', fname: 'Shen2021_RFFI_LoRa_Spectrogram_CNN_INFOCOM.pdf' },
  { key: 'he2023rffihtvd', doi: '10.1109/TWC.2023.3245070', arnumber: '10050441', cat: 'rffi_identification', fname: 'He2023_RFFI_Hybrid_Time-Varying_Distortions.pdf' },
  { key: 'alshawabka2020exposing', doi: '10.1109/INFOCOM41043.2020.9155259', arnumber: '9155259', cat: 'rffi_identification', fname: 'Al-Shawabka2020_Exposing_Fingerprint_Impact_Wireless_Channel.pdf' },
  { key: 'sankhe2020noradio', doi: '10.1109/TCCN.2019.2949308', arnumber: '8882379', cat: 'rffi_identification', fname: 'Sankhe2020_No_Radio_Left_Behind_Radio_Fingerprinting_Deep_Learning.pdf' },
];

const BASE_DIR = path.resolve(__dirname, 'downloaded_papers');

async function downloadPaper(context, paper, idx) {
  const outDir = path.join(BASE_DIR, paper.cat);
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, paper.fname);

  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 10000) {
    console.log(`[${idx + 1}/15] SKIP (exists, ${(fs.statSync(outPath).size / 1024).toFixed(0)}KB): ${paper.fname}`);
    return true;
  }

  console.log(`\n[${idx + 1}/15] ${paper.fname}`);
  console.log(`  DOI: ${paper.doi} | Article #: ${paper.arnumber}`);

  const stampUrl = `https://ieeexplore.ieee.org/stampPDF/getPDF.jsp?tp=&arnumber=${paper.arnumber}`;

  try {
    console.log(`  -> Downloading from IEEE stamp URL...`);
    const resp = await context.request.get(stampUrl, {
      timeout: 180000,  // 3 minutes per paper
      maxRedirects: 10
    });

    if (!resp.ok()) {
      console.log(`  ✗ HTTP ${resp.status()}: ${resp.statusText()}`);
      return false;
    }

    const contentType = resp.headers()['content-type'] || '';
    const body = await resp.body();

    // Verify it's actually a PDF
    if (body.length < 10000) {
      console.log(`  ✗ Response too small (${body.length} bytes), probably error page`);
      return false;
    }

    const header = body.slice(0, 5).toString();
    if (header !== '%PDF-' && !contentType.includes('pdf')) {
      console.log(`  ✗ Not a PDF (header: ${header}, content-type: ${contentType})`);
      return false;
    }

    fs.writeFileSync(outPath, body);
    const sizeKB = (body.length / 1024).toFixed(0);
    console.log(`  ✓ SUCCESS (${sizeKB} KB): ${paper.fname}`);
    return true;

  } catch (err) {
    console.log(`  ✗ ERROR: ${err.message}`);
    return false;
  }
}

(async () => {
  console.log('=== IEEE Paper Downloader ===');
  console.log('Connecting to Chrome on port 9222...');

  const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
  console.log('Connected to Chrome!');

  const context = browser.contexts()[0];

  let success = 0;
  let failed = 0;
  const failedList = [];

  for (let i = 0; i < papers.length; i++) {
    const ok = await downloadPaper(context, papers[i], i);
    if (ok) success++;
    else {
      failed++;
      failedList.push(papers[i].key);
    }
    // Small delay between downloads
    if (i < papers.length - 1) {
      await new Promise(r => setTimeout(r, 3000));
    }
  }

  console.log(`\n${'='.repeat(60)}`);
  console.log(`FINAL: ${success} downloaded, ${failed} failed out of ${papers.length} total`);
  if (failedList.length > 0) {
    console.log(`Failed papers:`);
    failedList.forEach(k => console.log(`  - ${k}`));
  }
  console.log(`\nPapers saved to: ${BASE_DIR}`);
})();
