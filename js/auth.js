// login page form
const loginForm = document.getElementById('phishForm');
if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        // 阻止表單預設的跳轉與送出行為
        e.preventDefault();

        // 取得使用者輸入的信箱
        const email = document.getElementById('email').value;

        // 將信箱存入 localStorage 供 verify 頁面使用
        localStorage.setItem('phishedEmail', email);

        // 跳轉到密碼頁面 (做得更像真的)
        window.location.href = 'password.html';
    });
}

// password page logic
document.addEventListener('DOMContentLoaded', function() {
    const displayEmail = document.getElementById('displayEmail');
    if (displayEmail) {
        const storedEmail = localStorage.getItem('phishedEmail');
        if (storedEmail) {
            displayEmail.textContent = storedEmail;
        }
    }

    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = document.getElementById('password').value;
            const email = localStorage.getItem('phishedEmail') || '未知信箱';
            alert(`成功攔截！\n帳號：${email}\n密碼：${password}\n(這個是釣魚網站你的帳號密碼我都拿走了 哈哈^0^)`);
            window.location.href = 'index.html';
        });
    }
});