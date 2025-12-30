// JavaScript source code// 等待页面完全加载后再执行JS，防止找不到元素
document.addEventListener('DOMContentLoaded', function () {
    // 1. 选取所有需要用到的DOM元素
    // --------------------------------------------------
    const postBtn = document.querySelector('.btn-primary');          // 发布按钮
    const diaryTextarea = document.querySelector('textarea');       // 输入框
    const feedSection = document.querySelector('.feed-section');    // 朋友圈容器
    const moodIcons = document.querySelectorAll('.mood-icon');       // 所有心情图标
    const tags = document.querySelectorAll('.tag');                   // 所有情绪标签
    const locationSelect = document.querySelector('select');         // 地点下拉框
    const aiSelect = document.querySelector('.ai-agent-selector select'); // AI选择框

    // 2. 初始化变量，用于存储用户当前的选择
    // --------------------------------------------------
    let currentMood = '😊'; // 默认心情
    let currentTags = [];   // 默认标签数组

    // 3. 为心情图标添加点击交互
    // --------------------------------------------------
    moodIcons.forEach(icon => {
        icon.addEventListener('click', function () {
            // 移除其他图标的选中状态
            moodIcons.forEach(i => i.classList.remove('active'));
            // 给当前点击的图标添加选中状态
            this.classList.add('active');
            // 更新当前心情变量
            currentMood = this.textContent;
        });
    });

    // 4. 为情绪标签添加点击交互（多选）
    // --------------------------------------------------
    tags.forEach(tag => {
        tag.addEventListener('click', function () {
            const tagName = this.textContent;
            // 切换选中状态 (高亮/取消高亮)
            this.classList.toggle('selected');

            // 更新标签数组
            if (currentTags.includes(tagName)) {
                // 如果已存在，则移除
                currentTags = currentTags.filter(t => t !== tagName);
            } else {
                // 如果不存在，则添加
                currentTags.push(tagName);
            }
        });
    });

    // 5. 发布日记的核心功能
    // --------------------------------------------------
    postBtn.addEventListener('click', function () {
        const content = diaryTextarea.value.trim(); // 获取输入内容并去除首尾空格
        const location = locationSelect.value;      // 获取地点
        const aiName = aiSelect.selectedOptions[0].text; // 获取AI名称

        // 防呆处理：检查内容是否为空
        if (!content) {
            alert('请输入一些心情内容再发布哦～');
            return;
        }

        // 生成时间字符串
        const now = new Date();
        const timeString = now.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });

        // 6. 模拟 AI 智能回复（根据心情不同，回复不同）
        // --------------------------------------------------
        let aiFeedback = '';
        if (currentMood === '😊') {
            aiFeedback = `看到你很开心！保持这份好心情！${getRandomEmoji()}`;
        } else if (currentMood === '😔') {
            aiFeedback = `抱抱你。一切都会好起来的，我在这里陪着你。`;
        } else if (currentMood === '😡') {
            aiFeedback = `深呼吸，冷静一下。要不要去散散步消消气？`;
        } else {
            aiFeedback = `收到你的记录啦！我在${location}听到了你的心声。`;
        }

        // 7. 动态生成日记卡片的HTML结构
        // --------------------------------------------------
        const newPostHTML = `
            <div class="card feed-card">
                <!-- 用户信息 -->
                <div class="user-meta">
                    <span class="user-name">用户_${Math.random().toString(36).substr(2, 4)}</span>
                    <span class="mood-tag">心情 ${currentMood}</span>
                    <span class="location-tag">📍 ${location}</span>
                </div>

                <!-- 日记内容 -->
                <div class="feed-content">
                    <p>${content}</p>
                </div>

                <!-- 关联标签 -->
                <div class="feed-tags">
                    ${currentTags.map(t => `<span class="tag-in-post">${t}</span>`).join('') || '无标签'}
                </div>

                <!-- AI 回复区域 -->
                <div class="ai-response">
                    <h4>🤖 ${aiName}：</h4>
                    <p>${aiFeedback}</p>
                </div>

                <!-- 时间戳 -->
                <div class="timestamp">
                    ${timeString}
                </div>
            </div>
        `;

        // 8. 将新卡片插入到朋友圈顶部
        feedSection.insertAdjacentHTML('afterbegin', newPostHTML);

        // 9. 发布成功后重置表单
        // --------------------------------------------------
        diaryTextarea.value = ''; // 清空输入框
        currentTags = []; // 清空标签记录

        // 重置UI状态
        tags.forEach(tag => tag.classList.remove('selected'));
        // 注意：心情图标和地点保持不变，方便连续记录同类心情

        // 提示发布成功
        alert('发布成功！快去看看你的AI朋友怎么回复的吧～');
    });

    // 辅助函数：随机获取一个鼓励性表情
    function getRandomEmoji() {
        const emojis = ['🎉', '✨', '🌟', '🔥', '👍', '💖'];
        return emojis[Math.floor(Math.random() * emojis.length)];
    }
});