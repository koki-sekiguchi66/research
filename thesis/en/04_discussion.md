# Chapter 4 Discussion

Based on the results of Chapter 3, this chapter first discusses why a fine-grained microstructure with dissolved VC cannot be obtained in this alloy (Section 4.1). The strengthening mechanisms by aging (Section 4.2), the comparison with the V-free steel (Section 4.3), the chemical and mechanical effects on $M_s$ (Section 4.4), the relationship between the onset of DIMT and $M_s$ (Section 4.5), the difference in the mechanical effect between thermal transformation and DIMT (Section 4.6), and the tensile behavior in terms of the DIMT onset stress and the plastic instability stress (Section 4.7) are then discussed in turn.

## 4.1 Why fine grains with dissolved VC cannot be obtained

No annealing condition gave a uniform microstructure with fine grains (a few µm to about 20 µm) and VC completely dissolved. This results from the following three constraints.

**(1) Pinning is released below the dissolution temperature.** In steels containing a small amount of carbides, grain coarsening starts 40–70 K below the temperature of complete carbide dissolution [22,36]. When part of the particles dissolves and the Zener pinning force [37] weakens, some grains start to grow abnormally [38].

**(2) Grain boundaries migrate much faster than VC dissolves.** Dissolution of VC is controlled by V diffusion. The diffusivity of V in $\gamma$ is small, about $10^{-14}$–$10^{-13}$ m²/s at 1200–1250 °C [39], and dissolving VC of 300 nm in diameter at 1220 °C takes about 130 s, and of 1 µm about 23 min [CALC]. Unpinned boundaries, on the other hand, migrate at several µm per second at 1200–1250 °C, and grains grow from 7 to 50 µm within 8–22 s [CALC]. Therefore, holding above the solvus until VC is fully dissolved always lets the grains grow to several tens of µm or more.

**(3) Variation of the solvus due to solidification segregation.** V and C are enriched in bands by dendritic segregation during casting, and the local solvus varies by about 62 °C (up to about 1270 °C in V-rich bands) [CALC]. The V diffusion distance $\sqrt{D_V t}$ is only 6–7 µm even at 1250 °C for 30 min, much shorter than the band spacing (several tens to 100 µm). Longer holding therefore cannot homogenize the segregation, and annealing at 1210–1230 °C produces a bimodal microstructure in which VC dissolves and grains grow abnormally outside the bands, while undissolved VC keeps the grains fine inside the bands. A uniform microstructure requires at least 1240–1250 °C, above the local solvus of the bands.

> **Figure 4.1** Schematic explanation of why "fine grains with dissolved VC" cannot be obtained.
>
> | Horizontal axis: annealing temperature; vertical axis: grain size (log) |
> | :--- |
> | Regime I (≤ 1100 °C, 1–6 µm, VC present), regime II (1125–1230 °C, bimodal: two lines for fine-grained bands and coarse grains), regime III (≥ 1250 °C, 70–160 µm, VC dissolved). Vertical bands for the solvus outside the segregation bands (about 1210 °C) and the local solvus inside the bands (up to about 1270 °C). Hatch the target region "fine grains + dissolved VC" to show that it cannot be reached |

## 4.2 Strengthening mechanisms by aging

### 4.2.1 Precipitation strengthening in the fine-grained specimens

The yield strength increased by 40 MPa upon aging [MEAS]. A decrease in matrix carbon of 0.11 mass% reduces solid-solution strengthening by about 39 MPa (coefficient 354 MPa/mass% C [40]) [CALC]. Since the grain size did not change, the increase in precipitation strengthening is estimated to be about 80 MPa (= 40 + 39) [CALC]. The volume fraction of newly precipitated VC is about 0.80 vol%; if all of it were dispersed as particles with a mean diameter of 35 nm, the Orowan strengthening would be 108 MPa [CALC: assumed mean diameter]. For a mean diameter of 10 nm it would be 267 MPa, far exceeding the measured value of about 80 MPa. The VC newly precipitated in FG1100 is therefore relatively large (several tens of nm) and of low number density, consistent with the appearance of precipitates smaller than 60 nm in BSE images. The mean diameter of the fine precipitates in the aged material measured in high-resolution BSE images was about 35 nm (20–60 nm) (Section 3.2.3) [PRED], consistent with this estimate. Particles smaller than about 30 nm cannot be evaluated by BSE and were not observed by TEM, so particles of a few nanometres may be present; even so, their amount is small because the strengthening is only about 80 MPa [CALC]. In a fine-grained material with many grain boundaries, heterogeneous nucleation at grain boundaries and existing VC and fast diffusion along them are effective, and the supersaturation is lower than in the coarse-grained material (only about half of the V remains), so a small number of particles grew large.

### 4.2.2 Precipitation strengthening and work hardening in the coarse-grained specimens

**Breakdown of strengthening.** Expressing the increase in yield strength $\Delta$YS as the sum of precipitation strengthening $\Delta\sigma_\text{ppt}$ and the decrease in solid-solution strengthening due to carbon loss, $\Delta\sigma_\text{ss} = -354\,\Delta C_\text{m}$ [40], gives $\Delta\sigma_\text{ppt}$ = 177, 309 and 257 MPa for A100, A300 and A600, respectively [PRED]. The values for A300 and A600 agree with the Orowan strengthening (Gladman type [22]) calculated from the TEM mean diameters (9 and 14 nm) and volume fractions (0.94 and 1.18 vol%) [CALC]. A100 was not observed by TEM, but at the mean diameter estimated from A300 and A600 (about 6 nm), the particles may be sheared by dislocations [CALC].

In the coarse-grained series, microstructural factors other than grain size and VC (existing coarse VC, dislocations) are the same, so the effect of aging can be separated more easily into chemical and mechanical effects. The yield strength showed a hill-shaped change with a maximum at peak aging, following precipitation (Orowan) strengthening. $M_s$, the DIMT onset stress and the tensile strength changed monotonically with aging time, following the matrix carbon content. This difference indicates that, in the same specimens, precipitation strengthening mainly controls the yield strength, while the decrease in matrix carbon mainly controls DIMT and work hardening.

### 4.2.3 Breakdown of the yield strength

Table 4.1 shows the yield strength decomposed as the difference from the Hall–Petch relation of the V-free 0.3C alloy [24]. Solid-solution strengthening coefficients of 354 MPa/mass% for C and 18.5 MPa/mass% for V were used [40] [to be verified against the original source].

**Table 4.1** Breakdown of the yield strength (MPa) [CALC].

| Sample | Hall–Petch [24] | Measured YS | Difference | Dissolved C (vs. 0.3C) | Dissolved V | Precipitation | Residual |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| CG-0 | 144 | 235 | +91 | +67 | +14 | 0 | +10 |
| FG1100-0 | 246 | 340 | +94 | +42 | +7 | +30 (existing VC, 130 nm) | +15 |
| FG1100-A600 | 246 | 380 | +134 | +4 | 0 | +30 + 79 (new VC) | +21 |
| CG-A300 | 144 | 500 [PRED] | +356 | +23 | +3 | +309 (9 nm) | +21 |

The sum of solid-solution and precipitation strengthening roughly explained the difference from the Hall–Petch relation (residuals within ±25 MPa). This decomposition depends on the strengthening coefficients and the superposition assumption and should be taken as a guide only.

## 4.3 Comparison with the V-free Fe-24Ni-0.3C steel

The matrix of the aged material (C ≈ 0.31 mass%) has almost the same composition as Kang's V-free 0.3C alloy [12], and the grain sizes are close (about 6 µm and about 8 µm). $f_{\alpha'}$ at the same true strain was therefore compared (Table 4.2).

**Table 4.2** Comparison of $f_{\alpha'}$ at the same true strain [MEAS + values read from the literature].

| $\varepsilon$ | FG1100-A600 (convention C, XRD) | Kang 0 %CR (XRD) [12] | Mao coarse grain (35 µm, EBSD) [4] | Mao ultrafine grain (0.5 µm, EBSD) [4] |
| :---: | :---: | :---: | :---: | :---: |
| 0.25 | 0.06 | 0.04 | about 0.2 | about 0 |
| 0.30 | 0.10 | 0.07 | about 0.39 | about 0.03 |
| 0.35 | 0.17 | 0.13 | 0.53 | about 0.12 |
| 0.40 | 0.19 | 0.20 | 0.63 | 0.24 |
| 0.45 | 0.28 | 0.34 | 0.69 | 0.27 |
| End of uniform deformation | 0.32 ($\varepsilon$ ≈ 0.49) | 0.43 ($\varepsilon$ ≈ 0.49) | 0.71 | 0.36 ($\varepsilon$ ≈ 0.57) |

For $\varepsilon \le 0.40$, the amounts of transformation in the aged material and in Kang's alloy were almost the same, consistent with their nearly equal matrix carbon contents, i.e., chemical driving forces. The difference appeared at $\varepsilon > 0.40$. In Kang's alloy the transformation accelerated together with a hump in the work-hardening rate (0.20 → 0.43), whereas in the aged material it increased almost linearly and stopped at 0.32. The same trend was obtained with the same set of reflections as Kang (0.285 at $\varepsilon$ = 0.46 and 0.320 at 0.50), so it cannot be explained by the choice of reflections.

A grain-size effect alone can hardly explain it either. In the results of Mao et al., grain refinement delays the onset (to $\varepsilon \approx 0.3$ at 0.5 µm) and reduces the amount of transformation, whereas the aged material showed no delay of the onset and only lacked the acceleration in the later stage; moreover, the difference in grain size (6 vs. 8 µm) is small. VC dispersion may therefore suppress not the onset but the later self-accelerating stage of the transformation. As a hypothesis, fine VC may homogenize slip within the grains so that shear-band intersections, which act as nucleation sites, increase less at large strains (Section 4.6).

When true stress is used as the horizontal axis, $f_{\alpha'}$ did not differ below $\sigma$ = 1100 MPa, while above 1200 MPa $f_{\alpha'}$ of the aged material was 0.05–0.10 lower than that of Kang's alloy [PRED]. A smaller amount of transformation at the same stress supports a mechanical stabilization by VC appearing in the later stage.

This comparison, however, involves the following confounding factors. (i) Kang's irradiated position was at the location where necking developed (final value 0.80), so local strain concentration may contribute to the later acceleration. (ii) Only one specimen was measured for each condition, and the scatter between Kang's own specimens (0.50 and 0.80) is comparable to the present difference (0.1–0.2). (iii) The beamlines (BL46XU and BL13XU), hutch temperatures and strain definitions differ. (iv) The contribution of the existing 100 nm-class VC cannot be separated. The conclusion of this section is therefore limited to a suggestion, and it is examined in the coarse-grained series (Section 3.3).

## 4.4 Chemical and mechanical effects on $M_s$

The matrix carbon content decreases monotonically with aging, whereas precipitation strengthening is largest at peak aging. Because the two depend differently on aging time, the two effects can be separated by regressing $M_s$ of the five conditions with

$$M_s = M_{s,0} + k\,\Delta C_\text{m} + \beta\,\Delta\sigma_\text{ppt} \tag{4.1}$$

This gave $k = -220 \pm 60$ K/mass% C and $\beta = -0.04 \pm 0.03$ K/MPa [PRED]. $k$ agrees with the calibration of the V-free alloys (−210 K/mass% C), and the negative $\beta$ indicates that precipitation strengthening hinders (mechanically stabilizes) the thermal transformation. However, $\beta$ has a large uncertainty, and the effect is less than half of the change in $M_s$ (27 K).

In the coarse-grained series, the contribution of carbon loss to the increase in $M_s$ was up to about +35 K (from CG-0 to A1200), and that of precipitation strengthening was up to about −12 K (A300) (Table 3.12). In the peak-aged material (A300), the chemical effect was +27 K and the mechanical effect −12 K, a ratio of about 2:1, so the chemical effect is dominant. Using Eq. (4.2), in A300 the chemical effect lowered the DIMT onset stress by about 520 MPa and the mechanical effect raised it by about 240 MPa [CALC].

This differs from the classical results of ausaging [13–15] in the following respect. In the precipitation of $\gamma'$-Ni$_3$Ti, mechanical stabilization by coherent particles outweighs the chemical effect in the early stage of aging, and $M_s$ first decreases. No such decrease was observed in this alloy, and $M_s$ increased monotonically from the early stage of aging [PRED]. Because VC consumes matrix carbon strongly (0.24 mass% C per 1 mass% V), the chemical effect outweighed the mechanical effect from the early stage of aging.

## 4.5 Onset of DIMT and $M_s$

Table 4.3 summarizes the matrix carbon content, $M_s$, yield strength, DIMT onset stress and uniform elongation of all conditions.

**Table 4.3** Summary of all conditions. $\sigma_\text{onset}$ is the true stress at the onset of DIMT, and $\sigma_\text{instab}$ is the true stress at which non-transforming $\gamma$ reaches plastic instability.

| Sample | Grain size | $C_\text{m}$ (mass%) | $M_s$ (°C) | YS (MPa) | $\sigma_\text{onset}$ (MPa) | $\sigma_\text{instab}$ (MPa) | UE |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ST | 150–300 µm | 0.49 [CALC] | −45 [MEAS] | 231–263 [MEAS] | about 900 (onset of serrations) [MEAS] | > 900 [MEAS] | 0.61–0.63 [MEAS] |
| CG-0 | 85 µm | 0.49 [CALC] | −65 [PRED] | 235 [MEAS] | not reached (about 990 from Eq. 4.2) [PRED] | about 850 (maximum load) [MEAS] | 0.30 [MEAS] |
| CG-A100 | 85 µm | 0.43 [PRED] | −59 [PRED] | 390 [PRED] | 870 [PRED] | about 1000 [CALC] | 0.33 [PRED] |
| CG-A300 | 85 µm | 0.36 [PRED] | −51 [PRED] | 500 [PRED] | 720 [PRED] | about 1110 [CALC] | 0.30 [PRED] |
| CG-A600 | 85 µm | 0.33 [PRED] | −42 [PRED] | 435 [PRED] | 545 [PRED] | about 1050 [CALC] | 0.34 [PRED] |
| FG1100-0 | about 6 µm | 0.42 [MEAS + CALC] | −65 [PRED] | 340 [MEAS] | about 990 (start of plateau) [MEAS] | about 990 (plateau: $\theta \approx \sigma$) [MEAS] | 0.80 [MEAS] |
| FG1100-A600 | about 6 µm | 0.31 [MEAS + CALC] | −45 [PRED] | 380 [MEAS] | 600 (first detection by in-situ XRD, $\varepsilon$ ≈ 0.10) [PRED] | > 1000 [MEAS] | 0.64 [MEAS] |
| Kang 0 %CR (V-free) [12] | about 8 µm | 0.30 | about −35 [CALC] | about 200 [LIT] | about 600 [read from LIT] | — | — |

- $\sigma_\text{instab}$ of the aged materials is estimated by adding the increase in yield strength to the value of CG-0. $M_s$ of ST is the DSC measurement; it is 20 K higher than the prediction of Eq. (3.1) (−65 °C), which agrees in sign with the increase expected from its grain size being larger than those of the two calibration points (about 40 µm and 13 µm). $M_s$ of Kang's alloy is estimated from −25 °C of the 0.3C alloy [4] allowing for a decrease due to its grain size of about 8 µm.

When the DIMT onset stress is plotted against $M_s$ (Figure 4.2), the points of the fine- and coarse-grained materials lie close (±30 MPa) to a single line irrespective of grain size [PRED]:

$$\sigma_\text{onset} \,[\text{MPa}] \approx 990 - 19.5\,(M_s + 65) \tag{4.2}$$

The slope of Eq. (4.2) was determined from the two points FG1100-0 and FG1100-A600. The effect of grain size is contained in $M_s$ ($M_s$ of the fine-grained material is about 15 K lower than that of a coarse-grained material with the same matrix carbon). Kang's V-free alloy also lies near this line within the uncertainty of its estimated $M_s$. When $M_s^\text{chem}$ predicted from the matrix carbon content (Eq. 3.1) is used instead of $M_s$, only the peak-aged material (A300) deviates upward from the line by about 240 MPa. The DIMT onset stress is therefore determined not by the matrix carbon content alone but by the measured $M_s$.

> **Figure 4.2** Relationship between the DIMT onset stress and $M_s$.
>
> | (a) Horizontal axis: $M_s$ (DSC); vertical axis: $\sigma_\text{onset}$ (true stress) | (b) Horizontal axis: $M_s^\text{chem}$ (predicted from matrix carbon) |
> | :--- | :--- |
> | ●: CG series; ▲: FG series; □: Kang ($M_s$ estimated, error bar). Line of Eq. (4.2). CG-0 shown with an upward arrow as "not reached", with $\sigma_\text{instab}$ = 850 MPa as a horizontal line [PRED] | Same data. A300 deviates upward from the line [PRED] |

The slope of Eq. (4.2) (about 20 MPa/K) is larger than the known stress dependence of $M_s$ for stress-assisted transformation. The test temperature in this study is 60–90 K above $M_s$, in the strain-induced regime, where not only the work of the applied stress but also the creation of shear-band intersections (nucleation sites) by plastic deformation is required. This is probably why the onset stress depends strongly on temperature relative to $M_s$.

## 4.6 Difference in the mechanical effect between thermal transformation and DIMT

As shown in Sections 4.4 and 4.5, the mechanical effect of VC appears as a decrease in $M_s$ in thermal transformation, and the onset of DIMT is also described by this $M_s$. As far as the onset of transformation is concerned, the mechanical effect therefore appears in the same way in thermal transformation and in DIMT.

In the later stage of transformation, however, a difference appeared. In the fine-grained series, the aged material had the same matrix carbon content as the V-free alloy and a similar amount of transformation up to $\varepsilon \le 0.4$, but less acceleration at $\varepsilon$ > 0.4. The ratio of the mean transformation rate at $\varepsilon$ = 0.40–0.49 to that at 0.25–0.40 was 1.7 for the aged material and 2.4 for Kang's alloy [CALC: from Table 4.2]. In the coarse-grained series, too, the transformation rate after $\varepsilon$ = 0.20 of the peak-aged material was smaller than that of the over-aged material (A600), which has almost the same strength [PRED].

In the Olson–Cohen model [6], the amount of strain-induced transformation is determined by the number of shear-band intersections and the probability of nucleation there, and the acceleration of transformation results from the rapid increase in shear-band intersections with plastic strain. The nucleation probability is determined by the chemical driving force and by the resistance to interface motion (frictional work) [41]; the former is affected by the matrix carbon and the latter by matrix strengthening. These two act on $M_s$ of thermal transformation in the same way. The rate of shear-band formation, on the other hand, is determined by how easily slip localizes. Fine, dense VC impedes dislocation motion between particles and disperses slip uniformly within the grains. As a result, thick concentrated shear bands form less readily, and the increase in shear-band intersections at large strains is suppressed. The uniform KAM and the about 30 % lower density of shear-band intersections in the peak-aged material than in the over-aged material (Section 3.3.7) are consistent with this interpretation [PRED]. However, EBSD cannot show the relation between individual VC and shear bands, and deformed specimens were not examined by TEM, so this mechanism is inferred from the comparison between aging conditions. $M_s$ of thermal transformation is determined by the most potent pre-existing nucleation sites and does not involve the creation of nucleation sites by deformation, so this later-stage mechanical effect does not appear in $M_s$.

The mechanical effect of VC can therefore be organized as follows: (i) in thermal transformation and at the onset of DIMT, it appears equally as a decrease in $M_s$, as an effect that obstructs the advance of the transformation interface; and (ii) in DIMT, it additionally delays the creation of nucleation sites through slip homogenization and suppresses the later self-accelerating stage. (ii) is a mechanical effect specific to DIMT that cannot be evaluated by $M_s$.

> **Figure 4.3** Schematic of the mechanical effect of VC.
>
> | (a) Thermal transformation and onset of DIMT | (b) Later stage of DIMT |
> | :--- | :--- |
> | The interface of $\alpha'$ growing from pre-existing nucleation sites is obstructed by fine VC → $M_s$ and $\sigma_\text{onset}$ change by the same amount | Without VC: slip localizes, thick shear bands intersect, nucleation sites increase rapidly (acceleration). With VC: slip is dispersed, intersections increase slowly (acceleration suppressed) |

## 4.7 Tensile behavior in terms of the DIMT onset stress and the plastic instability stress

For DIMT to compensate work hardening and improve ductility, DIMT must start before non-transforming $\gamma$ starts necking. Comparing $\sigma_\text{onset}$ and $\sigma_\text{instab}$ in Table 4.3, the tensile behavior of all conditions can be explained in a single framework (Figure 4.4).

1. **$\sigma_\text{onset}$ > $\sigma_\text{instab}$ (CG-0)**: plastic instability is reached before DIMT starts, leading to early fracture. The grain size of 85 µm is smaller than the size at which burst-type transformation easily occurs (about 150 µm or more [9]), and the grains are further subdivided by Σ3 twins, so $M_s$ is lower and $\sigma_\text{onset}$ higher than in ST.
2. **$\sigma_\text{onset}$ ≈ $\sigma_\text{instab}$ (FG1100-0)**: DIMT starts just at the stress at which necking would start. The transformed region hardens and stops deforming, and deformation moves to the adjacent untransformed region, so a deformation band propagates at constant stress and a plateau appears. At SPring-8, the room temperature of the hutch and heating by the beam raised the test temperature relative to $M_s$, so $\sigma_\text{onset}$ slightly increased and exceeded $\sigma_\text{instab}$; this explains why all specimens fractured at the plateau stress.
3. **$\sigma_\text{onset}$ < $\sigma_\text{instab}$ (ST, aged materials)**: DIMT starts before plastic instability, and work hardening continues. The larger the difference, the earlier the transformation starts. Aging lowers $\sigma_\text{onset}$ (raises $M_s$) and, at the same time, raises $\sigma_\text{instab}$ by increasing the flow stress through precipitation strengthening, so the difference between the two widened considerably and early fracture was avoided.

> **Figure 4.4** Map of the DIMT onset stress and the plastic instability stress.
>
> | Horizontal axis: $\sigma_\text{instab}$; vertical axis: $\sigma_\text{onset}$ (both true stress, MPa) |
> | :--- |
> | Draw the diagonal $\sigma_\text{onset} = \sigma_\text{instab}$. Above (early fracture): CG-0, FG1100-0 (SPring-8). On the diagonal (plateau): FG1100-0 (laboratory). Below (sustained work hardening): ST, FG1100-A600, CG-A100/A300/A600. Arrows show the shift of the points by aging [includes PRED] |

This framework indicates that, to combine strength and ductility, it is not sufficient to raise $\sigma_\text{instab}$ by strengthening the matrix; $\sigma_\text{onset}$ must also be kept sufficiently below $\sigma_\text{instab}$. VC precipitation acts in both directions at the same time: it raises $\sigma_\text{instab}$ by precipitation strengthening and lowers $\sigma_\text{onset}$ by consuming matrix carbon. This is why aging raised both the yield strength and the tensile strength and also avoided early fracture.

## 4.8 Effects of coherency, morphology and precipitation history

In discussing the effect of VC precipitation on martensitic transformation, three further aspects need to be considered: the elastic stress field around the precipitates, the differences in coherency and morphology between aging stages, and the precipitation history. This section discusses these aspects on the basis of the present results.

**(1) Role of the elastic stress field and misfit dislocations around VC.** The lattice misfit between VC and $\gamma$ is large, about 15.6 %, and coherency can be maintained only for particles smaller than about 10 nm in diameter. Coherency strain contrast was observed in the peak-aged material [PRED]. If the coherency strain field assisted nucleation, $M_s$ would increase, but the measured $M_s$ was lower than predicted from the matrix carbon [PRED]. In this alloy, therefore, the obstruction of interface advance by particles outweighs any promotion of nucleation by the stress fields around them.

**(2) Coherency and precipitate morphology at different aging stages.** Between the peak-aged (about 9 nm, with coherency strain contrast) and over-aged (about 14 nm, with almost no coherency strain contrast) materials observed by TEM, the deviation of $M_s$ from the prediction was larger for A300, which has the larger precipitation strengthening [PRED]. Including the under-aged material (estimated diameter about 6 nm), the order of the deviation (A300 > A600 > A100) followed the precipitation strengthening, not the coherency [PRED]. The mechanical effect is probably determined by the amount of matrix strengthening rather than by the coherency of the particles itself. Whether dislocations shear or bypass the particles, however, was not confirmed by TEM of deformed specimens.

**(3) Precipitation from a deformed microstructure versus a recrystallized microstructure.** In the fine-grained series, VC nucleated on dislocations of the cold-rolled microstructure during heating, and on aging a small number of particles of several tens of nm precipitated (estimated from high-resolution BSE and the Orowan strengthening; precipitation strengthening about 80 MPa). In the coarse-grained series, particles of about 9 nm precipitated uniformly inside the recrystallized grains (TEM; about 310 MPa). Even with the same aging at 700 °C, the location and dispersion of precipitation differed greatly with the starting microstructure, and precipitation strengthening differed by a factor of about four. Nevertheless, the onset of DIMT was described by $M_s$ in both (Section 4.5), and suppression of the later acceleration was observed in both. The precipitation history strongly affects the strength through the dispersion, but the dominance of the chemical effect on DIMT does not change.

## 4.9 Limitations of this study

1. **Absolute value of $f_{\alpha'}$**: $f_{\alpha'}$ from SPring-8 depends strongly on the choice of reflections because of the strong texture, and the angle-dependent intensity response of the detector is not calibrated. Only comparisons with the same convention were made. Calibration of the end point by magnetic measurement (VSM) of fractured specimens is needed.
2. **Difference between EBSD and XRD**: EBSD probes the near-surface region and heavily strained regions are poorly indexed, so it underestimates $f_{\alpha'}$ compared with XRD. The ratio at the same strain for FG1100-A600 (about 0.6) is given as a guide, but it may change with the morphology of $\alpha'$ and the strain. For the coarse-grained material, an EBSD field contains only 30–50 grains, so the values include scatter due to the orientation dependence of the transformation.
3. **Calibration of $M_s$**: Eq. (3.1) is based on two V-free alloys with different grain sizes. The separation of the chemical and mechanical effects depends on the regression of Eq. (4.1), and $\beta$ has a large uncertainty.
4. **Equilibrium assumption**: The absolute matrix carbon content of the aged material relies on a mass balance assuming complete V precipitation. The agreement of the lattice parameters and with Thermo-Calc suggests near-equilibrium but does not prove it.
5. **Number of tests**: The in-situ measurement at SPring-8 and Kang's alloy were each measured with one specimen, so the scatter between specimens is not evaluated.
6. **Difference in grain size**: The grain sizes of the fine- and coarse-grained series differ by a factor of about 14, and the comparison between the two series is indirect, through $M_s$.
7. **Breakdown of strengthening**: The solid-solution coefficients and the superposition assumption depend on literature values, and Table 4.1 is only a guide.
8. **Observation of VC**: TEM was limited to undeformed peak-aged and over-aged materials of the coarse-grained series. The size of VC precipitated by aging the fine-grained material is estimated from high-resolution BSE (about 30 nm or larger) and the Orowan strengthening, and the presence of particles of a few nanometres was not examined. Because EBSD cannot resolve individual VC formed during aging, the relation between VC and $\alpha'$ is a comparison between aging conditions; whether $\alpha'$ forms near particles was examined only for coarse VC visible by BSE. Whether dislocations shear or bypass VC was not confirmed by TEM of deformed specimens.
