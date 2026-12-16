import json
import os

roles = [
    {
        'name': 'AI Engineer',
        'slug': 'ai-engineer',
        'category': 'Artificial Intelligence',
        'description': 'Design, build, and deploy intelligent AI systems.',
        'difficulty': 'HARD',
        'estimatedTime': '6 Months',
        'skills': 'Python, Machine Learning, Deep Learning, Problem Solving',
        'stages': [
            {
                'name': 'Stage 1: AI Foundations',
                'concepts': [
                    {'name': 'Intro to AI', 'slug': 'intro-to-ai', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Python NumPy & Pandas', 'slug': 'python-numpy-pandas', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Linear Algebra for AI', 'slug': 'linear-algebra-ai', 'reqPractice': False, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 2: ML Core',
                'concepts': [
                    {'name': 'Supervised Learning', 'slug': 'supervised-learning', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Decision Trees & Random Forests', 'slug': 'decision-trees', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Neural Networks', 'slug': 'neural-networks', 'reqPractice': False, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 3: Applied AI',
                'concepts': [
                    {'name': 'NLP Basics', 'slug': 'nlp-basics', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Computer Vision CNNs', 'slug': 'computer-vision-cnns', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Ethics & Bias in AI', 'slug': 'ethics-and-bias', 'reqPractice': False, 'reqAssignment': False}
                ]
            }
        ],
        'project': {
            'title': 'AI Image Classifier',
            'problemStatement': 'Build a model to classify images into different categories.',
            'objectives': 'Apply deep learning to create an image classification pipeline.',
            'requirements': 'Use PyTorch or TensorFlow, implement a CNN, achieve >80% accuracy.',
            'technologies': 'Python, PyTorch, TensorFlow',
            'tasks': '1. Data Prep 2. Model Training 3. Evaluation',
            'expectedOutput': 'A working Jupyter notebook with the trained model.',
            'submissionRequirements': 'Submit the notebook and a brief report.'
        },
        'assessment': {
            'title': 'AI Engineer Assessment',
            'description': 'Test your knowledge of AI concepts and architectures.',
            'passingPercentage': 70,
            'questions': [
                {'question': 'What does CNN stand for?', 'optionA': 'Convolutional Neural Network', 'optionB': 'Computer Neural Network', 'optionC': 'Common Neural Network', 'optionD': 'Calculated Neural Network', 'correctAnswer': 'A', 'explanation': 'CNNs are Convolutional Neural Networks used primarily in vision.'},
                {'question': 'Which library is best for data manipulation?', 'optionA': 'NumPy', 'optionB': 'Pandas', 'optionC': 'Matplotlib', 'optionD': 'Scikit-Learn', 'correctAnswer': 'B', 'explanation': 'Pandas provides DataFrames for manipulation.'},
                {'question': 'What is overfitting?', 'optionA': 'Model learns noise', 'optionB': 'Model underperforms', 'optionC': 'High bias', 'optionD': 'Low variance', 'correctAnswer': 'A', 'explanation': 'Overfitting occurs when a model learns training data noise.'},
                {'question': 'Which matrix operation is core to deep learning?', 'optionA': 'Addition', 'optionB': 'Multiplication', 'optionC': 'Inversion', 'optionD': 'Subtraction', 'correctAnswer': 'B', 'explanation': 'Matrix multiplication is foundational for neural network layers.'},
                {'question': 'What is NLP?', 'optionA': 'Natural Language Processing', 'optionB': 'Neural Language Processing', 'optionC': 'Natural Learning Process', 'optionD': 'Node Learning Processing', 'correctAnswer': 'A', 'explanation': 'NLP deals with text and speech.'}
            ]
        }
    },
    {
        'name': 'Machine Learning Engineer',
        'slug': 'machine-learning-engineer',
        'category': 'Artificial Intelligence',
        'description': 'Build, optimize, and deploy ML models.',
        'difficulty': 'HARD',
        'estimatedTime': '5 Months',
        'skills': 'Python, Scikit-Learn, ML Algorithms, Deployment',
        'stages': [
            {
                'name': 'Stage 1: ML Fundamentals',
                'concepts': [
                    {'name': 'What is ML', 'slug': 'what-is-ml', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Data Preprocessing', 'slug': 'data-preprocessing', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Train Test Split & Cross Validation', 'slug': 'train-test-split', 'reqPractice': False, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 2: Core Algorithms',
                'concepts': [
                    {'name': 'Linear & Logistic Regression', 'slug': 'linear-logistic-regression', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'SVMs', 'slug': 'svms', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'KNN & Clustering', 'slug': 'knn-clustering', 'reqPractice': True, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 3: ML Engineering',
                'concepts': [
                    {'name': 'Model Deployment', 'slug': 'model-deployment', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'ML Pipelines', 'slug': 'ml-pipelines', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'A/B Testing & Monitoring', 'slug': 'ab-testing-monitoring', 'reqPractice': False, 'reqAssignment': False}
                ]
            }
        ],
        'project': {
            'title': 'End-to-End Churn Predictor',
            'problemStatement': 'Predict which customers will churn.',
            'objectives': 'Build a predictive model and deploy it.',
            'requirements': 'Use scikit-learn, build an API with Flask/FastAPI.',
            'technologies': 'Python, Scikit-Learn, Flask',
            'tasks': '1. Train model 2. Build API 3. Test endpoints',
            'expectedOutput': 'A working REST API returning predictions.',
            'submissionRequirements': 'GitHub repo link.'
        },
        'assessment': {
            'title': 'ML Engineer Assessment',
            'description': 'Test your ML and deployment knowledge.',
            'passingPercentage': 70,
            'questions': [
                {'question': 'What is the purpose of Cross Validation?', 'optionA': 'Faster training', 'optionB': 'Assess model generalizability', 'optionC': 'Increase dataset size', 'optionD': 'Feature selection', 'correctAnswer': 'B', 'explanation': 'Cross validation checks how well a model generalizes.'},
                {'question': 'Which is a classification algorithm?', 'optionA': 'Linear Regression', 'optionB': 'Logistic Regression', 'optionC': 'K-Means', 'optionD': 'PCA', 'correctAnswer': 'B', 'explanation': 'Despite the name, logistic regression is for classification.'},
                {'question': 'What does K in KNN stand for?', 'optionA': 'Kernels', 'optionB': 'K-Means', 'optionC': 'Nearest Neighbors count', 'optionD': 'Kinematics', 'correctAnswer': 'C', 'explanation': 'K represents the number of neighbors considered.'},
                {'question': 'A/B testing is used for?', 'optionA': 'Training models', 'optionB': 'Comparing two versions', 'optionC': 'Data cleaning', 'optionD': 'Hyperparameter tuning', 'correctAnswer': 'B', 'explanation': 'It compares a control and test group.'},
                {'question': 'What is ML pipeline?', 'optionA': 'A data structure', 'optionB': 'Automated sequence of ML tasks', 'optionC': 'A cloud server', 'optionD': 'A UI component', 'correctAnswer': 'B', 'explanation': 'Pipelines automate preprocessing, training, etc.'}
            ]
        }
    },
    {
        'name': 'Generative AI Engineer',
        'slug': 'generative-ai-engineer',
        'category': 'Artificial Intelligence',
        'description': 'Specialize in large language models and generation technologies.',
        'difficulty': 'HARD',
        'estimatedTime': '6 Months',
        'skills': 'LLMs, Prompt Engineering, PyTorch, Transformers',
        'stages': [
            {
                'name': 'Stage 1: GenAI Foundations',
                'concepts': [
                    {'name': 'Deep Learning Recap', 'slug': 'deep-learning-recap', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Sequence Models RNN/LSTM', 'slug': 'sequence-models', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Attention & Transformers', 'slug': 'attention-transformers', 'reqPractice': False, 'reqAssignment': True}
                ]
            },
            {
                'name': 'Stage 2: Large Language Models',
                'concepts': [
                    {'name': 'GPT Architecture', 'slug': 'gpt-architecture', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Prompt Engineering', 'slug': 'prompt-engineering', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Fine-Tuning & Transfer Learning', 'slug': 'fine-tuning', 'reqPractice': False, 'reqAssignment': True}
                ]
            },
            {
                'name': 'Stage 3: GenAI Applications',
                'concepts': [
                    {'name': 'RAG', 'slug': 'rag', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'LangChain & Vector DBs', 'slug': 'langchain-vector-dbs', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Responsible AI', 'slug': 'responsible-ai', 'reqPractice': False, 'reqAssignment': False}
                ]
            }
        ],
        'project': {
            'title': 'Document QA System',
            'problemStatement': 'Answer queries based on uploaded PDFs.',
            'objectives': 'Implement a Retrieval-Augmented Generation pipeline.',
            'requirements': 'Use LangChain, OpenAI API, and ChromaDB.',
            'technologies': 'Python, LangChain, VectorDB',
            'tasks': '1. Ingest docs 2. Create vector store 3. QA chain',
            'expectedOutput': 'A working QA bot script.',
            'submissionRequirements': 'Source code and demo video.'
        },
        'assessment': {
            'title': 'GenAI Assessment',
            'description': 'Test your generative AI expertise.',
            'passingPercentage': 80,
            'questions': [
                {'question': 'What revolutionized NLP in 2017?', 'optionA': 'RNNs', 'optionB': 'Transformers', 'optionC': 'CNNs', 'optionD': 'LSTMs', 'correctAnswer': 'B', 'explanation': 'The Attention Is All You Need paper introduced Transformers.'},
                {'question': 'What does RAG stand for?', 'optionA': 'Random Access Generation', 'optionB': 'Retrieval-Augmented Generation', 'optionC': 'Recurrent AI Graph', 'optionD': 'Rapid AI Generation', 'correctAnswer': 'B', 'explanation': 'RAG combines retrieval and generation.'},
                {'question': 'What is a Vector DB used for?', 'optionA': 'Storing relational data', 'optionB': 'Storing embeddings', 'optionC': 'Graph traversal', 'optionD': 'Caching UI', 'correctAnswer': 'B', 'explanation': 'Vector DBs store and search high-dimensional embeddings.'},
                {'question': 'What is prompt engineering?', 'optionA': 'Coding in C++', 'optionB': 'Optimizing text inputs to LLMs', 'optionC': 'Training a model from scratch', 'optionD': 'Cleaning data', 'correctAnswer': 'B', 'explanation': 'Crafting prompts to get desired LLM outputs.'},
                {'question': 'Which component is key to Transformers?', 'optionA': 'Convolutions', 'optionB': 'Self-Attention', 'optionC': 'Recurrence', 'optionD': 'Pooling', 'correctAnswer': 'B', 'explanation': 'Self-attention allows parallel processing of sequences.'}
            ]
        }
    },
    {
        'name': 'MLOps Engineer',
        'slug': 'mlops-engineer',
        'category': 'Artificial Intelligence',
        'description': 'Automate and manage ML lifecycles in production.',
        'difficulty': 'HARD',
        'estimatedTime': '5 Months',
        'skills': 'Docker, Kubernetes, MLflow, CI/CD, Python',
        'stages': [
            {
                'name': 'Stage 1: MLOps Fundamentals',
                'concepts': [
                    {'name': 'ML Lifecycle', 'slug': 'ml-lifecycle', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Version Control DVC', 'slug': 'version-control-dvc', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Experiment Tracking MLflow', 'slug': 'experiment-tracking-mlflow', 'reqPractice': False, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 2: ML Pipelines',
                'concepts': [
                    {'name': 'Building Pipelines', 'slug': 'building-pipelines', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Feature Stores', 'slug': 'feature-stores', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Automated Training', 'slug': 'automated-training', 'reqPractice': False, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 3: Deployment & Monitoring',
                'concepts': [
                    {'name': 'Model Serving', 'slug': 'model-serving', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Containerizing Models', 'slug': 'containerizing-models', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Drift Detection', 'slug': 'drift-detection', 'reqPractice': False, 'reqAssignment': False}
                ]
            }
        ],
        'project': {
            'title': 'Automated ML Pipeline',
            'problemStatement': 'Create a CI/CD pipeline for an ML model.',
            'objectives': 'Automate training, evaluation, and deployment.',
            'requirements': 'Use GitHub Actions, Docker, and MLflow.',
            'technologies': 'Python, Docker, GitHub Actions',
            'tasks': '1. Setup MLflow 2. Write tests 3. Dockerize',
            'expectedOutput': 'A repository with passing actions.',
            'submissionRequirements': 'Repo link.'
        },
        'assessment': {
            'title': 'MLOps Assessment',
            'description': 'Test your operations knowledge for ML.',
            'passingPercentage': 70,
            'questions': [
                {'question': 'What does DVC track?', 'optionA': 'Code only', 'optionB': 'Data and Models', 'optionC': 'Containers', 'optionD': 'Servers', 'correctAnswer': 'B', 'explanation': 'DVC is Data Version Control.'},
                {'question': 'What is MLflow used for?', 'optionA': 'Experiment tracking', 'optionB': 'Database hosting', 'optionC': 'UI building', 'optionD': 'Web serving', 'correctAnswer': 'A', 'explanation': 'MLflow tracks experiments and models.'},
                {'question': 'What is data drift?', 'optionA': 'Code bugs', 'optionB': 'Changes in input data distribution', 'optionC': 'Model memory leaks', 'optionD': 'Network latency', 'correctAnswer': 'B', 'explanation': 'Drift occurs when production data differs from training data.'},
                {'question': 'Which tool is used for containerization?', 'optionA': 'Git', 'optionB': 'Docker', 'optionC': 'Jenkins', 'optionD': 'MLflow', 'correctAnswer': 'B', 'explanation': 'Docker packages apps into containers.'},
                {'question': 'What is a feature store?', 'optionA': 'A marketplace', 'optionB': 'Centralized repo for ML features', 'optionC': 'A GPU cluster', 'optionD': 'A model zoo', 'correctAnswer': 'B', 'explanation': 'Feature stores manage and serve ML features.'}
            ]
        }
    },
    {
        'name': 'Data Scientist',
        'slug': 'data-scientist',
        'category': 'Data Science',
        'description': 'Extract insights and build models from complex data.',
        'difficulty': 'MEDIUM',
        'estimatedTime': '5 Months',
        'skills': 'Python, Statistics, Machine Learning, SQL',
        'stages': [
            {
                'name': 'Stage 1: Statistics & Python',
                'concepts': [
                    {'name': 'Descriptive Statistics', 'slug': 'descriptive-statistics', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Probability Distributions', 'slug': 'probability-distributions', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Pandas Data Analysis', 'slug': 'pandas-data-analysis', 'reqPractice': True, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 2: ML for Data Science',
                'concepts': [
                    {'name': 'Regression Analysis', 'slug': 'regression-analysis', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Classification Algorithms', 'slug': 'classification-algorithms', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Clustering', 'slug': 'clustering', 'reqPractice': False, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 3: Communication',
                'concepts': [
                    {'name': 'Data Viz Matplotlib', 'slug': 'data-viz-matplotlib', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'SQL for Data Scientists', 'slug': 'sql-data-scientists', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Storytelling with Data', 'slug': 'storytelling-with-data', 'reqPractice': False, 'reqAssignment': True}
                ]
            }
        ],
        'project': {
            'title': 'Housing Price Prediction and Analysis',
            'problemStatement': 'Analyze housing data and predict prices.',
            'objectives': 'Perform EDA and build a regression model.',
            'requirements': 'Use Pandas, Matplotlib, Scikit-learn.',
            'technologies': 'Python, Pandas, Scikit-learn',
            'tasks': '1. EDA 2. Feature Engineering 3. Modeling',
            'expectedOutput': 'A comprehensive Jupyter Notebook report.',
            'submissionRequirements': 'Notebook file.'
        },
        'assessment': {
            'title': 'Data Science Assessment',
            'description': 'Evaluate your analytical and modeling skills.',
            'passingPercentage': 70,
            'questions': [
                {'question': 'What is the mean?', 'optionA': 'Middle value', 'optionB': 'Most frequent value', 'optionC': 'Average value', 'optionD': 'Difference between max and min', 'correctAnswer': 'C', 'explanation': 'Mean is the average.'},
                {'question': 'Which is a common probability distribution?', 'optionA': 'Normal', 'optionB': 'Abnormal', 'optionC': 'Straight', 'optionD': 'Curved', 'correctAnswer': 'A', 'explanation': 'Normal (Gaussian) distribution is fundamental.'},
                {'question': 'What does R-squared measure?', 'optionA': 'Error rate', 'optionB': 'Proportion of variance explained', 'optionC': 'Accuracy', 'optionD': 'Precision', 'correctAnswer': 'B', 'explanation': 'R-squared indicates goodness of fit in regression.'},
                {'question': 'Which library is best for 2D plotting in Python?', 'optionA': 'Numpy', 'optionB': 'Matplotlib', 'optionC': 'Scikit-learn', 'optionD': 'Tensorflow', 'correctAnswer': 'B', 'explanation': 'Matplotlib is the standard plotting library.'},
                {'question': 'What is clustering?', 'optionA': 'Predicting a continuous value', 'optionB': 'Predicting a label', 'optionC': 'Grouping similar unlabeled data', 'optionD': 'Data cleaning', 'correctAnswer': 'C', 'explanation': 'Clustering is unsupervised learning to group data.'}
            ]
        }
    },
    {
        'name': 'Data Analyst',
        'slug': 'data-analyst',
        'category': 'Data Science',
        'description': 'Analyze data to help stakeholders make better decisions.',
        'difficulty': 'EASY',
        'estimatedTime': '3 Months',
        'skills': 'Excel, SQL, Tableau/PowerBI, Statistics',
        'stages': [
            {
                'name': 'Stage 1: Analysis Foundations',
                'concepts': [
                    {'name': 'Intro to Data Analysis', 'slug': 'intro-data-analysis', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Excel Pivot Tables', 'slug': 'excel-pivot-tables', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'SQL Data Extraction', 'slug': 'sql-data-extraction', 'reqPractice': True, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 2: Visualization',
                'concepts': [
                    {'name': 'Data Cleaning', 'slug': 'data-cleaning', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Building Dashboards', 'slug': 'building-dashboards', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Statistical Analysis', 'slug': 'statistical-analysis', 'reqPractice': False, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 3: Advanced Analytics',
                'concepts': [
                    {'name': 'A/B Testing', 'slug': 'ab-testing-analyst', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Cohort Analysis', 'slug': 'cohort-analysis', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Communicating Insights', 'slug': 'communicating-insights', 'reqPractice': False, 'reqAssignment': False}
                ]
            }
        ],
        'project': {
            'title': 'Sales Dashboard',
            'problemStatement': 'Visualize regional sales data.',
            'objectives': 'Create an interactive dashboard.',
            'requirements': 'Use Tableau or PowerBI.',
            'technologies': 'Tableau/PowerBI',
            'tasks': '1. Clean data 2. Create charts 3. Assemble dashboard',
            'expectedOutput': 'A published dashboard.',
            'submissionRequirements': 'Link to dashboard or PDF export.'
        },
        'assessment': {
            'title': 'Data Analyst Assessment',
            'description': 'Test your data manipulation and viz skills.',
            'passingPercentage': 70,
            'questions': [
                {'question': 'What does a Pivot Table do?', 'optionA': 'Deletes data', 'optionB': 'Summarizes data', 'optionC': 'Creates a database', 'optionD': 'Sends emails', 'correctAnswer': 'B', 'explanation': 'Pivot tables aggregate and summarize data.'},
                {'question': 'Which SQL clause filters records?', 'optionA': 'SELECT', 'optionB': 'WHERE', 'optionC': 'GROUP BY', 'optionD': 'ORDER BY', 'correctAnswer': 'B', 'explanation': 'WHERE filters rows based on a condition.'},
                {'question': 'What is cohort analysis?', 'optionA': 'Analyzing groups with shared characteristics over time', 'optionB': 'Predicting future sales', 'optionC': 'Cleaning missing values', 'optionD': 'Joining tables', 'correctAnswer': 'A', 'explanation': 'Cohorts are groups tracked over time.'},
                {'question': 'Which chart is best for showing trends over time?', 'optionA': 'Pie chart', 'optionB': 'Bar chart', 'optionC': 'Line chart', 'optionD': 'Scatter plot', 'correctAnswer': 'C', 'explanation': 'Line charts represent time-series data well.'},
                {'question': 'What does ETL stand for?', 'optionA': 'Extract, Transform, Load', 'optionB': 'Export, Table, List', 'optionC': 'Enter, Train, Learn', 'optionD': 'Execute, Test, Log', 'correctAnswer': 'A', 'explanation': 'ETL is a standard data integration process.'}
            ]
        }
    },
    {
        'name': 'Data Engineer',
        'slug': 'data-engineer',
        'category': 'Data Engineering',
        'description': 'Design, build, and maintain scalable data pipelines.',
        'difficulty': 'HARD',
        'estimatedTime': '6 Months',
        'skills': 'SQL, Python, Spark, Airflow, Cloud',
        'stages': [
            {
                'name': 'Stage 1: Data Fundamentals',
                'concepts': [
                    {'name': 'Data Warehousing', 'slug': 'data-warehousing', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Advanced SQL CTEs & Window Functions', 'slug': 'advanced-sql', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'ETL vs ELT', 'slug': 'etl-vs-elt', 'reqPractice': False, 'reqAssignment': False}
                ]
            },
            {
                'name': 'Stage 2: Big Data',
                'concepts': [
                    {'name': 'Apache Spark', 'slug': 'apache-spark', 'reqPractice': True, 'reqAssignment': False},
                    {'name': 'Distributed Systems', 'slug': 'distributed-systems', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Data Lakes', 'slug': 'data-lakes', 'reqPractice': False, 'reqAssignment': True}
                ]
            },
            {
                'name': 'Stage 3: Pipeline Engineering',
                'concepts': [
                    {'name': 'Airflow Orchestration', 'slug': 'airflow-orchestration', 'reqPractice': False, 'reqAssignment': True},
                    {'name': 'Kafka Streaming', 'slug': 'kafka-streaming', 'reqPractice': False, 'reqAssignment': False},
                    {'name': 'Data Quality', 'slug': 'data-quality', 'reqPractice': False, 'reqAssignment': False}
                ]
            }
        ],
        'project': {
            'title': 'Batch Data Pipeline',
            'problemStatement': 'Extract logs, transform them, and load to a warehouse.',
            'objectives': 'Build an automated ETL pipeline.',
            'requirements': 'Use Python, Apache Airflow, and Postgres.',
            'technologies': 'Python, Airflow, SQL',
            'tasks': '1. Write DAGs 2. Implement ETL logic 3. Schedule',
            'expectedOutput': 'Running Airflow DAGs.',
            'submissionRequirements': 'Code repository.'
        },
        'assessment': {
            'title': 'Data Engineering Assessment',
            'description': 'Test your big data and pipeline skills.',
            'passingPercentage': 70,
            'questions': [
                {'question': 'What is a Data Warehouse?', 'optionA': 'A system for transaction processing', 'optionB': 'A central repository for analytical data', 'optionC': 'A streaming platform', 'optionD': 'A UI tool', 'correctAnswer': 'B', 'explanation': 'Warehouses store structured data for analysis.'},
                {'question': 'What does Apache Spark do?', 'optionA': 'Web hosting', 'optionB': 'Distributed data processing', 'optionC': 'Version control', 'optionD': 'Container orchestration', 'correctAnswer': 'B', 'explanation': 'Spark is a unified analytics engine for big data.'},
                {'question': 'What is Airflow used for?', 'optionA': 'Data visualization', 'optionB': 'Workflow orchestration', 'optionC': 'Machine learning', 'optionD': 'Storing files', 'correctAnswer': 'B', 'explanation': 'Airflow schedules and monitors workflows.'},
                {'question': 'Which is a messaging queue system?', 'optionA': 'PostgreSQL', 'optionB': 'Kafka', 'optionC': 'Tableau', 'optionD': 'Docker', 'correctAnswer': 'B', 'explanation': 'Kafka handles real-time data feeds.'},
                {'question': 'What is a CTE in SQL?', 'optionA': 'Common Table Expression', 'optionB': 'Calculated Table Entry', 'optionC': 'Cross Table Execution', 'optionD': 'Continuous Transformation Engine', 'correctAnswer': 'A', 'explanation': 'CTEs create temporary result sets.'}
            ]
        }
    }
]

# Generate detailed fields for each concept
def enrich_concept(c, role_name):
    c['lesson'] = {
        'title': f'Mastering {c["name"]}',
        'introduction': f'Introduction to {c["name"]}. This is a crucial concept in {role_name}. Understanding this will help you build robust systems and solve real-world problems effectively.',
        'simpleExplanation': f'Simply put, {c["name"]} is about doing things efficiently in {role_name}.',
        'whyItIsUsed': 'It is used to optimize workflows and provide better accuracy in real-world scenarios.',
        'realWorldAnalogy': f'Think of {c["name"]} like building a house; you need a solid foundation before adding the roof.',
        'syntax': 'def example():\n    pass' if 'Python' in c['name'] else '',
        'explanation': f'Detailed explanation of {c["name"]}. This concept involves multiple underlying principles that govern how data and models interact. By mastering these principles, professionals can innovate and troubleshoot complex systems.',
        'examples': f'Example 1: Using {c["name"]} in production. Example 2: Debugging common issues related to this topic.',
        'codeExamples': 'print("Hello World")' if c.get('reqPractice') else '',
        'output': 'Expected output: Success',
        'stepByStep': '1. Setup environment\n2. Implement logic\n3. Test thoroughly',
        'keyConcepts': '- Core principles\n- Best practices\n- Common pitfalls',
        'memoryTrick': f'Remember the acronym FAST for {c["name"]}.',
        'commonMistakes': '1. Ignoring edge cases\n2. Not testing thoroughly\n3. Overcomplicating the solution',
        'interviewPoints': f'Be prepared to explain how {c["name"]} scales in a production environment.',
        'summary': '- Point 1\n- Point 2\n- Point 3\n- Point 4\n- Point 5',
        'notes': 'Keep practicing to master this concept.',
        'resources': '[Documentation](https://docs.example.com)'
    }
    
    # Generate MCQs
    c['mcqs'] = [
        {
            'question': f'What is the primary benefit of {c["name"]}?',
            'optionA': 'Efficiency',
            'optionB': 'Complexity',
            'optionC': 'Redundancy',
            'optionD': 'None of the above',
            'correctAnswer': 'A',
            'explanation': 'Efficiency is key.',
            'difficulty': 'EASY'
        },
        {
            'question': f'Which scenario best fits {c["name"]}?',
            'optionA': 'Data modeling',
            'optionB': 'Web scraping',
            'optionC': 'UI Design',
            'optionD': 'Hardware assembly',
            'correctAnswer': 'A',
            'explanation': 'It fits data-centric tasks.',
            'difficulty': 'MEDIUM'
        },
        {
            'question': f'How do you optimize {c["name"]}?',
            'optionA': 'Through rigorous testing',
            'optionB': 'Ignoring errors',
            'optionC': 'Using outdated tools',
            'optionD': 'Guessing',
            'correctAnswer': 'A',
            'explanation': 'Testing ensures optimization.',
            'difficulty': 'HARD'
        }
    ]
    
    if c.get('reqPractice'):
        c['practice'] = {
            'title': f'Practice: {c["name"]}',
            'description': f'Write a script to implement {c["name"]}.',
            'difficulty': 'MEDIUM',
            'topic': c['name'],
            'input': 'Sample input data',
            'output': 'Expected processed data',
            'examples': 'Input: 1 -> Output: 2',
            'expectedBehavior': 'Script should run in under O(n) time.',
            'constraints': 'Do not use external libraries unless specified.',
            'sourceType': 'NATIVE',
            'isLeetCode': False
        }
    else:
        c['practice'] = None
        
    if c.get('reqAssignment'):
        c['assignment'] = {
            'title': f'Assignment: {c["name"]}',
            'description': f'Complete a mini-project on {c["name"]}.',
            'instructions': 'Follow the standard guidelines to build your solution.',
            'requirements': 'Must be well-documented and tested.',
            'expectedResult': 'A comprehensive PDF or link to repo.',
            'difficulty': 'MEDIUM',
            'submissionType': 'TEXT'
        }
    else:
        c['assignment'] = None

for role in roles:
    for stage in role['stages']:
        for concept in stage['concepts']:
            enrich_concept(concept, role['name'])

# Format as TypeScript
ts_content = f'export const aiDataRoles = {json.dumps(roles, indent=2)};\n'

# Ensure directory exists
os.makedirs(r'c:\Users\saire\Desktop\PLACERA\prisma', exist_ok=True)

with open(r'c:\Users\saire\Desktop\PLACERA\prisma\seed-content-ai-data.ts', 'w', encoding='utf-8') as f:
    f.write(ts_content)

print('File written successfully.')
