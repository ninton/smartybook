#!/usr/bin/env bash

set -e
# 次のCSSは大部分が同じファイルです
# smartybook/chapter4_1/css
# smartybook/chapter4_2_*/css
# smartybook/chapter4_3_*/css
# smartybook/chapter5_1/css
# smartybook/chapter5_4/css
# smartybook/chapter5_5/css

# ★手作業で編集・保守が必要なファイル
# smartybook/chapter4_1/css/_common.css
# smartybook/chapter4_1/css/_detail.css
# smartybook/chapter4_1/css/_layout.css
# smartybook/chapter4_1/css/_style.css
# smartybook/chapter4_1/css/check.css
# smartybook/chapter4_1/css/check2.css
# smartybook/chapter4_2_1/css/_detail.css
# smartybook/chapter4_2_1/css/_layout.css
# smartybook/chapter4_3_1/css/_detail.css

# smartybook/chapter4_2_1/css のうち、smartybook/chapter4_1/css と違うのは、2ファイル
# その他は同じなので同期する
cp smartybook/chapter4_1/css/_common.css smartybook/chapter4_2_1/css/
cp smartybook/chapter4_1/css/_style.css smartybook/chapter4_2_1/css/
cp smartybook/chapter4_1/css/check.css smartybook/chapter4_2_1/css/
cp smartybook/chapter4_1/css/check2.css smartybook/chapter4_2_1/css/

# smartybook/chapter4_2_*/css は同じなので、同期する
cp smartybook/chapter4_2_1/css/*.css smartybook/chapter4_2_2/css/
cp smartybook/chapter4_2_1/css/*.css smartybook/chapter4_2_3/css/
cp smartybook/chapter4_2_1/css/*.css smartybook/chapter4_2_4/css/

# smartybook/chapter4_3_1/css のうち、smartybook/chapter4_2_1/css と違うのは、1ファイル
# その他は同じなので同期する
cp smartybook/chapter4_2_1/css/_common.css smartybook/chapter4_3_1/css/
cp smartybook/chapter4_2_1/css/_layout.css smartybook/chapter4_3_1/css/
cp smartybook/chapter4_2_1/css/_style.css smartybook/chapter4_3_1/css/
cp smartybook/chapter4_2_1/css/check.css smartybook/chapter4_3_1/css/
cp smartybook/chapter4_2_1/css/check2.css smartybook/chapter4_3_1/css/

# smartybook/chapter4_3_*/css は同じなので、同期する
cp smartybook/chapter4_3_1/css/*.css smartybook/chapter4_3_2/css/
cp smartybook/chapter4_3_1/css/*.css smartybook/chapter4_3_3/css/

# smartybook/chapter5_1/css は smartybook/chapter4_3_1/css と同じなので、同期する
cp smartybook/chapter4_3_1/css/*.css smartybook/chapter5_1/css/

# smartybook/chapter5_4/css は smartybook/chapter4_3_1/css と同じなので、同期する
cp smartybook/chapter4_3_1/css/*.css smartybook/chapter5_4/css/

# smartybook/chapter5_5/css は smartybook/chapter4_3_1/css と同じなので、同期する
cp smartybook/chapter4_3_1/css/*.css smartybook/chapter5_5/css/
