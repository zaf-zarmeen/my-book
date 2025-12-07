# Data Model: Embodied Intelligence Book

## Entity: Course Content
- **Fields**:
  - id (string): Unique identifier for the content module
  - title (string): Title of the module/chapter
  - content (string): Text content in Markdown format
  - moduleNumber (integer): Sequential number of the module (1-5 for course modules)
  - weekRange (string): Week range covered by the module (e.g., "Weeks 1-2")
  - topic (string): Primary topic (Physical AI, ROS 2, Simulation, etc.)
  - difficultyLevel (enum): beginner, intermediate, advanced
  - prerequisites (array of strings): List of prerequisite modules or concepts
  - learningObjectives (array of strings): Learning objectives for the module
  - codeExamples (array of objects): List of code examples with language and description
- **Relationships**:
  - One-to-many with Assessment Items (one module has multiple assessments)
  - One-to-many with Lab Exercises (one module has multiple exercises)
  - Many-to-many with Student Profiles via completion tracking

## Entity: Student Profile
- **Fields**:
  - id (string): Unique identifier for the student
  - experienceLevel (enum): beginner, intermediate, advanced
  - hardwareAccess (enum): none, limited, full
  - preferredLanguage (string): Default language for content (e.g., English, Urdu)
  - learningPace (enum): slow, standard, fast
  - completedModules (array of strings): IDs of completed modules
  - assessmentScores (object): Mapping of assessment IDs to scores
  - preferences (object): Personalization settings
- **Relationships**:
  - Many-to-many with Course Content via completion tracking
  - One-to-many with Assessment Items (student takes multiple assessments)

## Entity: Learning Module
- **Fields**:
  - id (string): Unique identifier for the module
  - name (string): Name of the module (e.g., "Robotic Nervous System")
  - description (string): Brief description of the module
  - durationEstimate (integer): Estimated time to complete in hours
  - weekRange (string): Week range in course schedule
  - requiredResources (array of strings): List of required resources
  - objectives (array of strings): Learning objectives
  - contentRefs (array of strings): References to Course Content entities
- **Relationships**:
  - One-to-many with Course Content (one module contains multiple content pieces)
  - One-to-many with Assessment Items
  - One-to-many with Lab Exercises

## Entity: Assessment Item
- **Fields**:
  - id (string): Unique identifier for the assessment
  - moduleId (string): Reference to the module this belongs to
  - type (enum): quiz, coding-challenge, project, capstone
  - title (string): Title of the assessment
  - description (string): Detailed description
  - questions (array of objects): Array of questions with type and options
  - difficulty (enum): beginner, intermediate, advanced
  - timeLimit (integer): Time limit in minutes if applicable
  - passingScore (number): Minimum score required to pass
- **Relationships**:
  - Many-to-one with Learning Module
  - Many-to-many with Student Profiles (students take multiple assessments)

## Entity: Lab Exercise
- **Fields**:
  - id (string): Unique identifier for the exercise
  - moduleId (string): Reference to the module this belongs to
  - title (string): Title of the exercise
  - description (string): Detailed description
  - requiredEquipment (array of strings): Equipment/hardware needed
  - difficulty (enum): beginner, intermediate, advanced
  - estimatedDuration (integer): Estimated time to complete in minutes
  - instructions (string): Step-by-step instructions in Markdown
  - simulationEnvironment (string): Gazebo, Unity, Isaac Sim, or physical
- **Relationships**:
  - Many-to-one with Learning Module
  - Many-to-many with Student Profiles (students complete multiple exercises)