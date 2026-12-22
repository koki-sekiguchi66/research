# Chapter 1 Introduction

## 1.1 Background

### 1.1.1 Deformation behavior of metastable austenitic steels

In structural metallic materials, an increase in strength generally leads to a decrease in ductility. In tensile deformation, strain is localized and necking (plastic instability) starts when the true stress $\sigma$ exceeds the work-hardening rate with respect to the true strain $\varepsilon$. The condition is given by [1]

$$\frac{d\sigma}{d\varepsilon} = \sigma \tag{1.1}$$

When the matrix is strengthened, the flow stress increases, but the work-hardening rate does not necessarily increase. The condition of Eq. (1.1) is then reached at a smaller strain, and the uniform elongation decreases. To achieve both high strength and high ductility, a mechanism that keeps the work-hardening rate high at a high flow stress is necessary.

In metastable austenitic steels, austenite ($\gamma$) transforms to hard martensite ($\alpha'$) during deformation. This is called deformation-induced martensitic transformation (DIMT). The increase in $\alpha'$ during deformation keeps the work-hardening rate high and delays the onset of necking. The improvement of strength and ductility by DIMT is known as transformation-induced plasticity (TRIP) [2,3].

The $\gamma \to \alpha'$ transformation is a diffusionless transformation by cooperative shear of atoms, and the temperature at which it starts on cooling alone is called $M_s$. Even above $M_s$, the transformation occurs if the work done by an external force compensates for the lack of chemical driving force [4]. Olson and Cohen proposed that stress-assisted transformation, in which pre-existing nucleation sites are activated with the aid of stress, is dominant just above $M_s$, whereas strain-induced transformation, in which intersections of shear bands produced by plastic deformation act as nucleation sites, is dominant at higher temperatures [5]. To maintain work hardening over a wide strain range, the transformation should proceed gradually with strain. Therefore, not only the start of DIMT but also its progress determines the ductility.

On the other hand, $\gamma$ with the FCC structure has a low lattice friction for dislocation motion, and its yield strength is low. For example, the yield strength of a coarse-grained Fe-24Ni-0.3C steel (compositions are given in mass% hereafter) with a grain size of 35 µm is only about 180 MPa [6]. Strengthening of the $\gamma$ matrix is necessary to improve the strength–ductility balance of metastable austenitic steels.

### 1.1.2 Stability and strengthening of austenite

How easily DIMT occurs depends on the stability of $\gamma$, which is affected by the chemical composition, the grain size, and the strength and lattice defects of the matrix. Among the alloying elements, C stabilizes $\gamma$ most strongly. According to the empirical formula of Andrews, $M_s$ decreases by 423 °C per 1 mass% C and by 17.7 °C per 1 mass% Ni [7]. However, this formula is based on data for low-alloy steels, and its absolute value has a large uncertainty for steels containing 24% Ni. The $M_s$ temperatures of V-free Fe-24Ni-C steels measured by DSC are about −25 °C for 0.3C (grain size about 40 µm) [6] and −88 °C for 0.6C (13 µm) [8]. Grain refinement lowers $M_s$ and also suppresses DIMT [9,10]. When the matrix is strengthened, for example by cold working, the shear displacement required to form $\alpha'$ is impeded by dislocations, and the transformation is suppressed [11].

Grain refinement and cold working have been studied as methods to strengthen $\gamma$. Mao et al. refined the grain size of an Fe-24Ni-0.3C steel from 35 µm to 0.5 µm and increased the yield strength from 180 MPa to 680 MPa while keeping a uniform elongation of about 70% [6]. At the same time, the fraction of $\alpha'$ after fracture decreased from 71% to 36% (Figure 1.1). Kang cold-rolled the same steel and obtained both a high yield strength and an elongation of about 25% by introducing dislocations [12]. In both methods, strengthening of the matrix changes the stability of $\gamma$ and the progress of DIMT. When metastable austenitic steels are strengthened, therefore, the strengthening of the matrix and the change in the stability of $\gamma$ must be considered together.

> **Figure 1.1** (a) Nominal stress–strain curves and (b) changes in work-hardening rate and $\alpha'$ fraction of coarse-grained (35 µm) and ultrafine-grained (0.5 µm) Fe-24Ni-0.3C steel [6].
>
> | (a) Nominal stress–strain curves | (b) Work-hardening rate and $\alpha'$ fraction |
> | :--- | :--- |
> | Mao et al., JMRT 17 (2022), Fig. 11(a). Use the figure in the author's slides | Fig. 11(b) of the same paper. CC BY-NC-ND 4.0: reproduce without modification and cite the source |

### 1.1.3 Effects of precipitates on strengthening and martensitic transformation of austenite

Dispersion of fine precipitates can strengthen $\gamma$ without changing the grain size. Nakama et al. added Ti, V, Zr, Nb or Ta to an Fe-36Ni-0.2C steel and aged the steels after 40% cold compression. In the V-added steel, VC of about 5 nm precipitated at a high density and gave the largest age hardening (310 HV after 2 h at 650 °C) [13] (Figure 1.2). However, $\gamma$ in this steel is stable and does not transform to martensite during deformation.

When carbides precipitate in metastable $\gamma$, two effects arise at the same time (Figure 1.3). One is that the carbides consume C in the matrix, so that $\gamma$ becomes unstable and transforms more easily. This is called the chemical effect in this thesis. The other is that the precipitates strengthen the matrix, which is called the mechanical effect. Strengthening of the matrix raises the flow stress and increases the mechanical work available for the transformation, but it can also impede the motion of the $\gamma/\alpha'$ interface. It is therefore not obvious whether it promotes or suppresses DIMT.

> **Figure 1.2** (a) Change in hardness by aging after 40% cold compression of Fe-36Ni-0.2C steels with carbide-forming elements and (b) TEM image of an extraction replica of the V-added steel [13].
>
> | (a) Hardness vs. aging temperature (2 h) | (b) TEM image of extraction replica |
> | :--- | :--- |
> | Nakama et al., Metallogr. Microstruct. Anal. 2 (2013). Use the figure in the author's slides | VC of about 5 nm |

> **Figure 1.3** Schematic illustration of the chemical and mechanical effects of VC precipitation in metastable austenitic steel.
>
> <!-- image: fig1_3 150 -->
>
> | Content (generated by thesis/scripts/make_figures.py) |
> | :--- |
> | VC precipitation → chemical effect: consumption of matrix C → higher $M_s$ → DIMT promoted. Mechanical effect: matrix strengthening → higher flow stress, impeded interface motion → promotes or suppresses DIMT? |

The relation between precipitates and martensitic transformation has long been studied in ausaging, in which intermetallic compounds are precipitated. Abraham and Pascover showed that the early stage of precipitation in Fe-Ni-Ti alloys affects the kinetics and microstructure of the transformation [14]. Maki et al. reported changes in $M_s$ and martensite morphology with the precipitation of coherent $\gamma'$-Ni$_3$Ti in Fe-Ni-Ti-Co alloys [15], and Himuro et al. reported a decrease in $M_s$ by ausaging at 400–500 °C in an Fe-25Ni-7.5Si alloy [16]. These studies mainly dealt with thermal transformation on cooling, and transformation during deformation was not examined. In addition, $\gamma'$ does not consume C, so its chemical effect differs from that of carbides.

As for carbides, Apple and Krauss precipitated VC of about 10 nm in an Fe-22Ni-1V-0.3C steel and increased the yield strength of martensite [17]. In high-Mn austenitic alloys, age hardening by VC precipitation [18] and a change in deformation mode caused by the decrease in C due to VC precipitation [19] have been reported. Coherent precipitates have been shown to enhance work hardening in a lightweight steel [20], and in ferrite–martensite dual-phase steels the phase size and the dispersion of nano-sized VC were controlled independently to separate their contributions to strength and ductility [21]. However, no study has systematically examined how VC precipitation affects the deformation behavior, from yielding through work hardening to fracture, of metastable austenitic steels that show DIMT.

### 1.1.4 Selection of VC and alloy design

VC was selected as the precipitate in this study. The solubility of VC in $\gamma$ is orders of magnitude higher than those of TiC and NbC [22]. VC can therefore be dissolved at a high temperature and then precipitated finely by aging at an intermediate temperature. VC has the NaCl-type structure (lattice parameter 4.154 Å [23]) and coarsens slowly because the diffusion of the substitutional element V is slow.

The alloy composition was designed so that the matrix composition after complete precipitation of V as VC becomes nearly the same as that of the well-studied Fe-24Ni-0.3C steel [6,12,24]. According to the measured composition (Fe-24.01Ni-0.490C-0.731V), VC consumes about 0.17 mass% of C, and the matrix becomes Fe-24.2Ni-0.32C. By comparing a fully aged material with the V-free Fe-24Ni-0.3C steel, therefore, the effect of VC can be examined at the same matrix composition. Because the alloy contains no Cr or Mn, deformation by dislocation slip and DIMT can be studied without the influence of deformation twinning or epsilon martensite.

## 1.2 Objectives

As described above, precipitation strengthening of metastable austenitic steels involves strengthening of the matrix and destabilization of $\gamma$ at the same time, but their influence on the deformation behavior is not clear. In particular, the following three points are not understood: (i) how the strengthening by VC and the matrix C content change during aging, (ii) how they change yielding, work hardening, plastic instability and fracture, and (iii) whether the dispersion of VC itself affects work hardening and DIMT.

The objective of this study is to clarify the effect of VC precipitation on the deformation behavior of a V-added Fe-24Ni-0.5C-0.8V metastable austenitic steel. The aim is not to develop a practical steel but to understand the deformation mechanism of metastable austenite with precipitation.

Chapter 2 describes the material, the thermomechanical processing and the experimental methods. Chapter 3 presents the experimental results. First, materials with dissolved VC and a fine-grained material containing VC are selected from the microstructures obtained by annealing (Section 3.1). Next, precipitation strengthening and the change in the matrix during aging are examined from the hardness and $M_s$ of the solution-treated material (Section 3.2). Then the changes in deformation behavior by aging are shown for the coarse-grained material in which VC was almost fully dissolved (Section 3.3) and for the fine-grained material containing VC (Section 3.4). Chapter 4 discusses the change in the matrix and the strengthening due to VC precipitation, the mechanism by which they change the tensile behavior, the effect of the VC dispersion, and the comparison with V-free steel. Chapter 5 gives the conclusions.
