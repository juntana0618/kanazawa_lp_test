// ...既存のコード...

        // ★新設: タブ切り替え関数
        function switchTab(tabId) {
            // 1. すべてのタブボタンから active クラスを外す
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // 2. クリックされたボタン（event.target）に active をつける
            // ※ onclickで呼び出す際、thisが参照できない書き方をしているため
            // 簡易的に 親要素からボタンを探して、色（--tab-color）で判定してactiveにします
            const clickedBtn = event.target;
            clickedBtn.classList.add('active');

            // 3. すべてのコンテンツを隠す
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });

            // 4. 指定されたIDのコンテンツだけ表示する
            document.getElementById(tabId).classList.add('active');
        }