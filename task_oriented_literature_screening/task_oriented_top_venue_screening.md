# 按频谱分析任务筛选的顶会顶刊论文

本文件只保留 TWC、TCCN、JSAC、TCOM、IEEE Wireless Communications、ICCC、ICC、GLOBECOM、INFOCOM 范围内的论文。筛选标准不是“主题相关”即可，而是论文必须能支撑本文的核心链条：某类频谱数据表示被采用或比较，性能结果被报告，适用边界或失效条件可以被提炼。

## 1. Spectrum Sensing

| 优先级 | 论文 | Venue | 数据表示 | 关键结果 | 可提炼的边界 | 建议 |
| --- | --- | --- | --- | --- | --- | --- |
| 主用 | Lees et al., "Deep Learning Classification of 3.5-GHz Band Spectrograms With Applications to Spectrum Sensing" | IEEE TCCN, 2019 | 3.5 GHz band spectrogram, energy aggregation, middle-bin extraction, CNN/SVM/LSTM detectors | CNN-3 在 Test Set A 上 ROC-AUC 为 0.997，FROC-AUC 为 0.997。CNN-3 的单样本检测时间为 1.89 ms，比 SVM 和 Inception-v1 更低 | Spectrogram 降低 I/Q 存储和硬件成本，但无法分析可控 SNR 边界。真实标注存在人工标签和场景偏差。强干扰和 OOBE 会改变误警行为 | 非常适合替换/补强频谱感知部分。可用于说明 spectrogram 是成本友好的 sensing 表示，但其边界是分辨率、标签、干扰和 SNR 可控性 |
| 主用 | Liu et al., "Deep CM-CNN for Spectrum Sensing in Cognitive Radio" | IEEE JSAC, 2019 | Sample covariance matrix (CM) + CNN, DNN-LRT | 在 SNR = -18 dB 时，报道 detection probability 96.7% 和 false alarm probability 1.9% | CM 强调相关结构并压缩原始波形，但需要可靠的协方差估计。样本数、天线/观测结构和训练条件会影响稳定性 | 适合作为“统计相关表示”在 sensing 中的代表。它比一般能量特征更贴合低 SNR 检测 |
| 主用 | Uvaydov et al., "DeepSense" | IEEE INFOCOM, 2021 | Unprocessed baseband I/Q samples | FPGA latency 可低至 0.61 ms，precision 约 98%，recall 约 97% | I/Q 保留原始信息并减少预处理，但低 SNR、重叠信道和真实大规模数据会影响泛化。系统时延成为性能边界的一部分 | 保留。它可以与 PSD/spectrogram 形成对照，说明 sensing 不只看准确率，还要看实时硬件约束 |
| 主用 | Zhang et al., "Spectrum Transformer" | IEEE TWC, 2024 | Wideband PSD segments | Transformer 可学习带内谱特征和跨带占用相关。模型复杂度显著低于 full DeepSense，并在小数据宽带场景优于 CNN | PSD 压缩相位和瞬态信息，但保留能量分布与频带相关。优势依赖宽带跨带相关，如 power leakage 和 carrier aggregation | 保留。它是 PSD 表示与注意力结构匹配的核心证据 |
| 备选主用 | Uvaydov et al., "Stitching the Spectrum" | IEEE INFOCOM, 2024 | I/Q-level semantic spectrum segmentation with wideband signal stitching | 在 5 种无线协议上 mIoU 为 96.70%，实时 latency 为 2.6 ms。对挑战信号的分割精度比 U-Net 高约 7% | 它不是传统“检测一个信道是否占用”，而是 I/Q 级多信号分类与时频定位。边界在数据拼接是否覆盖真实组合、天线/采样率/无线电变化 | 很适合把 sensing 从 binary occupancy 扩展到 semantic spectrum analysis，但正文要说明任务定义已经从 detection 变为 segmentation |

### Spectrum sensing 的写作建议

这一部分不要只写“PSD 或 I/Q 哪个好”。更专业的组织方式应是：频谱感知的物理证据主要是能量、占用、相关结构和时频位置。Raw I/Q 适合低时延硬件内环。PSD 适合宽带占用与跨带相关。CM 适合低 SNR 下的相关性检验。Spectrogram 适合雷达或非平稳发射的可视化检测。Semantic segmentation 则适合同时完成信号类别与时频位置估计。

## 2. Signal and Wireless Technology Classification

| 优先级 | 论文 | Venue | 数据表示 | 关键结果 | 可提炼的边界 | 建议 |
| --- | --- | --- | --- | --- | --- | --- |
| 主用 | Behura et al., "WiST ID" | IEEE TCCN, 2020 | Stockwell transform time-frequency images | 面向 29 类无线标准技术识别。大规模 synthetic + over-the-air 数据集准确率为 98.91%。在 9 类小数据集和 10 dB SNR 下达到 100% | Stockwell image 保留时频结构，适合无线标准的谱形和时间结构差异。边界是闭集分类、合成样本和真实采集样本的一致性，以及 -10 dB 到 10 dB 的 SNR 区间 | 强烈建议加入。它比泛泛的 modulation classification 更贴近“wireless technology classification” |
| 主用 | Ke and Vikalo, "Real-Time Radio Technology and Modulation Classification via an LSTM Auto-Encoder" | IEEE TWC, 2022 | I/Q or amplitude-phase sequence for modulation classification; PSD data for technology classification; LSTM denoising auto-encoder features | 论文强调自动提取 stable and robust low-dimensional features，并面向低成本平台实时运行。公开摘要报告其优于若干 state-of-the-art 方法 | PSD 适合低成本传感器中的 technology classification。I/Q 或 amplitude-phase 更适合 modulation evidence。边界是计算平台、噪声鲁棒性和实时性 | 建议作为无线技术分类的主用文献之一。它能把“数据表示”和“低成本平台约束”连起来 |
| 主用 | Rajendran et al., "Deep Learning Models for Wireless Signal Classification With Distributed Low-Cost Spectrum Sensors" | IEEE TCCN, 2018 | Time-domain amplitude-phase sequence; averaged magnitude FFT sequence from low-cost sensors | Amplitude-phase LSTM 在 0-20 dB SNR 下平均准确率接近 90%。未训练过的 64-sample 输入仍达到约 75%。论文还研究 averaged magnitude FFT 在 Electrosense 低成本传感器中的分类 | Amplitude-phase 保留调制轨迹，但上行传输成本高。Averaged FFT/PSD 降低传输成本，但会压缩相位和时间细节。量化模型还受低端硬件支持限制 | 建议加入。它直接回答“低成本 spectrum sensor 中应该上传什么表示” |
| 备选主用 | Uvaydov et al., "Stitching the Spectrum" | IEEE INFOCOM, 2024 | I/Q-level segmentation output for class and time-frequency location | 5 种无线协议 mIoU 96.70%，2.6 ms latency | 适合多协议共存和宽带监测，不是传统单段信号分类。需要说明 segmentation 的标签粒度与 classification 不同 | 可以作为“technology classification + localization”的拓展证据 |
| 备选 | Qiu et al., "DeepSIG" | IEEE TWC, 2024 | I/Q sequence, image representation, graph representation, heterogeneous fusion | Fusion 优于单一 sequence/image/graph。few-shot 下增益更明显 | 更偏 radio signal/modulation classification，且与 AMC 重叠较多 | 现有 AMC 部分已经很强。可保留在“multi-representation fusion”处，不建议作为 wireless technology classification 的核心证据 |

### Signal and wireless technology classification 的写作建议

这一部分应当从“标准或技术类别通常表现为带宽、频谱形状、时频占用、帧结构和调制族差异”开始。Stockwell image 和 spectrogram 类表示适合保留时频结构。PSD/averaged FFT 适合低成本分布式监测。Amplitude-phase sequence 适合调制或符号层细节，但通信和存储代价更高。这样写，逻辑会比直接列论文顺很多。

## 3. RFFI

| 优先级 | 论文 | Venue | 数据表示 | 关键结果 | 可提炼的边界 | 建议 |
| --- | --- | --- | --- | --- | --- | --- |
| 主用 | Shen et al., "Radio Frequency Fingerprint Identification for LoRa Using Deep Learning" | IEEE JSAC, 2021 | I/Q, FFT, spectrogram, CFO-assisted hybrid classifier | JSAC 版本是 INFOCOM 2021 工作的期刊扩展。INFOCOM 结果显示 spectrogram-CNN 为 96.44%，I/Q-CNN 为 83.36%，FFT-CNN 为 87.36%；hybrid classifier 后 spectrogram 达 97.61% | Spectrogram 的优势来自 LoRa chirp 的 time-frequency trajectory。CFO 漂移会造成训练/测试分布不一致。没有 CFO 补偿时三种表示均明显退化 | 建议用 JSAC 版本替代或主引 INFOCOM 版本。它是 RFFI 中“表示比较”最清楚的论文 |
| 主用 | He et al., "Radio Frequency Fingerprint Identification With Hybrid Time-Varying Distortions" | IEEE TWC, 2023 | OFDM frequency-domain SQ representation; SCSD/SCMSD preprocessing; RMS/VAR/SKE/KUR statistics | SCSD 在 d=1 时约 80%-86%。SCMSD 在 mu=3 时约 86%-91%。开放 16-device 数据集上约 86.4% | SQ 是由 CFO 校正后的 OFDM 频域信号构造的 quotient relation。它利用相邻子载波上乘性干扰的强相关性抑制 HTVD。边界是 OFDM 信号模型、子载波相关假设和低/中 SNR | 保留并写清楚 SQ 怎么来。它能说明 RFFI 不是只选更丰富表示，而是要抑制信道、残余 CFO 和相位偏移 |
| 主用 | Al-Shawabka et al., "Exposing the Fingerprint" | IEEE INFOCOM, 2020 | Raw I/Q and equalized I/Q | 论文报告无线信道会显著影响识别准确率，例如实验数据中从 85% 降到 9%。Equalized I/Q 可带来最高约 23% 的提升 | 这是 RFFI 的关键边界论文。强信道变化会让模型学到信道而非硬件指纹。Equalization 可以改变可见信息 | 建议加入边界章节。它比泛泛说 channel mismatch 更有说服力 |
| 主用/备选 | Sankhe et al., "No Radio Left Behind" | IEEE TCCN, 2020 | Raw physical-layer I/Q samples; receiver-feedback-induced hardware impairment enhancement | ORACLE 在 16-node USRP X310 testbed 和超过 100 个 COTS WiFi 设备上达到约 99% classification accuracy | 它证明 I/Q 可以承载硬件 impairment，但其强结果依赖 receiver feedback 和可控增强机制。不是单纯“自然接收 I/Q”比较 | 可作为 RFFI 的 I/Q 基线和硬件 impairment 证据。不要用它替代 Shen/He 的表示比较 |
| 备选 | Restuccia et al., "DeepFIR" | IEEE TWC, 2021 | Adaptive FIR-filtered waveform before classification | 对 RFFI 模型准确率分别提升约 35%、50%、58%，在 100-device 数据集上比 SOTA 高约 27% | 它不是传统输入表示比较，而是通过发端 FIR 过滤改变接收波形证据。需要反馈和可控发端处理 | 适合放在 boundary/open issue，而不是作为数据表示主线 |

### RFFI 的写作建议

RFFI 部分应当以“弱硬件指纹与强环境失真之间的竞争”为主线。LoRa 中，spectrogram 更适合 CSS chirp 的时频轨迹。OFDM RFFI 中，SQ 更适合抑制 HTVD。Raw I/Q 能保留硬件非理想性，但在强信道变化下容易暴露环境伪特征。Equalization、CFO compensation、SQ、adaptive filtering 都可以被解释为对输入表示的物理证据重整。

## 4. 对现有正文的替换建议

1. `Spectrum Sensing and Prediction` 建议改名为 `Spectrum Sensing`。频谱预测不属于用户当前指定的三类任务，除非只在 Introduction 中作为背景提一句。
2. `Signal and Wireless Technology Classification` 应加入 WiST ID、Ke and Vikalo、Rajendran et al.，并减少与 AMC 的重复。
3. `RFFI` 应从 Shen/He/Al-Shawabka 三篇形成主链条。Shen 解释 spectrogram 为什么有效，He 解释 SQ 为什么在 HTVD 下有效，Al-Shawabka 解释为什么信道会破坏 RFFI。
4. `DeepSIG` 可继续保留，但更适合放在 AMC 或 representation-fusion 讨论中，不宜承担 wireless technology classification 的主证据。
5. `DeepFIR` 很好，但它是 waveform optimization/filtering，不是典型“数据输入表示比较”。可放入边界或 open issue，避免正文跑题。

## 5. 建议删弱或降级的内容

- 只讨论 spectrum prediction 的论文不建议放在任务章节主线中。
- 只提供高层 survey 而不比较数据表示的论文不适合支撑第三章。
- 非指定 venue 的 RFFI/SEI 论文即使技术相关，也不建议放入主参考链条。
- 对于没有清楚报告 representation-level 对比的论文，只作为背景或边界补充，不作为核心证据。

## 6. 可直接转成英文正文的逻辑骨架

Spectrum sensing:
The required evidence is usually spectrum occupancy, energy distribution, correlation structure, and time-frequency localization. Therefore, raw I/Q, PSD, CM, and spectrogram-like representations expose different sensing evidence. Raw I/Q reduces preprocessing latency. PSD exposes wideband occupancy and inter-band dependence. CM emphasizes correlation statistics for low-SNR detection. Spectrograms and segmentation maps expose non-stationary radar or protocol emissions but introduce windowing and labeling boundaries.

Signal and wireless technology classification:
The required evidence is broader than modulation identity. Wireless technologies differ in bandwidth, spectral shape, temporal occupancy, frame structure, and waveform family. Stockwell or spectrogram images expose time-frequency patterns. PSD and averaged FFT sequences reduce data-transfer cost in distributed sensors. Amplitude-phase sequences preserve modulation-level dynamics but require higher communication and storage budgets.

RFFI:
The required evidence is hardware-induced impairment, not the channel. Representations must preserve transmitter fingerprints while suppressing environmental distortions. Spectrograms are effective when the fingerprint is carried by a task-matched time-frequency trajectory, as in LoRa chirps. SQ features are effective when HTVD can be modeled as multiplicative frequency-domain interference in OFDM. Raw I/Q is informative but vulnerable to channel mismatch unless equalization, compensation, or waveform filtering is applied.
