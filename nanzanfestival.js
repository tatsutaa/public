// 画面内に要素が入ってきたかをチェックする仕組み
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-active');
            observer.unobserve(entry.target);
        }
    });
}, {
    rootMargin: '0px', // 💡 画面の端に少しでも入ったら確実に表示させる（目次ジャンプ対策）
    threshold: 0.05    // 要素の5%が見えたら発動
});

// 「js-fade」というクラスがついた要素をすべて監視する
const fadeElements = document.querySelectorAll('.js-fade');
fadeElements.forEach((el) => observer.observe(el));
