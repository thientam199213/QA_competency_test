pipeline {
    agent any

    environment {
        NODE_VERSION = "node 22"
        LINKEDIN_USER = credentials('linkedin_user')
        LINKEDIN_PASS = credentials('linkedin_pass')
    }

    stages {

        stage('Checkout') {
            steps {
                echo "Checking out source code"
                checkout scm
            }
        }

        stage('Setup Node.js') {
            steps {
                echo "Installing Node.js ${NODE_VERSION}"
                sh """
                  curl -fsSL https://deb.nodesource.com/setup_${NODE_VERSION}.x | sudo -E bash -
                  sudo apt-get install -y nodejs
                """
            }
        }

        stage('Install Dependencies') {
            steps {
                sh "npm ci"
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                sh "npx playwright install --with-deps"
            }
        }

        stage('Run Tests') {
            steps {
                echo "Running Playwright tests on multiple browsers & mobile"
                sh """
                  LINKEDIN_USER=${LINKEDIN_USER} \
                  LINKEDIN_PASS=${LINKEDIN_PASS} \
                  npx playwright test --reporter=html
                """
            }
        }

    }

    post {

        always {
            echo "Archiving test results"

            // Playwright HTML Report
            archiveArtifacts artifacts: 'playwright-report/**', fingerprint: true

            // Videos, screenshots, traces
            archiveArtifacts artifacts: 'test-results/**', fingerprint: true
        }

        failure {
            echo "Tests failed — sending notification"
        }
    }
}
