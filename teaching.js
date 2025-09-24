// 教学设计页面JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // PPT幻灯片控制
    const prevBtn = document.querySelector('.control-btn.prev');
    const nextBtn = document.querySelector('.control-btn.next');
    const slideCounter = document.querySelector('.slide-counter');
    
    let currentSlide = 1;
    const totalSlides = 15;
    
    function updateSlideCounter() {
        if (slideCounter) {
            slideCounter.textContent = `${currentSlide} / ${totalSlides}`;
        }
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentSlide > 1) {
                currentSlide--;
                updateSlideCounter();
                // 这里可以添加实际的幻灯片切换逻辑
                console.log('切换到上一张幻灯片:', currentSlide);
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentSlide < totalSlides) {
                currentSlide++;
                updateSlideCounter();
                // 这里可以添加实际的幻灯片切换逻辑
                console.log('切换到下一张幻灯片:', currentSlide);
            }
        });
    }
    
    // 初始化幻灯片计数器
    updateSlideCounter();

    // 视频播放功能
    const videoPlaceholder = document.querySelector('.video-placeholder');
    
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', function() {
            // 模拟视频播放
            this.innerHTML = `
                <div class="video-loading">
                    <div class="loading-spinner"></div>
                    <p class="loading-text">正在加载教学视频...</p>
                </div>
            `;
            
            // 模拟加载完成
            setTimeout(() => {
                this.innerHTML = `
                    <div class="video-player">
                        <div class="video-controls">
                            <button class="control-btn play-pause">⏸</button>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 0%"></div>
                            </div>
                            <span class="time-display">0:00 / 15:30</span>
                        </div>
                    </div>
                `;
                
                // 添加播放控制
                const playPauseBtn = this.querySelector('.play-pause');
                if (playPauseBtn) {
                    playPauseBtn.addEventListener('click', function() {
                        if (this.textContent === '⏸') {
                            this.textContent = '▶';
                        } else {
                            this.textContent = '⏸';
                        }
                    });
                }
            }, 2000);
        });
    }

    // 操作按钮点击效果
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 添加点击反馈
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // 根据按钮类型执行不同操作
            const buttonText = this.textContent.trim();
            
            if (buttonText.includes('查看详细方案')) {
                e.preventDefault();
                showDesignModal();
            } else if (buttonText.includes('在线预览')) {
                e.preventDefault();
                showPreviewModal();
            } else if (buttonText.includes('下载PPT')) {
                e.preventDefault();
                showDownloadModal();
            } else if (buttonText.includes('播放视频')) {
                e.preventDefault();
                showVideoModal();
            } else if (buttonText.includes('全屏播放')) {
                e.preventDefault();
                showFullscreenModal();
            }
        });
    });

    // 显示教学设计模态框
    function showDesignModal() {
        const modal = document.createElement('div');
        modal.className = 'teaching-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>教学设计详细方案</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="design-details">
                        <h4>教学目标</h4>
                        <p>通过AI技术辅助教学，提高学生学习效率，实现个性化学习体验。</p>
                        
                        <h4>教学策略</h4>
                        <ul>
                            <li>AI智能推荐学习内容</li>
                            <li>实时学习进度跟踪</li>
                            <li>个性化难度调整</li>
                            <li>智能答疑系统</li>
                        </ul>
                        
                        <h4>评估方式</h4>
                        <p>采用多维度评估体系，包括学习行为分析、知识掌握程度测试、学习效果反馈等。</p>
                    </div>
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

    // 显示预览模态框
    function showPreviewModal() {
        const modal = document.createElement('div');
        modal.className = 'teaching-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>PPT在线预览</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="preview-container">
                        <p>PPT预览功能即将开放，敬请期待！</p>
                        <div class="preview-placeholder">
                            <div class="preview-icon">📊</div>
                            <p>演示文稿预览</p>
                        </div>
                    </div>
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

    // 显示下载模态框
    function showDownloadModal() {
        const modal = document.createElement('div');
        modal.className = 'teaching-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>下载PPT</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <p>PPT文件下载功能即将开放，敬请期待！</p>
                    <div class="download-info">
                        <div class="file-info">
                            <span class="file-icon">📄</span>
                            <div class="file-details">
                                <p class="file-name">AI辅助教学设计.pptx</p>
                                <p class="file-size">2.5 MB</p>
                            </div>
                        </div>
                    </div>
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

    // 显示视频模态框
    function showVideoModal() {
        const modal = document.createElement('div');
        modal.className = 'teaching-modal video-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>教学视频播放</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="video-player-container">
                        <div class="video-placeholder-large">
                            <div class="play-button-large">
                                <span class="play-icon-large">▶</span>
                            </div>
                            <p class="video-text-large">AI辅助教学演示视频</p>
                        </div>
                    </div>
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

    // 显示全屏模态框
    function showFullscreenModal() {
        const modal = document.createElement('div');
        modal.className = 'teaching-modal fullscreen-modal';
        modal.innerHTML = `
            <div class="modal-content fullscreen-content">
                <div class="modal-header">
                    <h3>全屏播放</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body fullscreen-body">
                    <div class="fullscreen-video">
                        <div class="fullscreen-placeholder">
                            <div class="fullscreen-play">
                                <span class="fullscreen-icon">▶</span>
                            </div>
                            <p class="fullscreen-text">全屏教学视频</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // 关闭模态框
        const closeBtn = modal.querySelector('.close-btn');
        
        function closeModal() {
            modal.remove();
        }
        
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // 关闭所有模态框
            const modals = document.querySelectorAll('.teaching-modal');
            modals.forEach(modal => modal.remove());
        }
        
        // PPT幻灯片键盘控制
        if (e.key === 'ArrowLeft' && prevBtn) {
            prevBtn.click();
        } else if (e.key === 'ArrowRight' && nextBtn) {
            nextBtn.click();
        }
    });

    // 性能优化：防抖滚动
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            // 滚动处理逻辑
        }, 10);
    });

    // 错误处理
    window.addEventListener('error', function(e) {
        console.error('教学设计页面错误:', e.error);
    });

    // 初始化
    console.log('教学设计页面加载完成');
});

// 添加模态框样式
const teachingModalStyles = `
.teaching-modal {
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
    max-width: 500px;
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
    max-height: 60vh;
    overflow-y: auto;
}

.design-details h4 {
    font-size: 16px;
    font-weight: 600;
    margin: 20px 0 10px 0;
    color: #1f2937;
}

.design-details p {
    color: #6b7280;
    line-height: 1.6;
    margin-bottom: 15px;
}

.design-details ul {
    color: #6b7280;
    padding-left: 20px;
    margin-bottom: 15px;
}

.design-details li {
    margin-bottom: 5px;
}

.preview-container {
    text-align: center;
}

.preview-placeholder {
    background: #f3f4f6;
    border-radius: 8px;
    padding: 40px;
    margin: 20px 0;
}

.preview-icon {
    font-size: 48px;
    margin-bottom: 10px;
}

.download-info {
    margin: 20px 0;
}

.file-info {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 15px;
    background: #f3f4f6;
    border-radius: 8px;
}

.file-icon {
    font-size: 32px;
}

.file-details p {
    margin: 0;
}

.file-name {
    font-weight: 600;
    color: #1f2937;
}

.file-size {
    font-size: 14px;
    color: #6b7280;
}

.video-player-container {
    text-align: center;
}

.video-placeholder-large {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    border-radius: 8px;
    padding: 60px;
    margin: 20px 0;
    position: relative;
}

.play-button-large {
    width: 80px;
    height: 80px;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 15px;
}

.play-icon-large {
    font-size: 24px;
    color: #4f46e5;
    margin-left: 4px;
}

.video-text-large {
    color: white;
    font-weight: 500;
}

.fullscreen-modal .modal-content {
    max-width: 90%;
    max-height: 90%;
}

.fullscreen-body {
    padding: 0;
}

.fullscreen-video {
    height: 60vh;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
}

.fullscreen-placeholder {
    text-align: center;
    color: white;
}

.fullscreen-play {
    width: 100px;
    height: 100px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
}

.fullscreen-icon {
    font-size: 32px;
    margin-left: 6px;
}

.fullscreen-text {
    font-size: 18px;
    font-weight: 500;
}

.modal-buttons {
    display: flex;
    justify-content: center;
    margin-top: 20px;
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
const teachingStyleSheet = document.createElement('style');
teachingStyleSheet.textContent = teachingModalStyles;
document.head.appendChild(teachingStyleSheet);
