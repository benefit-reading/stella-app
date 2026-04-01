document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calc-form');
    const inputSection = document.getElementById('input-section');
    const resultSection = document.getElementById('result-section');
    const btnRecalc = document.getElementById('btn-recalc');

    const resStellaNumber = document.getElementById('res-stella-number');
    const resChapterTitle = document.getElementById('res-chapter-title');
    const resChapterDesc = document.getElementById('res-chapter-desc');

    const chapters = [
        { num: 0, name: "新基盤", desc: "新たなスタートラインに立ち、無限の可能性が広がっています" },
        { num: 1, name: "種を蒔く", desc: "これから大きく育つための、大切な最初の一歩を踏み出す時です" },
        { num: 2, name: "根を張る", desc: "焦らずじっくりと、自分の基盤を固めていく時期です" },
        { num: 3, name: "広大な森", desc: "仲間と共に成長し、豊かな成果を生み出せるタイミングです" },
        { num: 4, name: "戦略", desc: "目標を定め、力強く物事を牽引していくエネルギーに満ちています" },
        { num: 5, name: "知識の習得", desc: "新しい学びや知識が、今後の人生の強力な武器になります" },
        { num: 6, name: "仲間", desc: "素晴らしい出会いや、人との絆が深まる時期です" },
        { num: 7, name: "切り替え", desc: "迷いを捨てて、まっすぐに前へ突き進むべきタイミングです" },
        { num: 8, name: "判定", desc: "これまでの歩みを振り返り、大切な決断を下す時です" },
        { num: 9, name: "遠い星", desc: "独自の視点が光り、新しいビジョンが見えてくる時期です" },
        { num: 10, name: "移動と変化", desc: "環境や心境に大きな変化が訪れ、人生が動くタイミングです" },
        { num: 11, name: "分岐点", desc: "今、人生の大きな分岐に立っているタイミングです" },
        { num: 12, name: "律する", desc: "自分自身と向き合い、軸をしっかりと整える時期です" },
        { num: 13, name: "飛び回る", desc: "様々な場所へ赴き、経験を通じて才能が開花する時です" },
        { num: 14, name: "乗り換え", desc: "古いものを手放し、新しい未来へ向かう大きな転換期です" },
        { num: 15, name: "欲望", desc: "内に秘めた情熱が目を覚まし、力強く前進できる時期です" },
        { num: 16, name: "破壊と再生", desc: "一度リセットされることで、本当に大切なものが見えてきます" },
        { num: 17, name: "新しい星", desc: "暗闇に光が差すように、素晴らしい希望が訪れるタイミングです" },
        { num: 18, name: "幻想", desc: "直感やイマジネーションが冴え渡り、静かに心を深める時期です" },
        { num: 19, name: "正解", desc: "これまでの努力が実を結び、確かな答えを手にできる時です" },
        { num: 20, name: "完結", desc: "一つのサイクルが終わり、大きな達成感を味わえる時期です" },
        { num: 21, name: "銀河", desc: "全く新しいスケールで、あなたの未来が創り出される次元です" }
    ];

    const stellaNames = {
        3: "GENERATOR 美の女帝",
        4: "REIGNS 君臨する者",
        5: "SHAMAN 伝導神",
        6: "DEAREST 愛を与える者",
        7: "VALKYRIE 黄金馬車",
        8: "EUSTITIA 裁きの女神",
        9: "ASTRONOMER 天文学者",
        10: "PHARAOH 謎に包まれた存在",
        11: "HARDY EXPLORER 屈強な冒険家",
        12: "SAMURAI 侍魂",
        13: "STARS MAKER 星を生む者",
        14: "ALL THE RAGE 一世風靡",
        15: "REVOLUTIONIST 革命家",
        16: "TRANSFORMERS 龍神",
        17: "THE HERO 優しき英雄",
        18: "CLEVER THINKER 月の神",
        19: "THE KING OF KING 世界皇帝",
        20: "CELEBRATER 天使",
        21: "THE CREATER 創造主"
    };

    function calculateStellaNumber(dobString) {
        let digits = dobString.replace(/\D/g, '').split('').map(Number);
        let sum = digits.reduce((a, b) => a + b, 0);

        while (sum >= 22) {
            let newSum = sum.toString().split('').map(Number).reduce((a, b) => a + b, 0);
            sum = newSum;
        }
        return sum;
    }

    function calculateAge(dobString) {
        // 固定の現在日付を使用するか、システム時刻を使用。
        // （鑑定としてのアプリは基本的にアクセス時の日付を使用する）
        const today = new Date();
        const birthDate = new Date(dobString);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return Math.max(0, age);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const dob = document.getElementById('dob').value;
        if (!dob) return;

        const stellaNumber = calculateStellaNumber(dob);
        const age = calculateAge(dob);
        const tailYear = (age + stellaNumber) % 22;

        const chapter = chapters.find(c => c.num === tailYear) || chapters[0];

        const stellaName = stellaNames[stellaNumber] || "";
        if (stellaName) {
            resStellaNumber.innerHTML = `${stellaNumber}<br><span style="font-size: 1.1rem; font-family: var(--font-serif); color: var(--text-primary); font-weight: 300; display: block; margin-top: 0.5rem; letter-spacing: 0.05em; line-height: 1.4;">${stellaName}</span>`;
        } else {
            resStellaNumber.textContent = stellaNumber;
        }
        resChapterTitle.textContent = `第${chapter.num}章「${chapter.name}」`;
        resChapterDesc.textContent = chapter.desc;

        // アニメーションで切り替え
        inputSection.style.animation = "none";
        inputSection.style.opacity = 0;
        setTimeout(() => {
            inputSection.classList.add('hidden');
            resultSection.classList.remove('hidden');
            resultSection.style.animation = "fadeIn 0.5s ease-out forwards";
        }, 300);
    });

    btnRecalc.addEventListener('click', () => {
        // アニメーションで切り替え
        resultSection.style.opacity = 0;
        setTimeout(() => {
            resultSection.classList.add('hidden');
            inputSection.classList.remove('hidden');
            inputSection.style.opacity = 1;
            inputSection.style.animation = "fadeIn 0.5s ease-out forwards";
        }, 300);
    });
});
