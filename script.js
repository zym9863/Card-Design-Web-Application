document.addEventListener('DOMContentLoaded', function() {
    // 定义主题数据
    const themes = {
        'dark-geek': {
            backgroundColor: '#1a1a2e',
            textColor: '#00ff41',
            borderRadius: 20,
            shadowSize: 15,
            cardWidth: 450,
            cardHeight: 350
        },
        'fresh-natural': {
            backgroundColor: '#e8f5e8',
            textColor: '#2e7d32',
            borderRadius: 25,
            shadowSize: 8,
            cardWidth: 420,
            cardHeight: 320
        },
        'business-simple': {
            backgroundColor: '#ffffff',
            textColor: '#212121',
            borderRadius: 8,
            shadowSize: 4,
            cardWidth: 500,
            cardHeight: 300
        }
    };

    // 获取DOM元素
    const imageUpload = document.getElementById('image-upload');
    const textInput = document.getElementById('text-input');
    const borderRadius = document.getElementById('border-radius');
    const borderRadiusValue = document.getElementById('border-radius-value');
    const backgroundColor = document.getElementById('background-color');
    const textColor = document.getElementById('text-color');
    const shadowSize = document.getElementById('shadow-size');
    const shadowSizeValue = document.getElementById('shadow-size-value');
    const cardWidth = document.getElementById('card-width');
    const cardWidthValue = document.getElementById('card-width-value');
    const cardHeight = document.getElementById('card-height');
    const cardHeightValue = document.getElementById('card-height-value');
    const generateBtn = document.getElementById('generate-btn');
    const downloadBtn = document.getElementById('download-btn');
    const cardPreview = document.getElementById('card-preview');
    const previewImage = document.getElementById('preview-image');
    const previewText = document.getElementById('preview-text');

    // 初始化预览卡片
    updateCardPreview();

    // 主题切换函数
    function applyTheme(themeName) {
        const theme = themes[themeName];
        if (!theme) return;

        // 更新样式控制面板的控件值
        backgroundColor.value = theme.backgroundColor;
        textColor.value = theme.textColor;
        borderRadius.value = theme.borderRadius;
        shadowSize.value = theme.shadowSize;
        cardWidth.value = theme.cardWidth;
        cardHeight.value = theme.cardHeight;

        // 更新控件显示值
        borderRadiusValue.textContent = `${theme.borderRadius}px`;
        shadowSizeValue.textContent = `${theme.shadowSize}px`;
        cardWidthValue.textContent = `${theme.cardWidth}px`;
        cardHeightValue.textContent = `${theme.cardHeight}px`;

        // 更新卡片预览样式
        cardPreview.style.backgroundColor = theme.backgroundColor;
        previewText.style.color = theme.textColor;
        cardPreview.style.borderRadius = `${theme.borderRadius}px`;
        cardPreview.style.boxShadow = `0 ${theme.shadowSize}px ${theme.shadowSize * 2}px rgba(0, 0, 0, 0.1)`;
        cardPreview.style.width = `${theme.cardWidth}px`;
        cardPreview.style.height = `${theme.cardHeight}px`;

        updateCardPreview();
    }

    // 事件监听器
    imageUpload.addEventListener('change', handleImageUpload);
    textInput.addEventListener('input', updatePreviewText);
    borderRadius.addEventListener('input', updateBorderRadius);
    backgroundColor.addEventListener('input', updateBackgroundColor);
    textColor.addEventListener('input', updateTextColor);
    shadowSize.addEventListener('input', updateShadowSize);
    cardWidth.addEventListener('input', updateCardWidth);
    cardHeight.addEventListener('input', updateCardHeight);
    generateBtn.addEventListener('click', generateCard);
    downloadBtn.addEventListener('click', downloadCard);

    // 主题按钮事件监听器
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const themeName = this.getAttribute('data-theme');
            applyTheme(themeName);
        });
    });

    // 处理图片上传
    function handleImageUpload(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                previewImage.src = event.target.result;
                previewImage.style.display = 'block';
                updateCardPreview();
            };
            reader.readAsDataURL(file);
        }
    }

    // 更新预览文本
    function updatePreviewText() {
        previewText.textContent = textInput.value;
        updateCardPreview();
    }

    // 更新边框圆角
    function updateBorderRadius() {
        borderRadiusValue.textContent = `${borderRadius.value}px`;
        cardPreview.style.borderRadius = `${borderRadius.value}px`;
        updateCardPreview();
    }

    // 更新背景颜色
    function updateBackgroundColor() {
        cardPreview.style.backgroundColor = backgroundColor.value;
        updateCardPreview();
    }

    // 更新文本颜色
    function updateTextColor() {
        previewText.style.color = textColor.value;
        updateCardPreview();
    }

    // 更新阴影大小
    function updateShadowSize() {
        shadowSizeValue.textContent = `${shadowSize.value}px`;
        cardPreview.style.boxShadow = `0 ${shadowSize.value}px ${shadowSize.value * 2}px rgba(0, 0, 0, 0.1)`;
        updateCardPreview();
    }

    // 更新卡片宽度
    function updateCardWidth() {
        cardWidthValue.textContent = `${cardWidth.value}px`;
        cardPreview.style.width = `${cardWidth.value}px`;
        updateCardPreview();
    }

    // 更新卡片高度
    function updateCardHeight() {
        cardHeightValue.textContent = `${cardHeight.value}px`;
        cardPreview.style.height = `${cardHeight.value}px`;
        updateCardPreview();
    }

    // 更新卡片预览
    function updateCardPreview() {
        // 实时更新预览，无需额外操作，因为各个更新函数已经直接修改了DOM
    }

    // 生成卡片
    function generateCard() {
        // 检查是否有图片或文本
        if (!previewImage.src && !textInput.value.trim()) {
            alert('请上传图片或输入文本');
            return;
        }

        // 启用下载按钮
        downloadBtn.disabled = false;
        
        // 添加生成动画效果
        cardPreview.classList.add('generating');
        setTimeout(() => {
            cardPreview.classList.remove('generating');
        }, 500);
    }

    // 下载卡片
    function downloadCard() {
        // 使用html2canvas将卡片转换为图片
        html2canvas(cardPreview).then(canvas => {
            // 创建下载链接
            const link = document.createElement('a');
            link.download = '精美卡片.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        });
    }
});