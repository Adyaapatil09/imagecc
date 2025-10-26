<template>
  <div class="home-view">
    <div class="welcome-card card">
      <h1 class="welcome-title">Welcome to Image Upload & Color Extraction</h1>
      <p class="welcome-description">
        Upload your images and discover their dominant colors instantly. 
        Our application analyzes your images and extracts beautiful color palettes 
        that you can use in your design projects.
      </p>
      
      <div class="features">
        <div class="feature">
          <div class="feature-icon">📤</div>
          <h3>Upload Images</h3>
          <p>Easily upload images from your device</p>
        </div>
        
        <div class="feature">
          <div class="feature-icon">🎨</div>
          <h3>Extract Colors</h3>
          <p>Get dominant color palettes automatically</p>
        </div>
        
        <div class="feature">
          <div class="feature-icon">📜</div>
          <h3>View History</h3>
          <p>Access all your previously uploaded images</p>
        </div>
      </div>
      
      <div class="action-buttons">
        <router-link to="/upload" class="btn btn-primary">
          Start Uploading
        </router-link>
        <router-link to="/history" class="btn btn-secondary">
          View History
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
// Minimal logic - just a presentational component
</script>

<style scoped>
.home-view {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
}

.welcome-card {
  max-width: 800px;
  text-align: center;
}

.welcome-title {
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: var(--spacing-lg);
}

.welcome-description {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
  margin-bottom: var(--spacing-2xl);
  line-height: 1.8;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-2xl);
}

.feature {
  padding: var(--spacing-lg);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-md);
}

.feature h3 {
  font-size: var(--font-size-xl);
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.feature p {
  color: var(--color-text-light);
  font-size: var(--font-size-sm);
}

.action-buttons {
  display: flex;
  gap: var(--spacing-lg);
  justify-content: center;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .welcome-title {
    font-size: 2rem;
  }
  
  .welcome-description {
    font-size: var(--font-size-base);
  }
  
  .features {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
  }
}
</style>
