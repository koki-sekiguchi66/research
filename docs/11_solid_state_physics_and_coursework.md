---
type: Domain Knowledge
title: "固体物理・格子欠陥と転位論（22枚講義導出）・結晶方位行列・大学院講義課題集"
description: "ゼミ講義『金属材料の格子欠陥と転位』全22枚スライドの完全数式導出（空孔平衡濃度・理想せん断強度・刃状/らせん転位応力場・Peach-Koehler力・Frank-Read源・拡張転位・Cottrell雰囲気・キンク/ジョグ）と、K-S/N-Wバリアント・⟨100⟩デンドライト凝固・RPA磁化率等の基礎理論。"
tags: [Lattice-Defects, Dislocation-Theory, Peach-Koehler, Frank-Read, Stacking-Fault-Energy, Orientation-Matrix, Kurdjumov-Sachs, Dendrite-Growth, Stoner-Criterion]
status: stable
---

# 固体物理・格子欠陥と転位論（22枚講義導出）・結晶方位行列・大学院講義課題集

関連ドキュメント：[01_overview_and_alloy_design.md](./01_overview_and_alloy_design.md) ／ [07_ebsd_oim_protocol.md](./07_ebsd_oim_protocol.md) ／ [10_thesis_blueprint_and_presentations.md](./10_thesis_blueprint_and_presentations.md)

---

## 1. ゼミ講義『金属材料の格子欠陥と転位』（全22枚スライド完全理論導出）

出典基盤：佐久間・相澤『金属材料組織学』第2章、同系専門書第3章、および理論せん断強度手書きノート（原著に明記された導出のみで構成）。

### 1.1 点欠陥の統計熱力学と拡散
1. **配置エントロピーとStirling近似**: $N$ 個の原子と $n$ 個の空孔からなる結晶の配置数 $W = \frac{(N+n)!}{N!\,n!}$ に対し $\ln x! \approx x\ln x - x$ を適用し、混合エントロピー
   $$S_M = k_B \ln W = k_B\bigl[(N+n)\ln(N+n) - N\ln N - n\ln n\bigr]$$
2. **自由エネルギー最小化による空孔平衡濃度**: 空孔1個あたりの形成エネルギー $E_V$・振動エントロピー変化 $S_V$ を含む自由エネルギー変化 $\Delta F = nE_V - T(nS_V + S_M)$ を $\partial\Delta F/\partial n = 0$（$n \ll N$）で解き、
   $$C_V = \frac{n}{N+n} \approx \exp\!\left(\frac{S_V}{k_B}\right)\exp\!\left(-\frac{E_V}{k_B T}\right)$$
   （※Cu等のFCC金属で空孔は $E_V \approx 1\text{ eV}$ ゆえ融点直下で $C_V \sim 10^{-4}$ に達するが、自己格子間原子は形成エネルギー $E_I \approx 3\text{ eV}$ と巨大で融点直下でも $\sim 10^{-11}$ のため熱平衡点欠陥は空孔が支配する。イオン結晶では電気的中性条件からSchottky欠陥・Frenkel欠陥対を形成）。
3. **空孔機構自己拡散係数**: 空孔存在確率 $\propto \exp(-E_V/k_B T)$ と空孔ジャンプ頻度 $\propto \exp(-E_M/k_B T)$ の積より $D = D_0\exp\!\left(-\frac{E_V + E_M}{k_B T}\right)$（活性化エネルギー $Q = E_V + E_M$）。

### 1.2 結晶の理想せん断強度とすべり幾何学
1. **Frenkelの正弦近似による理想せん断強度**: 原子面間隔 $a$・周期 $b$ の剛体すべり $\tau(x) = \tau_m \sin(2\pi x/b)$ と微小変位フック則 $\tau \approx \mu x/a$ の一致から、
   $$\tau_m = \frac{\mu b}{2\pi a} \approx \frac{\mu}{2\pi}$$
   （Alで約4 GPa、Feで約13 GPaとなり、実測臨界分解せん断応力 CRSS $\sim 1\text{–}10\text{ MPa}$ より $10^3\text{–}10^4$ 倍大きい → 転位存在の決定的根拠）。
2. **すべり変形幾何**: 塑性変形による体積変化ゼロ（$\varepsilon_{xx}^p + \varepsilon_{yy}^p + \varepsilon_{zz}^p = 0$）、**Orowanの関係式** $\gamma = \rho b \bar{x}$（ひずみ速度 $\dot{\gamma} = \rho_m b v$）、**Schmidの法則** $\tau = \sigma\cos\phi\cos\lambda$、Burgers回路（RH/FS規約）と転位節でのKirchhoff型Burgersベクトル保存則 $\sum \boldsymbol{b}_i = \boldsymbol{0}$。

### 1.3 らせん転位・刃状転位の弾性応力場と自己エネルギー
1. **らせん転位（転位線 $\parallel z$, $\boldsymbol{b} = (0,0,b)$）**:
   - 変位場・応力場：$u_z = \frac{b\theta}{2\pi}, \quad \sigma_{\theta z} = \sigma_{z\theta} = \frac{\mu b}{2\pi r}$（他の応力成分はすべて0；静水圧成分 $p = 0$）。
   - 単位長さあたり弾性ひずみエネルギー：$E_{\text{el}}^s = \int_{r_0}^R \frac{\sigma_{\theta z}^2}{2\mu}\,2\pi r\,dr = \frac{\mu b^2}{4\pi}\ln\!\left(\frac{R}{r_0}\right)$。
2. **刃状転位（転位線 $\parallel z$, $\boldsymbol{b} = (b,0,0)$）**:
   - $D = \frac{\mu b}{2\pi(1-\nu)}$ とおくと、応力場全成分は：
     $$\sigma_{xx} = -D\frac{y(3x^2+y^2)}{(x^2+y^2)^2}, \quad \sigma_{yy} = D\frac{y(x^2-y^2)}{(x^2+y^2)^2}, \quad \sigma_{xy} = D\frac{x(x^2-y^2)}{(x^2+y^2)^2}, \quad \sigma_{zz} = \nu(\sigma_{xx}+\sigma_{yy}) = -2D\nu\frac{y}{x^2+y^2}$$
   - 余剰半原子面側（$y > 0$）は静水圧縮、欠損側（$y < 0$）は静水引張となる。
   - 単位長さあたり弾性ひずみエネルギー：$E_{\text{el}}^e = \frac{\mu b^2}{4\pi(1-\nu)}\ln\!\left(\frac{R}{r_0}\right)$（らせん転位の $\frac{1}{1-\nu} \approx 1.5$ 倍）。
3. **線張力・Peach–Koehler力・Frank–Read源**:
   - 転位線張力：$T_L \approx \alpha\mu b^2$（$\alpha \approx 0.5\text{–}1.0$）。
   - 仮想仕事原理からの **Peach–Koehlerの式**：単位長さの転位線（単位接線 $\boldsymbol{t}$）が応力テンソル $\boldsymbol{\sigma}$ から受ける力は $\boldsymbol{f} = (\boldsymbol{\sigma}\cdot\boldsymbol{b})\times\boldsymbol{t}$（すべり面内分解せん断応力 $\tau$ に対し大きさ $f = \tau b$、常に転位線に垂直）。
   - ピン止め間隔 $d$ の **Frank–Read源**：張り出し曲率半径 $R$ での釣り合い $\tau b = T_L / R \approx \mu b^2 / (2R)$ において最小曲率半径 $R_{\min} = d/2$ となる半円臨界状態で臨界増殖応力 **$\tau_{\text{FR}} = \frac{\mu b}{d}$**。

### 1.4 拡張転位・転位間相互作用・Cottrell雰囲気・交差運動
1. **FCC Shockley部分転位への分解と平衡拡張幅**:
   $$\frac{a}{2}[\bar{1}01] \longrightarrow \frac{a}{6}[\bar{1}\bar{1}2] + \frac{a}{6}[\bar{2}11]$$
   （$b_1^2 + b_2^2 = \frac{a^2}{6} + \frac{a^2}{6} = \frac{a^2}{3} < b^2 = \frac{a^2}{2}$ ゆえFrankの $b^2$ エネルギー基準により自発分解）。部分転位間の弾性斥力と積層欠陥エネルギー $\Gamma_{\text{SFE}}$（表面張力）の釣り合いから平衡拡張幅：
   $$d_{\text{eq}} = \frac{\mu a^2}{24\pi\Gamma_{\text{SFE}}}\frac{2-\nu}{1-\nu}\quad \left(\text{角度依存厳密形}: \frac{\mu b_p^2}{8\pi\Gamma_{\text{SFE}}}\frac{2-3\nu}{1-\nu}\right)$$
   低SFEである本研究の `Fe-24Ni-0.5C` 系（$\Gamma_{\text{SFE}} \approx 25\text{–}35\text{ mJ/m}^2$）では拡張幅が広く交差すべりが抑制されるため、平面すべり・せん断帯形成を経てDIMT核生成サイトが作られる。
2. **平行刃状転位間の相互作用**: 同符号刃状転位は $x=0$（鉛直整列）が安定で **ポリゴン化・小傾角傾角粒界** を形成し、異符号刃状転位は **$x = \pm y$（45°配置）で転位双極子（dipole）** を作って安定トラップされる。
3. **転位–溶質原子弾性相互作用とCottrell雰囲気**: 刃状転位の静水圧場 $p = -\frac{1}{3}(\sigma_{xx}+\sigma_{yy}+\sigma_{zz}) = \frac{1+\nu}{3\pi(1-\nu)}\mu b\frac{\sin\theta}{r}$ と溶質原子の体積膨張 $\Delta V$ の相互作用エネルギー $U = p\Delta V \propto \frac{\sin\theta}{r}$ により、大型溶質・侵入型C原子は刃状転位直下の引張領域（$\theta = -\pi/2$）へ偏析して **Cottrell雰囲気**（降伏点現象・高温での動的ひずみ時効DSA/PLCセレーションの原因）を形成する（※等方弾性体内では $p=0$ の純らせん転位は球対称膨張点欠陥と1次相互作用しないが、BCC中のCやFCC中のC複合体のような非球対称歪み［正方晶ダイポール］とはらせん転位も強く相互作用する）。
4. **転位交差によるキンクとジョグ**: 交差相手のBurgersベクトル成分により、**すべり面内の段差＝キンク（kink：保存運動で容易に消滅）**、**すべり面外の段差＝ジョグ（jog）** が生じる。らせん転位上の刃状ジョグはすべり運動方向が自身のすべり面から外れるため、空孔放出/吸収を伴う非保存上昇運動（climb）が必要となり強い引きずり抵抗（加工硬化要因）を生む。

---

## 2. 結晶方位行列・Σ3双晶・K-S/N-Wバリアント・大学院基礎課題集

| テーマ | 確定導出結果・物理ロジック |
| :--- | :--- |
| **1. 方位回転行列 $\boldsymbol{M}=\boldsymbol{A}\boldsymbol{B}^T$ とFCC焼鈍双晶（Σ3）** | ・双結晶 `(001)[100]` vs `(001)[310]`: $\boldsymbol{M}=\frac{1}{\sqrt{10}}\begin{pmatrix}3&1&0\\-1&3&0\\0&0&\sqrt{10}\end{pmatrix}$, 回転角 $\theta=\arccos(3/\sqrt{10})\approx 18.43^\circ$, 回転軸 `[001]`。<br>・**FCC Σ3焼鈍双晶**: `(111)` 鏡映共有設定で $\boldsymbol{M}=\frac{1}{3}\begin{pmatrix}2&2&-1\\-1&2&2\\2&-1&2\end{pmatrix}$、`(001)[100]` 基準設定で $\boldsymbol{M}=\frac{1}{3}\begin{pmatrix}2&-1&2\\2&2&-1\\-1&2&2\end{pmatrix}$。いずれも $\det\boldsymbol{M}=+1,\ \text{Tr}\,\boldsymbol{M}=2 \Rightarrow \cos\theta=(\text{Tr}\,\boldsymbol{M}-1)/2=1/2 \Rightarrow \mathbf{\theta=60^\circ}$、回転軸 **$\langle 111\rangle$**（立方晶24対称操作により $180^\circ/\langle 112\rangle$、$70.53^\circ/\langle 110\rangle$ と等価）。 |
| **2. マルテンサイト変態の独立バリアント数（N-W vs K-S）** | 立方晶の純回転対称操作は **24通り**（等価方向数は $\langle 100\rangle:6,\ \langle 111\rangle:8,\ \langle 110\rangle:12,\ \langle 112\rangle:12,\ \langle 123\rangle:24$）。<br>・**Nishiyama–Wassermann (N-W) 関係** $\{111\}_\gamma\parallel\{110\}_{\alpha'},\ \langle 11\bar{2}\rangle_\gamma\parallel\langle 0\bar{1}1\rangle_{\alpha'}$：4つの $\{111\}_\gamma$ 面 × 面内3つの $\langle 11\bar{2}\rangle_\gamma$ 方向 ＝ **独立 `12バリアント`**。<br>・**Kurdjumov–Sachs (K-S) 関係** $\{111\}_\gamma\parallel\{110\}_{\alpha'},\ \langle 1\bar{1}0\rangle_\gamma\parallel\langle 1\bar{1}1\rangle_{\alpha'}$：4つの $\{111\}_\gamma$ 面 × 面内3つの $\langle 1\bar{1}0\rangle_\gamma$ 軸 × $\alpha'$ 側2つの $\langle 1\bar{1}1\rangle_{\alpha'}$ 対応 ＝ **独立 `24バリアント`**。 |
| **3. 立方晶デンドライトが $\langle 100\rangle$ 方向へ優先凝固する3階層物理** | 1. **固液界面エネルギー異方性**: 立方調和展開 $\gamma_{\text{SL}}(\boldsymbol{n})=\gamma_0[1+\varepsilon_4(n_x^4+n_y^4+n_z^4-3/5)+\dots]$ においてFCC/BCC純金属は **$\varepsilon_4 > 0$（正）** であり、正しい大小関係は **$\gamma_{\text{SL}}(100) > \gamma_{\text{SL}}(110) > \gamma_{\text{SL}}(111)$**（純Ni MD計算値［Hoyt–Asta–Karma *PRL* 86, 5530］：`0.310 > 0.299 > 0.286 J/m²`；符号を逆に書くと $\langle 111\rangle$ 成長になり矛盾する）。したがって結晶平衡形（Wulff形）で先端曲率剛性 $\tilde{\gamma} = \gamma + \gamma''$ が最小（最も尖りやすい）になる方向が $\langle 100\rangle$ である。<br>2. **Mullins–Sekerka形態不安定性と微視的可解性理論（Microscopic Solvability）**: 等方界面のIvantsov放物面解（$VR^2=\text{const.}$）は速度 $V$ と先端半径 $R$ を一意に決められず不安定だが、わずかな界面エネルギー異方性 $\varepsilon_4 > 0$ が特異摂動として縮退を破り、**$\langle 100\rangle$ 方向にのみ安定定常針状解 $V^* \propto \varepsilon_4^{7/4}$ が選択** される（※非標準造語「Berg–Frank効果」は使用しない）。<br>3. **界面カイネティクス異方性**: 原子密度が疎でラフな `{100}` 面はJackson $\alpha$ 因子が小さく連続的原子付着移動度 $\mu_{100} > \mu_{111}$ が最大となる（※$\langle 100\rangle$ は最密原子方向ではないことに注意）。 |
| **4. 常温FCC金属のひずみ速度依存性** | 弾性フック則ではなく **Orowan速度論 $\dot{\gamma}=\rho_m b v$** における短範囲障害物（森林転位）の熱活性化乗り越え待ち時間短縮により、高ひずみ速度ほど有効応力 $\sigma^*$ が増大して **高YS・高UTS・低延性** となる（交差すべり動的回復Stage IIIの抑制＋断熱昇温軟化＋高 $\sigma$ によるConsidère $\theta=\sigma$ 早期到達）。 |
| **5. 石英球のvan der Waals吸着臨界半径 & 陽イオン水和** | ・球–平面間vdW引力 $F_{\text{vdW}} = \frac{AR}{6D^2}$（$\propto R^1$）と重力 $F_g = \frac{4}{3}\pi R^3\rho g$（$\propto R^3$）の釣り合いから落下臨界半径 **$R_c = \sqrt{\frac{A}{8\pi\rho g D^2}} \approx 1.7\text{ mm}$**。<br>・水中陽イオン第一配位圏（`0.2–0.3 nm`）はイオン–双極子引力で水分子酸素側が強く配向し、その外側は遮蔽と $1/r^2$ 減衰によりバルク水素結合ネットワークへ急遷移。 |
| **6. RPA磁化率とStoner強磁性条件** | $\chi^{\text{RPA}}(T) = \frac{\chi_P(T)}{1-\alpha\chi_P(T)}$ の発散条件 $\alpha\chi_P(T_c)=1$ とPauli常磁性磁化率低温展開 $\chi_P(T)=2\mu_B^2\rho(\varepsilon_F)(1-CT^2)$ より、キュリー温度 **$T_c = \sqrt{\frac{1}{C}\left(1-\frac{1}{2\alpha\mu_B^2\rho(\varepsilon_F)}\right)}$**、Stoner強磁性発現条件 **$2\alpha\mu_B^2\rho(\varepsilon_F) > 1$**。 |
