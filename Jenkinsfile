node {
    try {
        stage('Build') {
            sh '''
            echo "Listing workspace contents:"
            ls
            echo "Installing dependencies..."
            npm install
            echo "Dependencies installed successfully"
            '''
        }

        stage('Test') {
            sh '''
            echo "Running BMI tests..."
            npm test
            echo "Tests executed successfully"
            '''
        }

        stage('Deploy (Optional)') {
            sh '''
            echo "Deploying BMI project (optional step)..."
            mkdir -p dist
            # Copy only project files, avoid copying dist itself
            cp app.js index.html package.json package-lock.json test.js Jenkinsfile dist/
            echo "Deployment completed"
            '''
        }

        stage('Run Server (Optional)') {
            sh '''
            echo "Starting server in background..."
            nohup node app.js &
            echo "Server started at http://localhost:3000"
            '''
        }

        echo "Pipeline executed successfully!"
    } catch (Exception e) {
        echo "Pipeline failed!"
        throw e
    }
}
