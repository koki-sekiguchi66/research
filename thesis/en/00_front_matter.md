# Master's Thesis — Provisional Complete Draft v0.1 (English) — Front Matter

> **About this draft**: This draft combines the data measured up to 4 December 2026 with *predicted* results of the experiments still to be performed (700 °C aging series of the coarse-grained material, DSC measurement of $M_s$, EBSD after interrupted tensile tests, laboratory XRD, TEM, and re-analysis of the SPring-8 data). Every number is tagged [MEAS] (measured in this study), [LIT] (literature), [CALC] (calculated/estimated) or [PRED] (predicted; must be replaced after the experiment — see the [prediction ledger](../predictions_ledger.md)). Figures are represented by boxes (tables) with a text description. See [thesis/README.md](../README.md) for the conventions and the update procedure. The Japanese version is in [../ja/](../ja/00_front_matter.md).

---

<div align="center">

**Master's Thesis, Academic Year 2026**

**Effect of VC Precipitation State on Deformation-Induced Martensitic Transformation<br>in a V-Added Fe-24Ni-0.5C Metastable Austenitic Steel**

Department of Materials Science and Engineering, Graduate School of Engineering, Kyoto University<br>Laboratory of Structural Materials Science

Supervisor: Prof. Nobuhiro Tsuji

Kouki Sekiguchi

Submitted February 2027 [to be filled: date]

</div>

---

## Abstract

Metastable austenitic steels exhibit an excellent combination of strength and ductility because the deformation-induced martensitic transformation (DIMT) of austenite ($\gamma$) to martensite ($\alpha'$) maintains a high work-hardening rate during deformation. However, the yield strength of the austenite matrix is low, and strengthening the matrix remains a challenge. Precipitation hardening is a promising approach, but carbide precipitation has two opposing effects at the same time: a *chemical effect*, in which carbon is removed from the matrix and the austenite is destabilized, and a *mechanical effect*, in which the strengthened matrix resists the transformation. No study has separated these two effects of precipitates on DIMT in a metastable austenite.

In this study, an Fe-24.01Ni-0.490C-0.731V (mass%) steel was used. Its composition was designed so that the matrix becomes Fe-24Ni-0.32C when all V precipitates as stoichiometric VC. The effect of the VC precipitation state on DIMT and on the strength–ductility balance was investigated.

First, it was shown that no annealing condition gives a fine-grained microstructure in which VC is completely dissolved. Below the VC solvus (about 1210 °C), VC pins the grain boundaries and the grains remain fine. Because cast V segregation bands shift the local solvus by about 62 °C, annealing at 1125–1230 °C produces a non-uniform bimodal microstructure. Two microstructure series were therefore prepared and aged at 700 °C: a fine-grained material containing VC (90 % cold rolling + annealing at 1100 °C, grain size about 6 µm) and a coarse-grained material in which VC was almost fully dissolved (80 % cold rolling + 1250 °C for 2 min, grain size about 85 µm).

In the fine-grained material, aging at 700 °C for 600 min produced additional fine VC without changing the grain size. From the austenite lattice parameter measured by transmission XRD at SPring-8 and a calibration line for V-free Fe-24Ni-C alloys, the matrix carbon content was estimated to decrease from 0.42 to 0.31 mass%. Aging increased the yield strength only slightly, from 340 to 380 MPa, whereas the tensile strength increased markedly, from 770 to 910 MPa. In-situ XRD showed that DIMT in the aged material started at a strain similar to that in a V-free Fe-24Ni-0.3C steel and that the amount of transformation was also similar up to a true strain of 0.4, but the acceleration of the transformation at large strains was absent.

In the coarse-grained material, the unaged specimens fractured at a nominal stress of 610–670 MPa before DIMT started. With 700 °C aging, the yield strength reached its maximum of about 500 MPa at peak aging (300 min) [PRED], whereas $M_s$ measured by DSC and the tensile strength increased monotonically with aging time [PRED]. $M_s$ was up to about 12 K lower than the value predicted from the matrix carbon content, and the difference was largest in the peak-aged material, which had the largest precipitation strengthening [PRED].

These results indicate the following. The change in $M_s$ is mainly due to the decrease in matrix carbon (chemical effect), but mechanical stabilization by VC also appears, with about half the magnitude of the chemical effect at peak aging. The onset stress of DIMT was described by a single relation with the measured $M_s$ for both the fine- and coarse-grained materials. In addition, VC suppressed the self-accelerating transformation at the later stage of deformation, suggesting a mechanical effect specific to DIMT that is not captured by $M_s$. Furthermore, the early fracture of the unaged coarse-grained material and the recovery of ductility by aging were explained in a unified way by comparing the DIMT onset stress with the plastic instability stress.

**Keywords**: metastable austenitic steel, deformation-induced martensitic transformation, vanadium carbide, aging, martensite start temperature, synchrotron X-ray diffraction

---

## Contents

- [Front matter (abstract, nomenclature, sample designation)](./00_front_matter.md)
- [Chapter 1 Introduction](./01_introduction.md)
  - 1.1 Background / 1.2 Deformation-induced martensitic transformation / 1.3 Factors controlling austenite stability / 1.4 Precipitates and martensitic transformation / 1.5 V as the carbide-forming element and alloy design / 1.6 Open questions / 1.7 Objective and outline
- [Chapter 2 Experimental Procedure](./02_methods.md)
  - 2.1 Material / 2.2 Thermomechanical processing / 2.3 Thermodynamic calculation / 2.4 Specimen preparation and microstructure observation / 2.5 Hardness test / 2.6 Tensile and interrupted tests / 2.7 Synchrotron XRD at SPring-8 / 2.8 Estimation of the matrix carbon content / 2.9 Laboratory XRD / 2.10 DSC measurement of $M_s$
- [Chapter 3 Constraints on VC Dissolution and Control of the Recrystallized Microstructure](./03_process_constraint.md)
- [Chapter 4 Aging and DIMT in the Fine-Grained Microstructure Containing VC](./04_fine_grained.md)
- [Chapter 5 Aging Precipitation and DIMT in the Coarse-Grained Microstructure with Dissolved VC](./05_coarse_grained.md)
- [Chapter 6 General Discussion](./06_discussion.md)
- [Chapter 7 Conclusions](./07_conclusions.md)
- [Acknowledgements and References](./08_references.md)

---

## Nomenclature

| Symbol / abbreviation | Meaning |
| :--- | :--- |
| $\gamma$, $\alpha'$ | Austenite (FCC), martensite (BCC/BCT) |
| DIMT | Deformation-induced martensitic transformation |
| TRIP | Transformation-induced plasticity (the improvement in strength and ductility resulting from DIMT) |
| $M_s$ | Martensite start temperature on cooling (measured by DSC in this study) |
| $M_s^\sigma$, $M_d$ | Upper temperature of stress-assisted transformation; upper temperature of deformation-induced transformation |
| $f_{\alpha'}$ | Martensite volume fraction (XRD) or area fraction (EBSD) |
| $f_{\text{VC}}$ | VC volume fraction |
| $C_\text{m}$ | Carbon content in solid solution in the $\gamma$ matrix (mass%) |
| $a_\gamma$ | Lattice parameter of $\gamma$ |
| $\sigma$, $\varepsilon$ / $s$, $e$ | True stress, true strain / nominal stress, nominal strain |
| $\theta$ | Work-hardening rate $d\sigma/d\varepsilon$ |
| YS, UTS, UE | 0.2 % proof stress, ultimate tensile strength, uniform elongation (nominal strain up to the Considère condition $\theta=\sigma$) |
| $\sigma_\text{onset}$ | True stress at the onset of DIMT (stress at which $f_{\alpha'} \ge 0.02$ by EBSD, or at which $\alpha'$ is detected by in-situ XRD) |
| $\sigma_\text{instab}$ | True stress at which non-transforming $\gamma$ reaches plastic instability ($\theta=\sigma$) |
| $\Delta\sigma_\text{ppt}$, $\Delta\sigma_\text{ss}$ | Precipitation strengthening; change in solid-solution strengthening due to the loss of dissolved carbon |
| ECD | Equivalent circle diameter (grain size: HAGB $\ge 15^\circ$, Σ3 annealing twin boundaries excluded, number average) |
| HAGB | High-angle grain boundary (misorientation $\ge 15^\circ$) |
| CR | Cold rolling (reduction) |
| BSE, EBSD, DIC | Backscattered electron imaging, electron backscatter diffraction, digital image correlation |
| DSC | Differential scanning calorimetry |

## Sample designation

| Code | Processing | Main purpose |
| :--- | :--- | :--- |
| ST | Solution treated at 1250 °C for 30 min, water quenched | Reference (VC dissolved, grain size 150–300 µm); aging-hardening curves |
| FG900-0 / FG1000-0 / FG1100-0 | ST → 90 % CR → 900 / 1000 / 1100 °C for 10 min | Fine-grained material containing VC (as annealed) |
| FG*T*-A*t* | As above → 700 °C for *t* min (*t* = 100, 300, 600) | Aged fine-grained material |
| CG-0 | As received → 80 % CR → 1250 °C for 2 min | Coarse-grained material with VC almost fully dissolved (as annealed) |
| CG-A*t* | CG-0 → 700 °C for *t* min (*t* = 100, 300, 600; 1200 for DSC and XRD only) | Aged coarse-grained material |
| Kang 0 %CR | V-free Fe-24Ni-0.3C, recrystallized (grain size about 8 µm) [9] | Reference for DIMT behavior |

- Reference numbers in the text correspond to [08_references.md](./08_references.md).
