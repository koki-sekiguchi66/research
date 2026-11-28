#!/usr/bin/env python3
"""
build_wh_template.py
引張生データ（公称ひずみ e, 公称応力 σn）を B2:C10001 に貼り付けるだけで
0.2%耐力・UTS・均一伸び・等間隔ビン平均真応力・中心差分加工硬化率 θ = dσ/dε・Considère交点
を自動算出する Excel テンプレート（加工硬化率曲線_算出テンプレート.xlsx）を生成するスクリプト。

詳細仕様・Origin連携手順は docs/08_mechanical_testing_excel_origin_dic.md §4〜§5 を参照。
必要パッケージ: pip install openpyxl
"""

import argparse
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill


def build_wh_template(
    out_path: str = "加工硬化率曲線_算出テンプレート.xlsx",
    raw_end: int = 10001,
    grid_end: int = 1202,
) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "解析"

    headers = {
        "A1": "行",
        "B1": "公称ひずみ e ←貼付",
        "C1": "公称応力 σn / MPa ←貼付",
        "D1": "真ひずみ ε",
        "E1": "真応力 σ / MPa",
        "F1": "0.2%オフセット線 / MPa",
        "G1": "耐力判定フラグ",
        "I1": "等間隔真ひずみ ε_grid",
        "J1": "平滑化真応力 σs / MPa",
        "K1": "加工硬化率 θ / MPa",
        "L1": "平滑化公称応力 σn,s / MPa",
        "M1": "θ − σ",
        "N1": "Considère判定フラグ",
    }
    header_font = Font(bold=True)
    input_fill = PatternFill(start_color="DCE6F1", end_color="DCE6F1", fill_type="solid")

    for cell_ref, title in headers.items():
        ws[cell_ref] = title
        ws[cell_ref].font = header_font
    ws["B1"].fill = input_fill
    ws["C1"].fill = input_fill

    for r in range(2, raw_end + 1):
        ws.cell(r, 1, r)
        ws.cell(r, 4, f'=IF($B{r}="","",LN(1+$B{r}))')
        ws.cell(r, 5, f'=IF($B{r}="","",$C{r}*(1+$B{r}))')
        ws.cell(r, 6, f'=IF(OR($B{r}="",NOT(ISNUMBER($Q$10))),"",$Q$10*($B{r}-0.002))')
        ws.cell(
            r,
            7,
            f'=IF(AND(ISNUMBER($F{r}),ISNUMBER($C{r}),ISNUMBER($B{r}),$B{r}>0.003,$C{r}<=$F{r}),ROW(),"")',
        )

    for r in range(2, grid_end + 1):
        ws.cell(
            r,
            9,
            f'=IF(OR(MAX($D$2:$D${raw_end})=0,(ROW()-2)*$Q$2>MAX($D$2:$D${raw_end})),"",(ROW()-2)*$Q$2)',
        )
        ws.cell(
            r,
            10,
            f'=IF($I{r}="","",IFERROR(AVERAGEIFS($E$2:$E${raw_end},$D$2:$D${raw_end},">="&($I{r}-$Q$3/2),$D$2:$D${raw_end},"<"&($I{r}+$Q$3/2)),NA()))',
        )
        ws.cell(
            r,
            11,
            f'=IF($I{r}="","",IF(OR(ROW()-$Q$4<2,NOT(ISNUMBER(INDEX($J:$J,ROW()+$Q$4))),NOT(ISNUMBER(INDEX($J:$J,ROW()-$Q$4)))),NA(),(INDEX($J:$J,ROW()+$Q$4)-INDEX($J:$J,ROW()-$Q$4))/(INDEX($I:$I,ROW()+$Q$4)-INDEX($I:$I,ROW()-$Q$4))))',
        )
        ws.cell(r, 12, f'=IF(OR($I{r}="",ISNA($J{r})),"",$J{r}*EXP(-$I{r}))')
        ws.cell(r, 13, f'=IFERROR($K{r}-$J{r},"")')
        if r >= 3:
            ws.cell(
                r,
                14,
                f'=IF(AND(ISNUMBER($M{r-1}),ISNUMBER($M{r}),$M{r-1}>0,$M{r}<=0),ROW(),"")',
            )

    ws["P1"] = "■ パラメータ"
    ws["P1"].font = header_font
    params = [
        (2, "グリッド間隔 Δε", 0.001),
        (3, "平均化ビン幅", 0.001),
        (4, "微分半幅 n / 点", 20),
        (5, "弾性域 開始行", 2),
        (6, "弾性域 終了行", 20),
    ]
    for row, lbl, val in params:
        ws.cell(row, 16, lbl)
        ws.cell(row, 17, val)

    ws["P8"] = "■ 算出結果"
    ws["P8"].font = header_font
    results = [
        (9, "データ点数", f"=COUNT($B$2:$B${raw_end})"),
        (
            10,
            "ヤング率 E / MPa",
            '=IFERROR(SLOPE(OFFSET($C$1,$Q$5-1,0,$Q$6-$Q$5+1,1),OFFSET($B$1,$Q$5-1,0,$Q$6-$Q$5+1,1)),"-")',
        ),
        (11, "微分窓幅 2nΔε", "=2*$Q$4*$Q$2"),
        (12, "0.2%耐力 / MPa", f'=IF(MIN($G$2:$G${raw_end})=0,"-",INDEX($C:$C,MIN($G$2:$G${raw_end})))'),
        (13, "引張強さ UTS / MPa", f'=IF(MAX($L$2:$L${grid_end})=0,"-",MAX($L$2:$L${grid_end}))'),
        (
            14,
            "均一伸び (公称)",
            f'=IFERROR(EXP(INDEX($I$2:$I${grid_end},MATCH(MAX($L$2:$L${grid_end}),$L$2:$L${grid_end},0)))-1,"-")',
        ),
        (
            15,
            "均一伸び (真ひずみ)",
            f'=IFERROR(INDEX($I$2:$I${grid_end},MATCH(MAX($L$2:$L${grid_end}),$L$2:$L${grid_end},0)),"-")',
        ),
        (17, "Considère点 θ=σ", f'=IF(MIN($N$2:$N${grid_end})=0,"-",INDEX($I:$I,MIN($N$2:$N${grid_end})))'),
    ]
    for row, lbl, fml in results:
        ws.cell(row, 16, lbl)
        ws.cell(row, 17, fml)

    ws_guide = wb.create_sheet("使い方")
    guide_lines = [
        "【加工硬化率曲線 算出テンプレート 使い方】",
        "1. 『解析』シートの B2:C10001 に既存のサンプル数値があれば Delete で消去し、自分の『公称ひずみ e（無次元：%/100）』『公称応力 σn（MPa）』を値のみ貼り付ける。",
        "2. Q5（弾性域開始行）・Q6（弾性域終了行）を、初期ジグなじみ領域（~50 MPaプラトー）通過後の直線弾性域に合わせて調整する。",
        "3. Originで描画のみ行う場合（推奨・二重平滑化防止）：塑性域（降伏後）〜最大荷重点（Q15）の I列（等間隔真ひずみ）・J列（平滑化真応力）・K列（加工硬化率 θ）を #N/A 行を除いてコピーし、Origin の A(X), B(Y), C(Y) に貼り付ける。",
        "4. Origin側でSavitzky-Golay微分を行う場合：I列・J列のみを貼り付け、『解析 > 数学 > 微分』（1次、Savitzky-Golay次数2、窓点数31〜51点）を実行する（K列と二重平滑化しないこと）。",
        "詳細は docs/08_mechanical_testing_excel_origin_dic.md を参照。",
    ]
    for idx, line in enumerate(guide_lines, start=1):
        ws_guide.cell(idx, 1, line)

    wb.save(out_path)
    print(f"Generated: {out_path}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="加工硬化率算出Excelテンプレート生成")
    parser.add_argument(
        "-o",
        "--output",
        default="加工硬化率曲線_算出テンプレート.xlsx",
        help="出力xlsxパス",
    )
    args = parser.parse_args()
    build_wh_template(args.output)
