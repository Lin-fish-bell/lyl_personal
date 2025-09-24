// 移动端优化JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // 导航菜单切换
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // 点击菜单项时关闭菜单
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // 点击外部区域关闭菜单
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // 返回顶部按钮
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        // 监听滚动事件
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        // 点击返回顶部
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 性能优化：防抖滚动事件
    let scrollTimer = null;
    window.addEventListener('scroll', function() {
        if (scrollTimer !== null) {
            clearTimeout(scrollTimer);
        }
        scrollTimer = setTimeout(function() {
            // 滚动事件处理
            handleScroll();
        }, 10);
    });

    function handleScroll() {
        // 滚动时的处理逻辑
        const scrolled = window.pageYOffset;
        const navbar = document.querySelector('.navbar');
        
        if (navbar) {
            if (scrolled > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        }
    }

    // 触摸优化
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartY = e.changedTouches[0].screenY;
    });

    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // 向上滑动
                console.log('向上滑动');
            } else {
                // 向下滑动
                console.log('向下滑动');
            }
        }
    }

    // 懒加载优化
    const lazyElements = document.querySelectorAll('[data-lazy]');
    
    if ('IntersectionObserver' in window) {
        const lazyObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    element.classList.add('loaded');
                    lazyObserver.unobserve(element);
                }
            });
        });

        lazyElements.forEach(function(element) {
            lazyObserver.observe(element);
        });
    }

    // 预加载关键资源
    function preloadCriticalResources() {
        const criticalImages = [
            // 添加关键图片路径
        ];

        criticalImages.forEach(function(src) {
            const img = new Image();
            img.src = src;
        });
    }

    // 页面加载完成后预加载
    window.addEventListener('load', function() {
        preloadCriticalResources();
    });

    // 错误处理
    window.addEventListener('error', function(e) {
        console.error('页面错误:', e.error);
    });

    // 网络状态检测
    function updateOnlineStatus() {
        const status = navigator.onLine ? 'online' : 'offline';
        console.log('网络状态:', status);
        
        if (!navigator.onLine) {
            // 显示离线提示
            showOfflineMessage();
        } else {
            hideOfflineMessage();
        }
    }

    function showOfflineMessage() {
        let offlineMsg = document.getElementById('offline-message');
        if (!offlineMsg) {
            offlineMsg = document.createElement('div');
            offlineMsg.id = 'offline-message';
            offlineMsg.innerHTML = '网络连接已断开，部分功能可能受限';
            offlineMsg.style.cssText = `
                position: fixed;
                top: 60px;
                left: 0;
                right: 0;
                background: #F59E0B;
                color: white;
                text-align: center;
                padding: 10px;
                z-index: 1001;
                font-size: 14px;
            `;
            document.body.appendChild(offlineMsg);
        }
    }

    function hideOfflineMessage() {
        const offlineMsg = document.getElementById('offline-message');
        if (offlineMsg) {
            offlineMsg.remove();
        }
    }

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    // 初始化网络状态
    updateOnlineStatus();
});
