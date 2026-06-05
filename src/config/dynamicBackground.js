// 动态背景配置

export const defaultBackgroundConfig = {
  theme: 'aurora',
  speed: 1.2,
  intensity: 1,
  gradient: {
    duration: 6
  },
  particles: {
    count: 80,
    size: {
      min: 0.5,
      max: 2.5
    },
    opacity: {
      min: 0.4,
      max: 0.9
    },
    speed: {
      max: 0.3
    },
    connections: {
      enabled: true,
      maxDistance: 120,
      opacity: 0.4,
      lineWidth: 0.8
    },
    mouseInteraction: {
      enabled: true,
      radius: 250,
      repelForce: 1.5
    }
  },
  ripple: {
    enabled: true,
    frequency: 2,
    duration: 5,
    maxRadius: 250,
    opacity: 0.25
  }
}

export const backgroundThemes = {
  ocean: {
    colors: ['#667eea', '#764ba2', '#00c9ff'],
    particleColor: '#ffffff'
  },
  sunset: {
    colors: ['#fa709a', '#fee140', '#ff6b6b'],
    particleColor: '#ffffff'
  },
  forest: {
    colors: ['#4facfe', '#00f2fe', '#43e97b'],
    particleColor: '#ffffff'
  },
  night: {
    colors: ['#0f2027', '#203a43', '#2c5364'],
    particleColor: '#ffffff'
  },
  aurora: {
    colors: ['#0c0e2b', '#1a1a40', '#00ccff'],
    particleColor: '#ffffff'
  }
}

export const pageBackgroundConfigs = {
  register: {
    theme: 'aurora',
    intensity: 0.9,
    particles: {
      count: 70,
      connections: {
        maxDistance: 100,
        opacity: 0.35
      }
    }
  },
  login: {
    theme: 'aurora',
    intensity: 0.95,
    particles: {
      count: 75,
      connections: {
        maxDistance: 110,
        opacity: 0.4
      }
    }
  },
  welcome: {
    theme: 'aurora',
    intensity: 1,
    particles: {
      count: 85,
      connections: {
        maxDistance: 130,
        opacity: 0.45
      }
    }
  }
}