<template>
  <div 
    class="dynamic-background"
    :class="{ 'is-reduced-motion': isReducedMotion }"
    :style="backgroundStyle"
  >
    <canvas 
      ref="particleCanvas"
      class="particle-layer"
      :width="canvasWidth"
      :height="canvasHeight"
    ></canvas>
    <div class="gradient-layer" :style="gradientStyle"></div>
    <div class="ripple-layer">
      <div 
        v-for="(ripple, index) in ripples" 
        :key="ripple.id"
        class="ripple-circle"
        :style="getRippleStyle(ripple)"
      ></div>
    </div>
    <div class="overlay"></div>
    <div class="content-layer">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { 
  defaultBackgroundConfig, 
  backgroundThemes,
  pageBackgroundConfigs 
} from '@/config/dynamicBackground'

// 深度合并函数
const deepMerge = (target, source) => {
  if (!source) return target;
  
  const result = { ...target };
  
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(result[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  
  return result;
};

export default {
  name: 'DynamicBackground',
  props: {
    pageName: {
      type: String,
      default: 'register'
    },
    customConfig: {
      type: Object,
      default: () => ({})
    }
  },
  setup(props) {
    const particleCanvas = ref(null)
    const isReducedMotion = ref(false)
    const canvasWidth = ref(1920)
    const canvasHeight = ref(1080)
    
    let animationId = null
    let particles = []
    let rippleTimer = null
    let ripples = ref([])
    let rippleId = 0
    let mousePosition = { x: 0, y: 0 }
    let isHovering = false
    
    // 合并配置 - 使用深度合并
    const config = computed(() => {
      const pageConfig = pageBackgroundConfigs[props.pageName] || {}
      return deepMerge(
        deepMerge(defaultBackgroundConfig, pageConfig),
        props.customConfig
      )
    })
    
    // 获取当前主题
    const currentTheme = computed(() => {
      return backgroundThemes[config.value.theme] || backgroundThemes.aurora
    })
    
    // 背景样式
    const backgroundStyle = computed(() => ({
      '--bg-gradient-1': currentTheme.value.colors[0],
      '--bg-gradient-2': currentTheme.value.colors[1],
      '--bg-gradient-3': currentTheme.value.colors[2],
      '--bg-particle-color': currentTheme.value.particleColor
    }))
    
    // 渐变动画样式
    const gradientStyle = computed(() => {
      const speed = config.value.speed
      const intensity = config.value.intensity
      if (isReducedMotion.value || intensity === 0) {
        return {
          background: `linear-gradient(135deg, 
            ${currentTheme.value.colors[0]} 0%, 
            ${currentTheme.value.colors[1]} 50%, 
            ${currentTheme.value.colors[2]} 100%)`
        }
      }
      return {
        background: `linear-gradient(${360 * speed}deg, 
          ${currentTheme.value.colors[0]} 0%, 
          ${currentTheme.value.colors[1]} ${50 - 20 * intensity}%, 
          ${currentTheme.value.colors[2]} 100%)`,
        animation: `gradient-flow ${config.value.gradient.duration / speed}s ease infinite`
      }
    })
    
    // 获取涟漪样式
    const getRippleStyle = (ripple) => {
      const progress = ripple.progress
      const maxRadius = config.value.ripple.maxRadius * config.value.intensity
      const radius = maxRadius * progress
      const opacity = config.value.ripple.opacity * (1 - progress)
      return {
        left: `${ripple.x}px`,
        top: `${ripple.y}px`,
        width: `${radius}px`,
        height: `${radius}px`,
        opacity: opacity,
        transform: 'translate(-50%, -50%)'
      }
    }
    
    // 检测减少动画偏好
    const checkReducedMotion = () => {
      if (window.matchMedia) {
        isReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      }
    }
    
    // 初始化粒子系统
    const initParticles = () => {
      const count = config.value.particles.count
      particles = []
      
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvasWidth.value,
          y: Math.random() * canvasHeight.value,
          vx: (Math.random() - 0.5) * config.value.particles.speed.max * 2,
          vy: (Math.random() - 0.5) * config.value.particles.speed.max * 2,
          size: Math.random() * (config.value.particles.size.max - config.value.particles.size.min) + config.value.particles.size.min,
          opacity: Math.random() * (config.value.particles.opacity.max - config.value.particles.opacity.min) + config.value.particles.opacity.min
        })
      }
    }
    
    // 绘制粒子
    const drawParticles = () => {
      const canvas = particleCanvas.value
      if (!canvas) return
      
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      
      ctx.clearRect(0, 0, canvasWidth.value, canvasHeight.value)
      
      const { connections, mouseInteraction } = config.value.particles
      const speed = config.value.speed
      const intensity = config.value.intensity
      
      if (isReducedMotion.value || intensity === 0) {
        // 静态显示粒子
        particles.forEach((p) => {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity * intensity})`
          ctx.fill()
        })
        return
      }
      
      // 更新和绘制粒子
      particles.forEach((p) => {
        p.x += p.vx * speed
        p.y += p.vy * speed
        
        // 边界检测
        if (p.x < 0 || p.x > canvasWidth.value) p.vx *= -1
        if (p.y < 0 || p.y > canvasHeight.value) p.vy *= -1
        
        // 鼠标交互
        if (mouseInteraction.enabled && isHovering) {
          const dx = p.x - mousePosition.x
          const dy = p.y - mousePosition.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < mouseInteraction.radius) {
            const force = (1 - distance / mouseInteraction.radius) * mouseInteraction.repelForce
            p.x += dx * force * 0.01
            p.y += dy * force * 0.01
          }
        }
        
        // 绘制粒子
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
        ctx.fill()
      })
      
      // 绘制连线
      if (connections.enabled) {
        particles.forEach((p1, i) => {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j]
            const dx = p1.x - p2.x
            const dy = p1.y - p2.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            
            if (distance < connections.maxDistance) {
              const opacity = connections.opacity * (1 - distance / connections.maxDistance) * intensity
              ctx.beginPath()
              ctx.moveTo(p1.x, p1.y)
              ctx.lineTo(p2.x, p2.y)
              ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`
              ctx.lineWidth = connections.lineWidth
              ctx.stroke()
            }
          }
        })
      }
    }
    
    // 动画循环
    const animate = () => {
      drawParticles()
      animationId = requestAnimationFrame(animate)
    }
    
    // 创建涟漪
    const createRipple = () => {
      if (!config.value.ripple.enabled || config.value.intensity === 0) return
      
      const x = Math.random() * canvasWidth.value
      const y = Math.random() * canvasHeight.value
      const id = rippleId++
      
      const ripple = { id, x, y, progress: 0 }
      ripples.value.push(ripple)
      
      const duration = config.value.ripple.duration * 1000 / config.value.speed
      const startTime = performance.now()
      
      const updateRipple = (currentTime) => {
        const elapsed = currentTime - startTime
        ripple.progress = Math.min(elapsed / duration, 1)
        
        if (ripple.progress >= 1) {
          ripples.value = ripples.value.filter((r) => r.id !== id)
          return
        }
        requestAnimationFrame(updateRipple)
      }
      
      requestAnimationFrame(updateRipple)
    }
    
    // 窗口大小调整处理
    const handleResize = () => {
      canvasWidth.value = window.innerWidth
      canvasHeight.value = window.innerHeight
      initParticles()
    }
    
    // 鼠标移动处理
    const handleMouseMove = (e) => {
      mousePosition.x = e.clientX
      mousePosition.y = e.clientY
      isHovering = true
    }
    
    const handleMouseLeave = () => {
      isHovering = false
    }
    
    // 监听配置变化
    watch(() => props.customConfig, () => {
      initParticles()
    }, { deep: true })
    
    onMounted(() => {
      // 初始化实际的窗口尺寸
      canvasWidth.value = window.innerWidth
      canvasHeight.value = window.innerHeight
      checkReducedMotion()
      initParticles()
      animate()
      
      // 启动涟漪定时器
      if (config.value.ripple.enabled && !isReducedMotion.value) {
        rippleTimer = setInterval(
          createRipple, 
          (config.value.ripple.frequency * 1000) / config.value.speed
        )
      }
      
      window.addEventListener('resize', handleResize)
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseleave', handleMouseLeave)
      
      // 监听减少动画偏好变化
      if (window.matchMedia) {
        window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', checkReducedMotion)
      }
    })
    
    onUnmounted(() => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
      if (rippleTimer) {
        clearInterval(rippleTimer)
      }
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      
      if (window.matchMedia) {
        window.matchMedia('(prefers-reduced-motion: reduce)').removeEventListener('change', checkReducedMotion)
      }
      
      // 清理粒子数据
      particles = []
      ripples.value = []
    })
    
    return {
      particleCanvas,
      isReducedMotion,
      canvasWidth,
      canvasHeight,
      backgroundStyle,
      gradientStyle,
      ripples,
      getRippleStyle
    }
  }
}
</script>

<style scoped>
.dynamic-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;
  background-color: var(--bg-gradient-1, #667eea);
}

.particle-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.gradient-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  transition: background 0.3s ease;
}

@keyframes gradient-flow {
  0% {
    background-position: 0% 50%;
  }
  25% {
    background-position: 50% 100%;
  }
  50% {
    background-position: 100% 50%;
  }
  75% {
    background-position: 50% 0%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.gradient-layer {
  background-size: 400% 400%;
  animation-play-state: running;
}

.is-reduced-motion .gradient-layer {
  animation: none !important;
  background-size: 100% 100%;
}

.ripple-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}

.ripple-circle {
  position: absolute;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.3);
  pointer-events: none;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(0, 0, 0, 0.5) 0%,
    rgba(0, 0, 0, 0.2) 50%,
    rgba(0, 0, 0, 0.4) 100%
  );
  z-index: 3;
}

.content-layer {
  position: relative;
  z-index: 4;
  width: 100%;
  height: 100%;
}

/* 性能优化：使用GPU加速 */
.particle-layer,
.gradient-layer,
.ripple-layer,
.overlay {
  will-change: transform;
  transform: translateZ(0);
}

/* 响应式优化 */
@media (max-width: 768px) {
  .particle-layer {
    opacity: 0.7;
  }
}

@media (max-width: 480px) {
  .particle-layer {
    opacity: 0.5;
  }
}

/* 减少动画偏好 */
@media (prefers-reduced-motion: reduce) {
  .gradient-layer {
    animation: none !important;
    background-size: 100% 100%;
  }
  
  .ripple-circle {
    animation: none !important;
    opacity: 0 !important;
  }
}
</style>
