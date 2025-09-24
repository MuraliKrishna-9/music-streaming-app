pipeline {
  agent any
  environment {
    DOCKER_REG = "docker.io/youruser"
    DOCKER_CRED = 'dockerhub-cred-id'
  }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Build Backend') {
      steps {
        dir('backend') { sh 'mvn -B -DskipTests package' }
      }
    }
    stage('Build Frontend') {
      steps { dir('frontend'){ sh 'npm ci && npm run build' } }
    }
    stage('Build Images') {
      steps {
        sh "docker build -t ${DOCKER_REG}/music-backend:latest ./backend"
        sh "docker build -t ${DOCKER_REG}/music-frontend:latest ./frontend"
      }
    }
    stage('Push Images') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-cred-id', usernameVariable: 'DOCKERHUB_USER', passwordVariable: 'DOCKERHUB_PASS')]) {
          sh 'echo $DOCKERHUB_PASS | docker login -u $DOCKERHUB_USER --password-stdin'
          sh "docker push ${DOCKER_REG}/music-backend:latest"
          sh "docker push ${DOCKER_REG}/music-frontend:latest"
        }
      }
    }
    stage('Deploy to EC2 (SSH)') {
      steps {
        sshagent(['ec2-ssh-cred']) {
          sh "ssh -o StrictHostKeyChecking=no ubuntu@EC2_HOST 'cd /home/ubuntu/app && docker compose pull && docker compose up -d'"
        }
      }
    }
  }
}
