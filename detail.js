// 作品详情页JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // 视频播放功能
    const videoPlaceholder = document.querySelector('.video-placeholder');
    
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', function() {
            // 模拟视频播放
            this.innerHTML = `
                <div class="video-loading">
                    <div class="loading-spinner"></div>
                    <p class="loading-text">正在加载视频...</p>
                </div>
            `;
            
            // 模拟加载完成
            setTimeout(() => {
                this.innerHTML = `
                    <div class="video-player">
                        <div class="video-controls">
                            <button class="control-btn play-pause">⏸</button>
                            <div class="progress-bar">
                                <div class="progress-fill"></div>
                            </div>
                            <span class="time-display">0:00 / 2:30</span>
                        </div>
                    </div>
                `;
            }, 2000);
        });
    }

    // 技术标签点击效果
    const techTags = document.querySelectorAll('.tech-tag');
    techTags.forEach(tag => {
        tag.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // 链接按钮点击效果
    const linkButtons = document.querySelectorAll('.link-btn');
    linkButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 添加点击反馈
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // 如果是演示链接，显示提示
            if (this.classList.contains('primary')) {
                e.preventDefault();
                showDemoModal();
            }
        });
    });

    // 显示演示模态框
    function showDemoModal() {
        const modal = document.createElement('div');
        modal.className = 'demo-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>在线演示</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <p>演示链接即将开放，敬请期待！</p>
                    <div class="modal-buttons">
                        <button class="modal-btn primary">确定</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // 关闭模态框
        const closeBtn = modal.querySelector('.close-btn');
        const confirmBtn = modal.querySelector('.modal-btn');
        
        function closeModal() {
            modal.remove();
        }
        
        closeBtn.addEventListener('click', closeModal);
        confirmBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // 相关作品卡片悬停效果
    const relatedCards = document.querySelectorAll('.related-card');
    relatedCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 滚动时的视差效果
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.project-header');
        
        if (header) {
            const rate = scrolled * -0.3;
            header.style.transform = `translateY(${rate}px)`;
        }
        
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);

    // 性能优化：防抖滚动
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            // 滚动处理逻辑
        }, 10);
    });

    // 触摸设备优化
    if ('ontouchstart' in window) {
        // 为触摸设备添加特殊处理
        const interactiveElements = document.querySelectorAll('.info-card, .highlight-item, .related-card');
        
        interactiveElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            element.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            });
        });
    }

    // 错误处理
    window.addEventListener('error', function(e) {
        console.error('详情页错误:', e.error);
    });

    // 初始化
    console.log('作品详情页加载完成');
});

// 添加模态框样式
const modalStyles = `
.demo-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    animation: fadeIn 0.3s ease-out;
}

.modal-content {
    background: white;
    border-radius: 12px;
    max-width: 400px;
    width: 90%;
    max-height: 80vh;
    overflow: hidden;
    animation: slideUp 0.3s ease-out;
}

.modal-header {
    padding: 20px;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.modal-header h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #1f2937;
}

.close-btn {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #6b7280;
    padding: 0;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.modal-body {
    padding: 20px;
}

.modal-body p {
    margin: 0 0 20px 0;
    color: #6b7280;
    text-align: center;
}

.modal-buttons {
    display: flex;
    justify-content: center;
}

.modal-btn {
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.modal-btn.primary {
    background: #4f46e5;
    color: white;
}

.modal-btn.primary:hover {
    background: #4338ca;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;

// 动态添加样式
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);
