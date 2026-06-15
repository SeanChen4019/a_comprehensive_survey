# Task-Oriented Literature Screening

This folder records a task-oriented screening of top-venue papers for the spectrum-data-representation survey.

Scope requested by the author:

- Tasks: spectrum sensing, signal/wireless-technology classification, and RFFI.
- Allowed venues only: IEEE TWC, IEEE TCCN, IEEE JSAC, IEEE TCOM, IEEE Wireless Communications, IEEE ICCC, IEEE ICC, IEEE GLOBECOM, and IEEE INFOCOM.
- Screening criterion: each paper should clearly support the chain of representation, reported performance, and boundary condition.

Files:

- `task_oriented_top_venue_screening.md`: Chinese screening notes and writing recommendations.
- `candidate_references.bib`: BibTeX entries for papers that can be considered for the manuscript.

Main conclusion:

The AMC part is currently better supported than the other tasks. For the next revision, the non-AMC parts should be rebuilt around a small number of papers that directly compare or justify spectrum data representations. Spectrum sensing can be organized around raw I/Q, PSD, covariance matrix, and spectrogram/semantic segmentation. Wireless technology classification can be organized around Stockwell time-frequency images, amplitude-phase sequences, averaged FFT/PSD sequences, and I/Q-level segmentation. RFFI should be organized around spectrogram versus I/Q/FFT, distortion-aware SQ features, channel/equalized I/Q boundaries, and hardware-impairment-oriented I/Q learning.
