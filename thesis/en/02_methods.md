# Chapter 2 Experimental Procedure

## 2.1 Material

The material was a plate about 10 mm thick produced by vacuum induction melting of a 30 kg ingot, hot forging and hot rolling (manufactured by Nippon Steel Technology Co., Ltd.). Hot rolling was performed in seven passes after holding at 1150 °C for 2 h (finishing at about 909 °C); no high-temperature homogenization was applied. The chemical composition is listed in Table 2.1. The O and N contents are extremely low, so oxides and VN hardly form.

**Table 2.1** Chemical composition of the material and the matrix composition when all V precipitates as VC [CALC].

| | Fe | Ni | C | V | Mn | O | N |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Measured (mass%) [MEAS] | Bal. | 24.01 | 0.490 | 0.731 | 0.04 | 0.002 | 0.0013 |
| Measured (at%) [CALC] | Bal. | 22.69 | 2.262 | 0.795 | 0.040 | 0.007 | 0.005 |
| Matrix after complete V precipitation (mass%) [CALC] | Bal. | 24.23 | 0.321 | 0 | 0.040 | — | — |

The matrix composition was obtained as follows. When 0.731 g of V in 100 g of alloy precipitates completely as 1:1 VC, $0.731 \times 12.011/50.94 = 0.172$ g of C is consumed and 0.903 g of VC is formed. Dividing the remaining 0.318 g of C by the matrix mass reduced by the VC (99.10 g) gives a matrix carbon content of 0.321 mass%. The corresponding VC volume fraction is 1.26 vol%, using the densities of VC and $\gamma$ (5.77 and 8.08 g/cm³) [CALC]. If VC is carbon-deficient (e.g., VC$_{0.88}$), slightly more carbon remains in the matrix (0.34 mass%).

## 2.2 Thermomechanical processing

The processing routes are summarized in Figure 2.1.

> **Figure 2.1** Processing routes.
>
> | (a) Fine-grained series (FG) | (b) Coarse-grained series (CG) | (c) Solution-treated material (ST, reference) |
> | :--- | :--- | :--- |
> | As received → 1250 °C × 30 min (Ar), water quench → grind 1 mm from each ND surface → 90 % cold rolling (10 → 1 mm) → 900 / 1000 / 1100 °C × 10 min (plate annealing, water quench) → salt-bath aging at 700 °C for 100 / 300 / 600 min, water quench | As received → 80 % cold rolling (10 → 2 mm) → 1250 °C × 2 min (plate annealing, Ar, water quench) → salt-bath aging at 700 °C for 100 / 300 / 600 min (1200 min for DSC and XRD only), water quench | As received → 1250 °C × 30 min, water quench → salt-bath aging at 500 / 600 / 700 °C for 100–600 min (for hardness) |
> | Temperature–time schematic with labels "VC dissolved", "γ+VC two-phase field", "VC precipitation" | Same | Same |

**Solution treatment.** Specimens were held at 1250 °C for 30 min in Ar and water quenched. To remove the decarburized surface layer (an $\alpha'$ layer of 40–100 µm at the edges), at least 1 mm was ground from each ND surface before cold rolling.

**Cold rolling.** Plates were rolled unidirectionally parallel to the hot-rolling RD to 90 % (1 mm thick) for the fine-grained series and to 80 % (2 mm thick) for the coarse-grained series. Because the former surface layer is elongated and remains at the plate ends, at least 3–5 mm from the TD edges and 10 mm (80 %) or 20 mm (90 %) from both RD ends were discarded.

**Annealing.** Plates (about 1 × 10 × 20 mm or 2 × 15 × 30 mm) were suspended one by one with Pt wire in a vertical tube furnace (Toyo Kagaku Sangyo TG-2250, inner diameter 22 mm), held for the prescribed time and water quenched. Tensile specimens were cut from the annealed plates, because annealing in the specimen shape changes the heating time constant by up to a factor of 1.8 depending on the thickness-to-width ratio, so that the thermal histories of short anneals at 1250 °C would differ (Section 3.1.3).

**Aging.** Plates were aged in a neutral KCl–NaCl salt bath at 700 °C, water quenched and immediately cleaned in warm water and ultrasonically. Several plates were aged simultaneously with gaps of 1–2 mm. After aging, 120–150 µm was ground from each ND surface before tensile specimens were cut by wire electrical discharge machining. Decarburization during salt-bath aging at 700 °C was judged negligible. The decarburization depth estimated from the carbon diffusivity in $\gamma$ [25,26] for an open system (about 100 µm for 10 h) is smaller than the ground thickness, and in a clean neutral salt bath the carbon loss at the surface itself is small (≤ 0.02 mass%) [CALC]. Moreover, the $\alpha'$ previously observed in cross-sections of aged specimens was caused by cooling during electropolishing at −20 to −30 °C: it disappeared when electropolishing was performed at room temperature, and no surface $\alpha'$ was found in TD cross-sections of specimens ground by 150 µm on both sides [MEAS].

The sample designations used in this thesis are listed in Table 2.2.

**Table 2.2** Sample designations and thermomechanical processing used in this thesis.

| Code | Processing | Main purpose |
| :--- | :--- | :--- |
| ST | Solution treated at 1250 °C for 30 min, water quenched | Reference (VC dissolved, grain size 150–300 µm); aging-hardening curves |
| FG900-0 / FG1000-0 / FG1100-0 | ST → 90 % CR → 900 / 1000 / 1100 °C for 10 min | Fine-grained material containing VC (as annealed) |
| FG*T*-A*t* | As above → 700 °C for *t* min (*t* = 100, 300, 600) | Aged fine-grained material |
| CG-0 | As received → 80 % CR → 1250 °C for 2 min | Coarse-grained material with VC almost fully dissolved (as annealed) |
| CG-A*t* | CG-0 → 700 °C for *t* min (*t* = 100, 300, 600; 1200 for DSC and XRD only) | Aged coarse-grained material |
| Kang 0 %CR | V-free Fe-24Ni-0.3C, recrystallized (grain size about 8 µm) [12] | Reference for DIMT behavior |

## 2.3 Thermodynamic calculation

The equilibrium between $\gamma$ (FCC_A1) and VC (FCC_A1#2) was calculated with the Property Diagram module of Thermo-Calc (database TCFE12) [27]. At equilibrium the alloy enters a three-phase field containing graphite below about 700–780 °C, but graphite does not nucleate within the experimental time scale (confirmed in Section 3.2.4). The metastable $\gamma$ + VC equilibrium was therefore calculated with the GRAPHITE and BCC_A2 phases suspended. Mole fractions were converted to volume fractions using the molar volumes.

## 2.4 Specimen preparation and microstructure observation

**Polishing.** After mechanical grinding with SiC paper to #4000, specimens were finished according to the purpose. Vibration polishing with colloidal silica (OPS) was used for BSE observation of VC, hardness near edges and EBSD of aged specimens, because electropolishing preferentially dissolves VC and rounds the edges. Electropolishing in 8–10 % perchloric acid–methanol at room temperature (18–20 V, 20 s) was used for grain-size measurement by EBSD and for hardness. Because electropolishing an aged specimen at low temperature (−20 °C) produces $\alpha'$ by cooling (Section 3.3.5), all electropolishing was performed at room temperature.

**SEM-BSE.** VC was observed in the compositional mode at an accelerating voltage of 10 kV and a working distance of 10 mm. Under this condition the escape depth of backscattered electrons is 150–250 nm, and the smallest identifiable VC diameter is about 30–50 nm. The area fraction and equivalent circle diameter of the precipitates were measured with ImageJ. Because particles within the escape depth are projected onto the image, the area fraction of 100 nm-class VC is about 1.5–1.6 times the volume fraction [28] [CALC]. In addition, the distribution of precipitates before deformation was observed in several fields per condition in high-resolution BSE images taken at 5–7 kV, a working distance of 4–8 mm and a small probe current (about 0.7 nA) with frame integration. Under this condition, the diameter can be measured down to about 30 nm, and particles of 20–30 nm can only be detected. Smaller VC cannot be evaluated by BSE.

**EBSD.** Measurements were performed at 15–20 kV and analyzed with TSL OIM Analysis. The grain size was defined as the number-averaged equivalent circle diameter of regions bounded by high-angle boundaries (≥ 15°), with Σ3 annealing twin boundaries ($\langle111\rangle/60°$, tolerance 5°) excluded from the grain boundaries (the same definition as Mao et al. [4] and Chen et al. [24]). The step size was 0.05–0.2 µm for the fine-grained materials (several fields of at least 200 × 200 µm for the 1100 °C material) and 2–5 µm for the coarse-grained materials. After tensile testing, $\alpha'$ was measured on a surface (ND plane) cut from the uniformly deformed part of the gauge section and ground to the mid-thickness. For the fine-grained materials, at least three fields of 50 × 50 µm (about 70 grains) were measured per specimen with a step of 0.05–0.1 µm, and $f_{\alpha'}$ is given as the average of the fields. For the coarse-grained materials, a high-magnification field covers only part of one grain and DIMT depends strongly on grain orientation; $f_{\alpha'}$ was therefore measured with a step of 0.2–0.3 µm on a wide field (about 400 µm square) containing at least 30 grains, and high-magnification measurements with a step of 0.05–0.1 µm were used to observe the morphology and nucleation sites of $\alpha'$ and shear bands in selected grains. The fraction of unindexed points was always reported, and the grip section of the same specimen was prepared in the same way to confirm the absence of polishing-induced $\alpha'$. For the fine-grained materials, the same field was imaged by BSE before the EBSD measurement to examine the spatial relation between the coarse VC remaining from annealing and $\alpha'$. Because the spatial resolution of EBSD (several tens of nanometres) cannot resolve individual fine VC formed during aging, the relation between VC and $\alpha'$ was evaluated as a comparison between aging conditions, except for the coarse VC visible by BSE.

**TEM.** Undeformed CG-A300 and CG-A600 were observed by transmission electron microscopy [to be filled: instrument and accelerating voltage]. The size distribution and number density of VC were measured on carbon extraction replicas; the orientation relationship with the matrix, coherency strain contrast and the Fe and Ni contents of VC (STEM-EDS) were examined on thin foils. To avoid $\alpha'$ formation during low-temperature electropolishing, thin foils were prepared at room temperature by focused ion beam (FIB) milling, with final milling at 5 kV or lower, from undeformed parts with the same heat treatment (e.g. the mid-thickness of the grip section of a tensile specimen) [to be filled: FIB instrument]. Two conditions of the same series were chosen so that the preparation and imaging conditions were identical and the differences in particle size and number density between aging stages could be compared. The VC newly precipitated by aging the fine-grained material was evaluated from high-resolution BSE images and the strengthening (Section 4.2.1).

## 2.5 Hardness test

Vickers hardness (load 9.8 N, dwell 10 s, HV1) was measured at least ten times per condition at the center of specimens (at least 2.5 $d$ from the edges) that had been mechanically polished flat in a holder and electropolished at room temperature. Error bars show the sample standard deviation.

## 2.6 Tensile and interrupted tests

**Specimens.** Flat specimens with a gauge length of 7.5 mm were used. The cross-section was 1 × 2 mm (ND × TD) for the fine-grained materials, 2 × 2 mm for the coarse-grained materials [to be verified: cross-section of the aged CG specimens], and about 0.5 mm thick and 1 mm wide for SPring-8. The tensile direction was RD. Because the shape ratio $L_0/\sqrt{A_0}$ differed between conditions, ductility was compared by the uniform elongation (UE), not by the total elongation.

**Test conditions.** Tests were performed at room temperature at an initial strain rate of $8.3\times10^{-4}$ s$^{-1}$. To remove the apparent initial plateau caused by seating in the grips, a preload equivalent to 150 MPa was applied and released to 20–30 MPa, and only the displacement was zeroed before the test. Strain was obtained from a virtual extensometer by DIC (VIC-2D) analysis of a random pattern on the specimen surface.

**Work-hardening rate.** Nominal stress–strain data were converted to true stress–strain, resampled at equal strain intervals of 0.001, and differentiated by central differences (window 0.04) to obtain $\theta$. Smoothing was applied only once, because double smoothing distorts the shape of the peaks.

**Interrupted tests.** To compare $\alpha'$ at the same strain, FG1100-0 and FG1100-A600 were interrupted at true strains of $\varepsilon$ = 0.30 and 0.45 (the range in which the difference from the V-free steel appears, Section 4.3), and CG-A300 and CG-A600 at $\varepsilon$ = 0.20 [to be verified: strain chosen from the work-hardening curves]; the true stress at interruption was recorded. These specimens and the uniformly deformed parts of the fractured specimens of all conditions were measured by EBSD [to be verified: number of specimens].

The onset stress of DIMT, $\sigma_\text{onset}$, was defined as the true stress at which $\alpha'$ was first detected by in-situ XRD (FG1100-A600) or, for conditions without in-situ XRD, the true stress at which the work-hardening rate $\theta$ starts to rise; the presence of $\alpha'$ was confirmed by EBSD of interrupted specimens. Because the interruption strains are limited to a few points, the onset stress was not determined from EBSD alone. The true stress at which untransformed $\gamma$ reaches the plastic instability condition ($\theta = \sigma$) was denoted $\sigma_\text{instab}$.

## 2.7 Synchrotron XRD at SPring-8

At BL13XU of SPring-8, synchrotron X-rays of 30 keV (wavelength $\lambda$ = 0.413278 Å) were transmitted through the specimen in the thickness direction, and part of the Debye–Scherrer rings was recorded with the one-dimensional detector MYTHEN (camera length about 0.72 m). The angle was calibrated with a CeO$_2$ standard. The specimens were FG1100-0 and FG1100-A600.

**Static measurements.** Long-exposure measurements before tensile loading were used to identify the precipitates and to determine the lattice parameter of $\gamma$. Nine $\gamma$ reflections (111–422) were fitted with pseudo-Voigt functions, and the lattice parameter that best satisfied Bragg's law for all peak positions was obtained by least squares.

**In-situ tensile tests.** Diffraction patterns were recorded every 1 s during loading with a small tensile machine. Strain was obtained by DIC of images taken simultaneously. The $\alpha'$ fraction was obtained by the direct comparison method:

$$f_{\alpha'} = \frac{\sum_j w_j I_j^{\alpha'}/R_j^{\alpha'}}{\sum_j w_j I_j^{\alpha'}/R_j^{\alpha'} + \sum_i w_i I_i^{\gamma}/R_i^{\gamma}} \tag{2.1}$$

where $I$ is the integrated intensity and $R$ is the theoretical intensity calculated from the structure factor, multiplicity, Lorentz-polarization factor and temperature factor. Atomic scattering factors were calculated with the Cromer–Mann coefficients. The reflections used were $\gamma${111, 200, 220, 311} and $\alpha'${110, 211}. The specimen had a strong fiber texture, and $I/R$ differed by up to a factor of about 560 between reflections of the same phase, so that $f_{\alpha'}$ depends strongly on the choice of reflections [MEAS]. A weighting method was therefore adopted in which the weight $w$ is the fraction of the unit sphere occupied by the equivalent poles of each reflection family (convention C: $\gamma$ 111/200/220/311 = 0.169/0.091/0.264/0.476, $\alpha'$ 110/211 = 0.270/0.730) [CALC] [29,30]. For comparison, the values with equal weights (convention A) and with the previous laboratory convention (convention B: $\gamma${111, 200, 311}/$\alpha'${110, 211, 200}, with $\alpha'$200 included in the denominator with zero intensity) are also given.

## 2.8 Estimation of the matrix carbon content

The change in the matrix carbon content upon aging was obtained in three steps without assuming thermodynamic equilibrium (Figure 2.2).

1. **Matrix carbon of the aged material.** The lattice parameter of the aged material was almost identical to that of the V-free Fe-24Ni-0.3C alloy, and nearly all V precipitates at 700 °C. The matrix carbon of the aged material was therefore set to 0.31 mass% by mass balance (0.30–0.32 for VC$_{0.88}$ to VC$_{1.0}$).
2. **Carbon loss upon aging.** The difference in lattice parameter $\Delta a$ before and after aging was divided by the coefficient $k_\text{eff} = k_\text{C} + 4.24\,k_\text{V} \approx 0.040$ Å/mass%, which accounts for the simultaneous 1:1 removal of C and V, to obtain $\Delta C$. $k_\text{C}$ = 0.0322 Å/mass% is the slope of the calibration line $a$ [Å] = 3.5793 + 0.0322[C] of four V-free Fe-24Ni-xC alloys of our laboratory (0.3, 0.5, 0.6 and 1.0C) [MEAS], which agrees with 0.033 in the Dyson–Holmes equation [31]. In the Dyson–Holmes equation, the carbon coefficient is based on measurements of Fe–C alloys [32], and the coefficients of substitutional elements on a regression of Cr–Ni austenitic steels. $k_\text{V}$ = 0.0018 Å/mass% is the value of the Dyson–Holmes equation [LIT]. Because a difference is taken, the Fe and Ni terms and any offset of the absolute lattice parameter between measurement systems cancel out.
3. **Matrix carbon of the annealed material.** Obtained as the sum of 1 and 2.

> **Figure 2.2** Three-step estimation of the matrix carbon content.
>
> | (a) Lattice-parameter calibration of V-free Fe-24Ni-xC alloys | (b) Procedure |
> | :--- | :--- |
> | Horizontal axis: C (mass%) 0.2–1.1; vertical axis: $a_\gamma$ (Å). Four laboratory data (0.3C: 3.588, 0.5C: 3.599, 0.6C: 3.596, 1.0C: 3.6117 Å) and the regression line $a = 3.5793 + 0.0322$C. Dyson–Holmes equation (slope 0.033, intercept 0.006 Å lower) as a dashed line | ① $a_\gamma$ of aged material ≈ V-free 0.3C → mass balance gives $C_\text{m}$ = 0.31 → ② $\Delta a / k_\text{eff} = \Delta C$ → ③ $C_\text{m}$ of annealed material = ① + ② |

## 2.9 Laboratory XRD

The matrix lattice parameter of the coarse-grained series was measured with a laboratory X-ray diffractometer [to be filled: instrument and radiation]. To remove the compressive residual-stress layer introduced by mechanical polishing (elastic strain of about $10^{-3}$, comparable to the $\Delta a/a$ to be measured), electropolishing at room temperature was repeated two or three times to remove at least 10–20 µm from the surface. To compensate for the poor grain statistics of the coarse grains, the specimen was rotated; Si powder was applied as an internal standard, and the lattice parameter was obtained by extrapolation with the Nelson–Riley function. The matrix carbon content was obtained from the difference from CG-0 using the same $k_\text{eff}$ as in Section 2.8.

## 2.10 DSC measurement of $M_s$

Specimens were cooled from room temperature to −150 °C at 1 °C/min [to be verified: same condition as Nakatani and Mao] with a differential scanning calorimeter [to be filled: instrument], and the onset temperature of the first exothermic peak was taken as $M_s$ (the same definition as Mao et al. [4]). Specimens of about 2 × 2 × 1 mm (20–40 mg) were used, and at least three specimens were measured per condition. Because $M_s$ is determined by the most potent nucleation site, the scatter may be large in coarse-grained materials; the mean and the range are therefore given.

## 2.11 Samples and evaluations

**Table 2.3** Evaluations performed for each sample (○: performed; —: not performed) [to be filled: ◎ = to be done; reported as predicted values].

| Sample | Microstructure (EBSD/BSE) | Hardness | Tensile | Interrupted / post-fracture EBSD | SPring-8 XRD | Laboratory XRD | DSC $M_s$ | TEM |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ST | ○ | ○ (aging curves) | ○ | — | — | — | — | — |
| FG900-0 / A100–A600 | ○ | — | ○ | ○ (fracture only) | — | — | — | — |
| FG1000-0 / A100–A600 | ○ | — | ○ (A300 retest ◎) | ○ (fracture only) | — | — | — | — |
| FG1100-0 | ○ | — | ○ | ◎ | ○ (early fracture) | — | ◎ | — |
| FG1100-A100 / A300 | ○ | — | ○ | — | — | — | — | — |
| FG1100-A600 | ○ | — | ○ | ◎ | ○ | — | ◎ | — |
| CG-0 | ○ | ◎ | ○ | ◎ (fracture only) | — | ◎ | ◎ | — |
| CG-A100 | ◎ | ◎ | ◎ | ◎ (fracture only) | — | ◎ | ◎ | — |
| CG-A300 | ◎ | ◎ | ◎ | ◎ | — | ◎ | ◎ | ◎ |
| CG-A600 | ◎ | ◎ | ◎ | ◎ | — | ◎ | ◎ | ◎ |
| CG-A1200 | — | ◎ | — | — | — | ◎ | ◎ | — |
