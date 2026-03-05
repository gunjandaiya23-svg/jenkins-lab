pipeline {
    agent any

    stages {

        stage('Build') {
            steps {
                sh '''
                echo "Listing workspace contents:"
                ls
                echo "Installing dependencies..."
                npm install
                echo "Dependencies installed successfully"
                '''
            }
        }

        stage('Test') {
            steps {
                sh '''
                echo "Running BMI tests..."
                npm test
                echo "Tests executed successfully"
                '''
            }
        }

        stage('Deploy (Optional)') {
            steps {
                sh '''
                echo "Deploying BMI project (optional step)..."
                # For Node.js, deployment could just be packaging files or copying
                mkdir -p dist
                rsync -av --exclude='dist' ./ dist/
                echo "Deployment step completed - files copied to dist/"
                '''
            }
        }

        stage('Run Server (Optional)') {
            steps {
                sh '''
                echo "Starting server in background..."
                nohup node app.js & 
                echo "Server started at http://localhost:3000"
                '''
            }
        }

    }

    post {
        success {
            echo "Pipeline executed successfully!"
        }
        failure {
            echo "Pipeline failed!"
        }
    }
}
