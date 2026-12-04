# Chapter 1 Backgrounds and motivation

## 1.1 Backgrounds

### 1.1.1 Strength–ductility balance and transformation-induced plasticity

In structural metallic materials, an increase in strength generally reduces ductility (the strength–ductility trade-off). In a tensile test, deformation localizes and necking (plastic instability) starts when the work-hardening rate $\theta = d\sigma/d\varepsilon$ falls below the true stress $\sigma$ (the Considère condition $\theta = \sigma$) [1]. Strengthening raises the flow stress but not $\theta$, so this condition is reached earlier and the uniform elongation decreases. A mechanism that keeps the work-hardening rate high at a high stress level is therefore the key to combining strength and ductility.

A representative example is transformation-induced plasticity (TRIP) in metastable austenitic steels [2,3]. Metastable $\gamma$ transforms to hard $\alpha'$ during deformation. Because the amount of $\alpha'$ increases as deformation proceeds, $\theta$ remains high and the onset of necking is delayed. In this thesis, the transformation mechanism is called deformation-induced martensitic transformation (DIMT), and the resulting improvement in strength and ductility is called the TRIP effect.

On the other hand, $\gamma$ has the FCC structure, in which the lattice friction against dislocation motion is small, so its yield strength is low. The coarse-grained (35 µm) V-free Fe-24Ni-0.3C steel, the baseline alloy of our laboratory, has a yield strength of about 180 MPa [LIT] [4]. Strengthening of the $\gamma$ matrix is needed to improve the strength–ductility balance of metastable austenitic steels.

> **Figure 1.1** Schematic relationship between tensile strength and total elongation of various steels (the "banana curve").
>
> | Content of Figure 1.1 (schematic, drawn from literature data) |
> | :--- |
> | Horizontal axis: total elongation (%); vertical axis: tensile strength (MPa). Show all steel grades (IF, mild, HSLA, DP, TRIP, TWIP, martensitic, austenitic stainless) as grey bands and highlight only the metastable austenitic (TRIP) region in color. Keep TWIP steels in the figure to avoid selective presentation. State the source as "Based on". |

### 1.1.2 Deformation-induced martensitic transformation

The $\gamma \to \alpha'$ martensitic transformation is a diffusionless transformation by cooperative shear of atoms. The temperature at which the transformation starts on cooling alone is $M_s$. Above $M_s$, the transformation can still occur if the work done by the applied stress compensates for the insufficient chemical driving force [5]. Olson and Cohen proposed that, just above $M_s$, stress-assisted transformation at pre-existing nucleation sites dominates, whereas at higher temperatures strain-induced transformation at new nucleation sites, the intersections of shear bands produced by plastic deformation, dominates; the boundary between the two regimes is $M_s^\sigma$ [6]. In strain-induced transformation, the amount of transformation is the product of the number of shear-band intersections (a function of plastic strain) and the probability that an intersection becomes a nucleus (a function of the chemical driving force). Room-temperature tensile tests of the materials in this study are performed 60–90 K above $M_s$, mainly in the strain-induced regime [CALC].

Work hardening by DIMT consists of the increase in the hard transformed phase (composite strengthening), the increase in dislocations around the transformed regions due to the volume and shape change, and the plastic strain carried by the transformation itself (TRIP). When the transformation proceeds gradually with strain, $\theta$ remains high for a long time and the uniform elongation is large. If the transformation is completed early, $\theta$ decreases afterwards and necking starts early. Thus, not only the *onset* but also the *rate* of DIMT determines ductility.

> **Figure 1.2** Schematic stress–strain curve, work-hardening rate and martensite fraction of a metastable austenitic steel.
>
> | (a) True stress and work-hardening rate vs. true strain | (b) $f_{\alpha'}$ vs. true strain |
> | :--- | :--- |
> | Horizontal axis: true strain; vertical axis: $\sigma$ and $\theta$. Arrow at the Considère point. Compare without DIMT (dashed) and with DIMT (solid) to show that DIMT moves the intersection to larger strain | Horizontal axis: true strain; vertical axis: $f_{\alpha'}$. Sigmoidal (Olson–Cohen type) curve. Arrows at the onset strain, the maximum transformation rate and the saturation value |

### 1.1.3 Factors controlling austenite stability

The ease of DIMT (the stability of $\gamma$) is controlled mainly by three factors.

**(1) Chemical composition.** The free-energy difference $\Delta G^{\gamma\to\alpha'}$ is determined by the composition. As shown by the empirical equation of Andrews, $M_s = 539 - 423\,\text{C} - 30.4\,\text{Mn} - 17.7\,\text{Ni} - \cdots$ (°C, mass%) [7], carbon is the strongest $\gamma$ stabilizer. This equation is based on data for low-alloy steels, and its absolute value has an uncertainty of about $\pm50$ °C in the 24Ni range [CALC]. DSC measurements of V-free Fe-24Ni-C alloys in our laboratory gave $M_s \approx -25$ °C for 0.3C (grain size about 40 µm) [LIT] [4] and $M_s = -88$ °C for 0.6C (grain size 13 µm) [MEAS: laboratory data] [8].

**(2) Grain size.** Grain refinement lowers $M_s$ and suppresses DIMT [9,10], because the shape change of transformation is more strongly constrained by neighboring grains and because the number of nucleation sites (shear-band intersections) per grain decreases. Mao et al. refined the grain size of the Fe-24Ni-0.3C steel of our laboratory from 35 µm to 0.5 µm and raised the yield strength from 180 MPa to 680 MPa while keeping a uniform elongation of about 70 % [LIT] [4]. The martensite fraction after fracture decreased from 71 % to 36 %, i.e., grain refinement strengthens the matrix and suppresses DIMT at the same time.

**(3) Matrix strength and lattice defects.** When the matrix is strengthened, for example by cold working, the shear displacement required for nucleation and growth of $\alpha'$ is obstructed by dislocations or particles, and the transformation is suppressed. This state is called mechanical stabilization of $\gamma$ [11]. In this thesis, mechanical stabilization is defined as follows: a high density of dislocations or dispersed particles obstructs the shear advance of the glissile $\gamma/\alpha'$ interface, and the higher yield stress of the matrix prevents plastic accommodation of the transformation shape change, so that the net driving force decreases. The resulting suppression of the onset and progress of martensitic transformation is called mechanical stabilization. Kang cold-rolled the same Fe-24Ni-0.3C steel and obtained a high yield strength together with an elongation of about 25 % under mechanical stabilization by the dislocations introduced by rolling [12]. Mao et al., on the other hand, showed that dislocations introduced by transformation cycling *destabilize* $\gamma$ [LIT] [4]. Whether defects in the matrix suppress or promote DIMT therefore depends on their type and arrangement.

As described above, in the conventional methods of strengthening $\gamma$ (grain refinement and cold working), strengthening of the matrix and suppression of DIMT occur together and cannot be separated.

> **Figure 1.3** Coarse-grained and ultrafine-grained Fe-24Ni-0.3C steel (Mao et al. [4]).
>
> | (a) Nominal stress–strain curves | (b) $f_{\alpha'}$ vs. true strain |
> | :--- | :--- |
> | Coarse grain (35 µm, YS 180 MPa) and ultrafine grain (0.5 µm, YS 680 MPa). State "Replotted from Mao et al., JMRT 17 (2022)" | EBSD martensite fraction after fracture, 71 % and 36 %, showing the suppression of DIMT in the ultrafine-grained material |

### 1.1.4 Precipitates and martensitic transformation

Precipitation hardening raises the yield strength without large changes in the matrix composition and is promising for strengthening $\gamma$. However, precipitates have two opposing effects on the stability of $\gamma$.

**Chemical effect (destabilization).** Carbide precipitation consumes carbon in the matrix. Because carbon is the strongest $\gamma$ stabilizer, the $M_s$ of the matrix rises and the transformation becomes easier.

**Mechanical effect (stabilization).** Fine precipitates strengthen the matrix and may hinder the transformation by the same mechanism as mechanical stabilization. However, this effect is small if the transformation interface can engulf hard non-shearable particles, and particle/matrix interfaces may even assist nucleation and promote the transformation.

These two effects have long been studied in ausaging, in which intermetallic compounds such as $\gamma'$-Ni$_3$Ti precipitate. Abraham and Pascover [13] examined the influence of the early stages of precipitation on the kinetics and structure of martensite formation in Fe-Ni-Ti alloys. Maki et al. [14] showed that ausaging of Fe-Ni-Ti(-Co) alloys changes the austenite hardness and $M_s$ with the precipitation of coherent $\gamma'$-Ni$_3$Ti. Himuro et al. [15] reported that $M_s$ of an Fe-25Ni-7.5Si alloy decreased upon ausaging at 400 and 500 °C but hardly changed at 600 °C. These studies indicate that fine precipitates that strengthen the matrix can lower $M_s$. These studies, however, investigated thermal transformation on cooling ($M_s$) and did not follow the progress of DIMT. In addition, $\gamma'$ does not consume carbon, so the element responsible for the chemical effect differs from that in carbides.

For carbides, Apple and Krauss precipitated VC of about 10 nm in an Fe-22Ni-1V-0.3C steel and raised the yield strength of martensite [LIT] [16]. Nakama et al. added Ti, V, Zr, Nb or Ta to a stable $\gamma$ Fe-36Ni-0.2C alloy, aged it after 40 % cold compression, and reported that the V-added alloy showed the largest age hardening (310 HV after 2 h at 650 °C) owing to a high density of coherent VC of about 5 nm [LIT] [17]. In high-Mn $\gamma$ steels, carbon depletion by VC precipitation has been reported to change the deformation mode from TWIP to TRIP [18,19]. Coherent precipitates ($\kappa$-carbide) are also known to change the slip mode and the work hardening [20]. In ferrite–martensite dual-phase steels, the phase size and the dispersion of nano-VC in ferrite have been controlled independently to separate their contributions to strength and ductility [21]; the design of this study, in which the grain size is fixed and only the precipitation state is changed, applies this idea to metastable $\gamma$. Nevertheless, how the VC precipitation state (size, distribution, number density and volume fraction) affects DIMT in a metastable $\gamma$ that undergoes DIMT has not been studied systematically.

> **Figure 1.4** Aging hardening of Fe-36Ni-0.2C alloys with carbide-forming elements and the extraction-replica TEM image of the V-added alloy (Nakama et al. [17]).
>
> | (a) Hardness vs. aging temperature (2 h) | (b) Extraction-replica TEM |
> | :--- | :--- |
> | Ti, V, Zr, Nb and Ta additions. Maximum for the V-added alloy at 650 °C (310 HV). Show the recovery-softening curve of plain Fe-36Ni as the baseline | VC of about 5 nm. Note in the figure that aging was performed "after 40 % cold compression" |

### 1.1.5 V as the carbide-forming element and alloy design

VC was chosen as the precipitate for the following four reasons.

1. **Design of the matrix carbon content.** When all V in the actual composition Fe-24.01Ni-0.490C-0.731V (mass%) precipitates as VC, the matrix becomes Fe-24.23Ni-0.321C (mass%) [CALC]. This is almost identical to the baseline alloy Fe-24Ni-0.3C of our laboratory [4,12], so DIMT in the aged material can be compared directly with that in the V-free alloy.
2. **Controllability of dissolution and precipitation.** The solubility product of VC in $\gamma$ at 1200 °C, $[\%\text{V}][\%\text{C}] \approx 1.9$, is orders of magnitude larger than those of TiC and NbC [22]. VC can therefore be dissolved completely above about 1210 °C and precipitated finely from a high supersaturation at intermediate temperatures.
3. **Crystallographic relation and coarsening resistance.** NaCl-type VC ($a = 4.154$ Å [23]) has the cube-on-cube orientation relationship with $\gamma$, and coarsens slowly because diffusion of substitutional V is slow.
4. **Prior work.** VC has been shown to be an effective strengthening phase in FCC Fe-Ni matrices [16,17].

On the other hand, VC precipitation consumes about 0.17 mass% of carbon from the matrix, so the chemical effect is also large. This alloy is therefore a model alloy in which both the chemical and mechanical effects are large and their separation is the central problem. In addition, the Fe-Ni-C system contains neither Cr nor Mn, so DIMT can be studied without the influence of multiphase microstructures or deformation twinning.

> **Figure 1.5** Schematic of the two effects of VC precipitation on metastable $\gamma$.
>
> | Chemical effect | Mechanical effect |
> | :--- | :--- |
> | Carbon consumption → lower $C_\text{m}$ → higher $M_s$ → DIMT promoted. Arrow: "increases monotonically with aging and saturates when precipitation is complete" | Matrix strengthening by fine VC (Orowan) → obstruction of interface advance → DIMT suppressed. Arrow: "maximum at peak aging, decreases on overaging" |

## 1.2 Motivation

### 1.2.1 Open questions

The questions addressed in this study are summarized as follows.

1. The relationship between the VC precipitation state and DIMT in metastable $\gamma$ has not been studied systematically.
2. The respective contributions of the chemical effect (carbon depletion) and the mechanical effect (precipitation strengthening) of VC to DIMT have not been separated.
3. It is not known whether the mechanical effect appears in the same way in thermal transformation ($M_s$), which is determined by pre-existing nucleation sites, and in DIMT, in which plastic deformation creates new nucleation sites.
4. Studies of DIMT in high-Ni (about 24Ni) Fe-Ni-C alloys are limited to 0.3C [4,12,24] and 0.6C [8]; the range of 0.4–0.5C has not been investigated.

### 1.2.2 Objective and outline of this thesis

The objective of this study is to control the VC precipitation state of an Fe-24Ni-0.5C-0.8V metastable austenitic steel by thermomechanical processing and to clarify the effects of VC precipitation on DIMT and on the strength–ductility balance by separating the chemical and mechanical effects. The aim is not the development of a practical steel but the clarification of the mechanism of the interaction between precipitates and transformation.

Originally, a two-step heat treatment was planned in which the grain size is fixed by high-temperature annealing and then only the VC precipitation state is changed by aging. As shown in Section 3.1, however, a fine-grained microstructure with VC completely dissolved cannot be obtained in this alloy. Two microstructure series were therefore prepared, a fine-grained series containing VC and a coarse-grained series with VC almost fully dissolved, and in each series the VC precipitation state was changed by aging at a fixed grain size.

The outline of this thesis is shown in Figure 1.6. Chapter 2 describes the material, thermomechanical processing, microstructural observation, tensile tests, synchrotron XRD and DSC. Chapter 3 presents the results: Section 3.1 explains how the two microstructure series were chosen on the basis of the thermodynamic calculation and the annealed microstructures; Section 3.2 shows the changes in microstructure, matrix carbon content, tensile properties and transformation behavior of the fine-grained material containing VC upon aging; and Section 3.3 shows the changes in $M_s$, tensile properties and amount of transformation of the coarse-grained material with dissolved VC upon aging. Chapter 4 discusses why a fine-grained microstructure with dissolved VC cannot be obtained, the strengthening mechanisms by aging, the comparison with the V-free steel, the chemical and mechanical effects on $M_s$, and the difference between thermal transformation and DIMT. Chapter 5 summarizes the conclusions.

> **Figure 1.6** Outline of this thesis.
>
> | Chapter 2: Experimental procedure | → | Chapter 3: Results | → | Chapter 4: Discussion | → | Chapter 5: Conclusion |
> | :--- | :---: | :--- | :---: | :--- | :---: | :--- |
> | Thermomechanical processing, microstructure, tensile tests, synchrotron XRD, DSC | | 3.1 Thermodynamics and annealed microstructures / 3.2 Fine-grained series (FG): 1100 °C anneal + 700 °C aging / 3.3 Coarse-grained series (CG): 1250 °C × 2 min anneal + 700 °C aging | | Absence of a single annealing window; strengthening; comparison with V-free steel; chemical vs. mechanical effects; $M_s$ and DIMT | | |
