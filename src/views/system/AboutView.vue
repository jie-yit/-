<template>
  <div class="about-view">
    <div class="container">
      <h2 class="page-title">关于我们</h2>

      <div class="about-content">
        <!-- 公司介绍 -->
        <div class="section">
          <h3 class="section-title">公司简介</h3>
          <div class="company-info">
            <p>欢迎来到我们的电商平台！我们致力于为用户提供优质的商品和卓越的购物体验。</p>
            <p>自成立以来，我们始终坚持"用户至上、品质第一"的服务理念，不断优化产品和服务，赢得了广大用户的信赖和支持。</p>
            <p>我们的使命是让每个人都能享受到便捷、安全、愉快的在线购物体验。</p>
          </div>
        </div>

        <!-- 联系我们 -->
        <div class="section">
          <h3 class="section-title">联系我们</h3>
          <div class="contact-info">
            <div class="contact-item">
              <div class="contact-icon">📧</div>
              <div class="contact-details">
                <h4>客服邮箱</h4>
                <p>support@example.com</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📞</div>
              <div class="contact-details">
                <h4>客服电话</h4>
                <p>400-123-4567</p>
                <p class="contact-hours">服务时间：9:00-21:00</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">💬</div>
              <div class="contact-details">
                <h4>在线客服</h4>
                <p>点击右下角客服图标</p>
                <p class="contact-hours">24小时在线</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 团队介绍 -->
        <div class="section">
          <h3 class="section-title">核心团队</h3>
          <div class="team-grid">
            <div class="team-member">
              <div class="member-avatar">
                <img src="https://via.placeholder.com/150x150?text=CEO" alt="CEO" />
              </div>
              <h4 class="member-name">张伟</h4>
              <p class="member-role">首席执行官</p>
              <p class="member-bio">拥有10年电商行业经验，曾就职于知名互联网公司。</p>
            </div>
            <div class="team-member">
              <div class="member-avatar">
                <img src="https://via.placeholder.com/150x150?text=CTO" alt="CTO" />
              </div>
              <h4 class="member-name">李明</h4>
              <p class="member-role">首席技术官</p>
              <p class="member-bio">资深技术专家，专注于前端架构和用户体验优化。</p>
            </div>
            <div class="team-member">
              <div class="member-avatar">
                <img src="https://via.placeholder.com/150x150?text=CPO" alt="CPO" />
              </div>
              <h4 class="member-name">王芳</h4>
              <p class="member-role">首席产品官</p>
              <p class="member-bio">产品设计专家，擅长用户需求分析和产品规划。</p>
            </div>
          </div>
        </div>

        <!-- 发展历程 -->
        <div class="section">
          <h3 class="section-title">发展历程</h3>
          <div class="timeline">
            <div class="timeline-item">
              <div class="timeline-date">2022.01</div>
              <div class="timeline-content">
                <h4>公司成立</h4>
                <p>正式注册成立，开始电商业务筹备</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2022.06</div>
              <div class="timeline-content">
                <h4>平台上线</h4>
                <p>电商平台正式上线，首批用户突破1万</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2023.03</div>
              <div class="timeline-content">
                <h4>移动端发布</h4>
                <p>推出移动端应用，用户体验全面提升</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2024.01</div>
              <div class="timeline-content">
                <h4>用户突破10万</h4>
                <p>平台用户数突破10万，业务持续增长</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 社会责任 -->
        <div class="section">
          <h3 class="section-title">社会责任</h3>
          <div class="social-responsibility">
            <p>我们积极履行企业社会责任，关注环境保护、公益慈善和员工发展。</p>
            <ul>
              <li>🌱 环保倡议：推广绿色包装，减少碳排放</li>
              <li>❤️ 公益活动：定期组织员工参与社区志愿服务</li>
              <li>🎓 教育支持：为贫困地区学校提供学习用品捐赠</li>
              <li>💪 员工关怀：提供完善的培训体系和职业发展通道</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 关于我们页面不需要复杂的逻辑，主要是静态内容展示
</script>

<style scoped lang="scss">
.about-view {
  padding: 20px 0;
  
  .page-title {
    font-size: 24px;
    color: $text-color;
    margin-bottom: 32px;
    text-align: center;
  }
  
  .about-content {
    max-width: 800px;
    margin: 0 auto;
    
    .section {
      margin-bottom: 48px;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .section-title {
        font-size: 20px;
        color: $text-color;
        margin-bottom: 24px;
        padding-bottom: 12px;
        border-bottom: 2px solid $primary-color;
      }
      
      .company-info,
      .social-responsibility {
        p {
          color: $text-color;
          line-height: 1.6;
          margin-bottom: 16px;
          
          &:last-child {
            margin-bottom: 0;
          }
        }
        
        ul {
          list-style: none;
          padding-left: 0;
          
          li {
            color: $text-color;
            line-height: 1.6;
            margin-bottom: 8px;
            
            &:last-child {
              margin-bottom: 0;
            }
          }
        }
      }
      
      .contact-info {
        .contact-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 24px;
          
          &:last-child {
            margin-bottom: 0;
          }
          
          .contact-icon {
            font-size: 24px;
            margin-right: 16px;
            min-width: 40px;
          }
          
          .contact-details {
            h4 {
              color: $text-color;
              margin: 0 0 8px 0;
              font-size: 16px;
            }
            
            p {
              color: $text-muted;
              margin: 0 0 4px 0;
              
              &.contact-hours {
                font-size: 14px;
                color: $text-muted;
              }
            }
          }
        }
      }
      
      .team-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 32px;
        
        .team-member {
          text-align: center;
          
          .member-avatar {
            width: 150px;
            height: 150px;
            margin: 0 auto 16px auto;
            border-radius: 50%;
            overflow: hidden;
            
            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
          }
          
          .member-name {
            color: $text-color;
            margin: 0 0 8px 0;
            font-size: 18px;
          }
          
          .member-role {
            color: $primary-color;
            margin: 0 0 12px 0;
            font-weight: 600;
          }
          
          .member-bio {
            color: $text-muted;
            font-size: 14px;
            line-height: 1.4;
            margin: 0;
          }
        }
      }
      
      .timeline {
        position: relative;
        padding-left: 32px;
        
        &::before {
          content: '';
          position: absolute;
          left: 8px;
          top: 0;
          bottom: 0;
          width: 2px;
          background-color: $border-color;
        }
        
        .timeline-item {
          position: relative;
          margin-bottom: 32px;
          
          &:last-child {
            margin-bottom: 0;
          }
          
          &::before {
            content: '';
            position: absolute;
            left: -24px;
            top: 8px;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background-color: $primary-color;
          }
          
          .timeline-date {
            position: absolute;
            left: -80px;
            top: 0;
            color: $primary-color;
            font-weight: 700;
            font-size: 16px;
          }
          
          .timeline-content {
            h4 {
              color: $text-color;
              margin: 0 0 8px 0;
            }
            
            p {
              color: $text-muted;
              margin: 0;
              line-height: 1.4;
            }
          }
        }
      }
    }
  }
}
</style>